//! GraphQL schema and operation hygiene auditor (`graphql-codegen-rs audit`).
//!
//! Performs static analysis across GraphQL schemas and executable documents (including
//! operations embedded in `.ts`, `.tsx`, `.js`, `.jsx`, and `.vue` files) to surface:
//!
//! - **Unused fragments** (`UnusedFragment`): fragments defined in documents that are never
//!   transitively reachable from any operation, with `file:line:col` location.
//! - **Deprecated field, argument, and enum usages** (`DeprecatedFieldUsage`): selections of
//!   `@deprecated` fields (or deprecated arguments / enum values) in operations and fragments,
//!   citing the schema's `@deprecated(reason)` and exact `file:line:col`.
//! - **Overly deep / recursive selections** (`ExcessiveSelectionDepth`): operation selection
//!   paths exceeding `max_depth` (including across fragment spreads, guarded against cycles).
//! - **Unmapped custom scalars** (`UnmappedCustomScalar`): custom scalars declared in the
//!   schema that are missing from `config.scalars` (so codegen falls back to `unknown`/`any`).

use crate::ast::{
    Definition, Document, Field, FragmentDefinition, Selection, SelectionSet, Span, Value,
};
use crate::schema::{Schema, TypeDef, BUILT_IN_SCALARS};
use crate::validate::{DiagnosticLocation, SourcedDocument};
use crate::{build_schema, parse_sourced_documents_with_warnings, CodegenError, Source};
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

const DEFAULT_DEPRECATION_REASON: &str = "No longer supported";

/// Default maximum allowed selection nesting depth before flagging `ExcessiveSelectionDepth`.
pub const DEFAULT_MAX_SELECTION_DEPTH: usize = 8;

/// Severity of an audit finding.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum AuditSeverity {
    Error,
    Warning,
    Info,
}

impl fmt::Display for AuditSeverity {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AuditSeverity::Error => write!(f, "error"),
            AuditSeverity::Warning => write!(f, "warning"),
            AuditSeverity::Info => write!(f, "info"),
        }
    }
}

/// A single hygiene finding produced by [`audit_project`] or [`audit_schema_and_documents`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct AuditFinding {
    pub severity: AuditSeverity,
    pub rule: &'static str,
    pub message: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub reason: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub location: Option<DiagnosticLocation>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub path: Option<String>,
}

impl fmt::Display for AuditFinding {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        if let Some(loc) = &self.location {
            write!(f, "{loc}: ")?;
        }
        write!(f, "{} [{}]: {}", self.severity, self.rule, self.message)?;
        if let Some(path) = &self.path {
            write!(f, " (path: {path})")?;
        }
        Ok(())
    }
}

/// Counts per audit category.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct AuditSummary {
    pub total: usize,
    pub unused_fragments: usize,
    pub deprecated_usages: usize,
    pub excessive_depth: usize,
    pub unmapped_scalars: usize,
}

/// Complete audit report returned by [`audit_project`] / [`audit_schema_and_documents`].
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct AuditReport {
    pub summary: AuditSummary,
    pub findings: Vec<AuditFinding>,
}

impl AuditReport {
    pub fn is_clean(&self) -> bool {
        self.findings.is_empty()
    }

    /// Converts this audit report into an OASIS SARIF 2.1.0 log ready for GitHub Code
    /// Scanning / GitLab Security ingestion.
    pub fn to_sarif(&self, default_schema_uri: &str) -> crate::sarif::SarifLog {
        crate::sarif::audit_report_to_sarif(self, default_schema_uri)
    }

    fn push(&mut self, finding: AuditFinding) {
        self.summary.total += 1;
        match finding.rule {
            "UnusedFragment" => self.summary.unused_fragments += 1,
            "DeprecatedFieldUsage" => self.summary.deprecated_usages += 1,
            "ExcessiveSelectionDepth" => self.summary.excessive_depth += 1,
            "UnmappedCustomScalar" => self.summary.unmapped_scalars += 1,
            _ => {}
        }
        self.findings.push(finding);
    }
}

/// Configuration knobs for the hygiene auditor.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AuditOptions {
    /// Maximum allowed selection depth (default: `8`).
    pub max_depth: usize,
    /// Custom scalar names explicitly mapped in codegen configuration (`config.scalars`).
    pub mapped_scalars: BTreeSet<String>,
}

impl Default for AuditOptions {
    fn default() -> Self {
        Self {
            max_depth: DEFAULT_MAX_SELECTION_DEPTH,
            mapped_scalars: BTreeSet::new(),
        }
    }
}

/// Builds the schema, parses/extracts all document sources, and audits them.
pub fn audit_project(
    schema_sources: &[Source],
    doc_sources: &[Source],
    options: &AuditOptions,
) -> Result<AuditReport, CodegenError> {
    let schema = build_schema(schema_sources)?;
    let (parsed_docs, _warnings) = parse_sourced_documents_with_warnings(doc_sources)?;
    let sourced: Vec<SourcedDocument<'_>> = parsed_docs
        .iter()
        .map(|(file, doc)| SourcedDocument {
            source_name: file.as_str(),
            document: doc,
        })
        .collect();
    let mut report = audit_schema_and_documents(&schema, &sourced, options);
    attach_scalar_locations(schema_sources, &mut report);
    Ok(report)
}

fn attach_scalar_locations(schema_sources: &[Source], report: &mut AuditReport) {
    if report.summary.unmapped_scalars == 0 {
        return;
    }
    let mut scalar_locs: BTreeMap<String, DiagnosticLocation> = BTreeMap::new();
    for src in schema_sources {
        if crate::introspection::is_introspection_json(&src.name, &src.body)
            || crate::is_blank(&src.body)
        {
            continue;
        }
        let Ok(doc) = crate::parser::parse_document(&src.body) else {
            continue;
        };
        for def in &doc.definitions {
            if let Definition::Type(crate::ast::TypeDefinition::Scalar(sc)) = def {
                if let Some(loc) = DiagnosticLocation::new(&src.name, sc.span) {
                    scalar_locs.entry(sc.name.clone()).or_insert(loc);
                }
            }
        }
    }
    for finding in &mut report.findings {
        if finding.rule == "UnmappedCustomScalar" && finding.location.is_none() {
            if let Some(rest) = finding.message.strip_prefix("Custom scalar \"") {
                if let Some((scalar_name, _)) = rest.split_once('"') {
                    if let Some(loc) = scalar_locs.get(scalar_name) {
                        finding.location = Some(loc.clone());
                    }
                }
            }
        }
    }
}

struct FragmentEntry<'a> {
    file: &'a str,
    def: &'a FragmentDefinition,
}

/// Audits an already-built [`Schema`] and parsed [`SourcedDocument`]s.
pub fn audit_schema_and_documents(
    schema: &Schema,
    documents: &[SourcedDocument<'_>],
    options: &AuditOptions,
) -> AuditReport {
    let mut report = AuditReport::default();

    // 1. Index all fragment definitions (deterministic order by name)
    let mut fragments: BTreeMap<&str, FragmentEntry<'_>> = BTreeMap::new();
    let mut fragment_decl_order: Vec<(&str, &str, Span)> = Vec::new();
    for sdoc in documents {
        for def in &sdoc.document.definitions {
            if let Definition::Fragment(frag) = def {
                fragments
                    .entry(frag.name.as_str())
                    .or_insert(FragmentEntry {
                        file: sdoc.source_name,
                        def: frag,
                    });
                fragment_decl_order.push((frag.name.as_str(), sdoc.source_name, frag.span));
            }
        }
    }

    // 2. Unused fragments: compute transitive reachability from all operations
    let mut reachable_fragments: BTreeSet<&str> = BTreeSet::new();
    for sdoc in documents {
        for def in &sdoc.document.definitions {
            if let Definition::Operation(op) = def {
                collect_reachable_fragments(
                    &op.selection_set,
                    &fragments,
                    &mut reachable_fragments,
                );
            }
        }
    }
    let mut reported_unused: BTreeSet<&str> = BTreeSet::new();
    for (frag_name, file, span) in &fragment_decl_order {
        if !reachable_fragments.contains(frag_name) && reported_unused.insert(frag_name) {
            report.push(AuditFinding {
                severity: AuditSeverity::Warning,
                rule: "UnusedFragment",
                message: format!(
                    "Fragment \"{frag_name}\" is defined but never used by any operation."
                ),
                reason: None,
                location: DiagnosticLocation::new(*file, *span),
                path: None,
            });
        }
    }

    // 3. Deprecated field / argument / enum usages in operations and fragments
    for sdoc in documents {
        audit_deprecations_in_doc(schema, sdoc.source_name, sdoc.document, &mut report);
    }

    // 4. Excessive selection depth (including recursive types and fragment spreads)
    let max_depth = options.max_depth.max(1);
    for sdoc in documents {
        for def in &sdoc.document.definitions {
            if let Definition::Operation(op) = def {
                let op_label = op.name.as_deref().unwrap_or("<anonymous>");
                let mut path_stack = vec![op_label.to_string()];
                let mut active_frags: BTreeSet<&str> = BTreeSet::new();
                let mut reported_deep = false;
                let mut steps = MAX_AUDIT_DEPTH_STEPS;
                check_selection_depth(
                    &op.selection_set,
                    &fragments,
                    sdoc.source_name,
                    0,
                    max_depth,
                    &mut path_stack,
                    &mut active_frags,
                    &mut reported_deep,
                    &mut steps,
                    &mut report,
                );
            }
        }
    }

    // 5. Unmapped custom scalars
    for named in &schema.types {
        if named.built_in {
            continue;
        }
        if matches!(named.def, TypeDef::Scalar)
            && !BUILT_IN_SCALARS.contains(&named.name.as_str())
            && !options.mapped_scalars.contains(&named.name)
        {
            report.push(AuditFinding {
                severity: AuditSeverity::Warning,
                rule: "UnmappedCustomScalar",
                message: format!(
                    "Custom scalar \"{}\" has no explicit TypeScript mapping in `config.scalars` (falls back to `unknown`).",
                    named.name
                ),
                reason: None,
                location: None,
                path: None,
            });
        }
    }

    report
}

fn collect_reachable_fragments<'a>(
    set: &'a SelectionSet,
    fragments: &BTreeMap<&'a str, FragmentEntry<'a>>,
    reachable: &mut BTreeSet<&'a str>,
) {
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    collect_reachable_fragments(sub, fragments, reachable);
                }
            }
            Selection::InlineFragment(i) => {
                collect_reachable_fragments(&i.selection_set, fragments, reachable);
            }
            Selection::FragmentSpread(s) => {
                if reachable.insert(s.name.as_str()) {
                    if let Some(entry) = fragments.get(s.name.as_str()) {
                        collect_reachable_fragments(&entry.def.selection_set, fragments, reachable);
                    }
                }
            }
        }
    }
}

fn audit_deprecations_in_doc(
    schema: &Schema,
    file: &str,
    doc: &Document,
    report: &mut AuditReport,
) {
    for def in &doc.definitions {
        match def {
            Definition::Operation(op) => {
                if let Some(root_type) = schema.root_type(op.kind) {
                    let op_label = op.name.as_deref().unwrap_or("<anonymous>");
                    let mut path = vec![op_label.to_string()];
                    audit_deprecations_in_selection_set(
                        schema,
                        file,
                        root_type,
                        &op.selection_set,
                        &mut path,
                        report,
                    );
                }
            }
            Definition::Fragment(frag) => {
                let mut path = vec![format!("fragment {}", frag.name)];
                audit_deprecations_in_selection_set(
                    schema,
                    file,
                    &frag.type_condition,
                    &frag.selection_set,
                    &mut path,
                    report,
                );
            }
            _ => {}
        }
    }
}

fn audit_deprecations_in_selection_set(
    schema: &Schema,
    file: &str,
    parent_type: &str,
    set: &SelectionSet,
    path: &mut Vec<String>,
    report: &mut AuditReport,
) {
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                audit_deprecations_in_field(schema, file, parent_type, f, path, report);
            }
            Selection::InlineFragment(i) => {
                let target_type = i.type_condition.as_deref().unwrap_or(parent_type);
                audit_deprecations_in_selection_set(
                    schema,
                    file,
                    target_type,
                    &i.selection_set,
                    path,
                    report,
                );
            }
            Selection::FragmentSpread(_) => {}
        }
    }
}

fn audit_deprecations_in_field(
    schema: &Schema,
    file: &str,
    parent_type: &str,
    field: &Field,
    path: &mut Vec<String>,
    report: &mut AuditReport,
) {
    if field.name == "__typename" {
        return;
    }
    let Some(field_def) = schema.field(parent_type, &field.name) else {
        return;
    };

    path.push(field.name.clone());

    if let Some(raw_reason) = &field_def.deprecation {
        let reason = if raw_reason.is_empty() {
            DEFAULT_DEPRECATION_REASON
        } else {
            raw_reason.as_str()
        };
        report.push(AuditFinding {
            severity: AuditSeverity::Warning,
            rule: "DeprecatedFieldUsage",
            message: format!(
                "Field \"{}.{}\" is deprecated: \"{}\".",
                parent_type, field.name, reason
            ),
            reason: Some(reason.to_string()),
            location: DiagnosticLocation::new(file, field.span),
            path: Some(path.join(".")),
        });
    }

    // Check deprecated arguments and deprecated enum values / input fields passed to this field
    for arg in &field.arguments {
        if let Some(arg_def) = field_def.args.iter().find(|a| a.name == arg.name) {
            if let Some(raw_reason) = &arg_def.deprecation {
                let reason = if raw_reason.is_empty() {
                    DEFAULT_DEPRECATION_REASON
                } else {
                    raw_reason.as_str()
                };
                report.push(AuditFinding {
                    severity: AuditSeverity::Warning,
                    rule: "DeprecatedFieldUsage",
                    message: format!(
                        "Argument \"{}.{}({}:)\" is deprecated: \"{}\".",
                        parent_type, field.name, arg.name, reason
                    ),
                    reason: Some(reason.to_string()),
                    location: DiagnosticLocation::new(file, arg.span),
                    path: Some(path.join(".")),
                });
            }
            audit_deprecated_value(
                schema,
                file,
                arg_def.ty.named(),
                &arg.value,
                arg.span,
                path,
                report,
            );
        }
    }

    if let Some(sub) = &field.selection_set {
        let next_type = field_def.ty.named();
        audit_deprecations_in_selection_set(schema, file, next_type, sub, path, report);
    }

    path.pop();
}

fn audit_deprecated_value(
    schema: &Schema,
    file: &str,
    expected_named_type: &str,
    value: &Value,
    span: Span,
    path: &[String],
    report: &mut AuditReport,
) {
    let Some(named) = schema.get(expected_named_type) else {
        return;
    };
    match (&named.def, value) {
        (TypeDef::Enum(values), Value::Enum(enum_name)) => {
            if let Some(ev) = values.iter().find(|v| v.name == *enum_name) {
                if let Some(raw_reason) = &ev.deprecation {
                    let reason = if raw_reason.is_empty() {
                        DEFAULT_DEPRECATION_REASON
                    } else {
                        raw_reason.as_str()
                    };
                    report.push(AuditFinding {
                        severity: AuditSeverity::Warning,
                        rule: "DeprecatedFieldUsage",
                        message: format!(
                            "Enum value \"{}.{}\" is deprecated: \"{}\".",
                            expected_named_type, enum_name, reason
                        ),
                        reason: Some(reason.to_string()),
                        location: DiagnosticLocation::new(file, span),
                        path: Some(path.join(".")),
                    });
                }
            }
        }
        (TypeDef::InputObject(io), Value::Object(fields)) => {
            for (fname, fval) in fields {
                if let Some(fdef) = io.fields.iter().find(|f| f.name == *fname) {
                    if let Some(raw_reason) = &fdef.deprecation {
                        let reason = if raw_reason.is_empty() {
                            DEFAULT_DEPRECATION_REASON
                        } else {
                            raw_reason.as_str()
                        };
                        report.push(AuditFinding {
                            severity: AuditSeverity::Warning,
                            rule: "DeprecatedFieldUsage",
                            message: format!(
                                "Input field \"{}.{}\" is deprecated: \"{}\".",
                                expected_named_type, fname, reason
                            ),
                            reason: Some(reason.to_string()),
                            location: DiagnosticLocation::new(file, span),
                            path: Some(path.join(".")),
                        });
                    }
                    audit_deprecated_value(schema, file, fdef.ty.named(), fval, span, path, report);
                }
            }
        }
        (_, Value::List(items)) => {
            for item in items {
                audit_deprecated_value(schema, file, expected_named_type, item, span, path, report);
            }
        }
        _ => {}
    }
}

const MAX_AUDIT_DEPTH_STEPS: usize = 100_000;

#[allow(clippy::too_many_arguments)]
fn check_selection_depth<'a>(
    set: &'a SelectionSet,
    fragments: &BTreeMap<&'a str, FragmentEntry<'a>>,
    file: &'a str,
    depth: usize,
    max_depth: usize,
    path: &mut Vec<String>,
    active_frags: &mut BTreeSet<&'a str>,
    reported_in_branch: &mut bool,
    steps: &mut usize,
    report: &mut AuditReport,
) {
    for sel in &set.selections {
        if *steps == 0 {
            return;
        }
        *steps -= 1;
        match sel {
            Selection::Field(f) => {
                let next_depth = depth + 1;
                path.push(f.name.clone());
                if next_depth > max_depth && !*reported_in_branch {
                    *reported_in_branch = true;
                    report.push(AuditFinding {
                        severity: AuditSeverity::Warning,
                        rule: "ExcessiveSelectionDepth",
                        message: format!(
                            "Selection depth {next_depth} exceeds maximum allowed depth {max_depth}."
                        ),
                        reason: None,
                        location: DiagnosticLocation::new(file, f.span),
                        path: Some(path.join(".")),
                    });
                } else if let Some(sub) = &f.selection_set {
                    let mut branch_reported = *reported_in_branch;
                    check_selection_depth(
                        sub,
                        fragments,
                        file,
                        next_depth,
                        max_depth,
                        path,
                        active_frags,
                        &mut branch_reported,
                        steps,
                        report,
                    );
                }
                path.pop();
            }
            Selection::InlineFragment(i) => {
                let mut branch_reported = *reported_in_branch;
                check_selection_depth(
                    &i.selection_set,
                    fragments,
                    file,
                    depth,
                    max_depth,
                    path,
                    active_frags,
                    &mut branch_reported,
                    steps,
                    report,
                );
            }
            Selection::FragmentSpread(s) => {
                if let Some(entry) = fragments.get(s.name.as_str()) {
                    if active_frags.insert(s.name.as_str()) {
                        let mut branch_reported = *reported_in_branch;
                        check_selection_depth(
                            &entry.def.selection_set,
                            fragments,
                            entry.file,
                            depth,
                            max_depth,
                            path,
                            active_frags,
                            &mut branch_reported,
                            steps,
                            report,
                        );
                        active_frags.remove(s.name.as_str());
                    }
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn detects_unused_fragments_deprecations_depth_and_unmapped_scalars() {
        let schema_src = Source::new(
            "schema.graphql",
            r#"
scalar DateTime
scalar BigInt

enum Role {
  ADMIN
  LEGACY_USER @deprecated(reason: "Use MEMBER instead")
  MEMBER
}

type User {
  id: ID!
  name: String!
  legacyEmail: String @deprecated(reason: "Use contactEmail")
  createdAt: DateTime!
  bestFriend: User
  friends(role: Role): [User!]!
}

type Query {
  user(id: ID!, includeArchived: Boolean @deprecated(reason: "Archived users are hidden")): User
}
"#,
        );
        let doc_src = Source::new(
            "src/queries.graphql",
            r#"
fragment DeadFrag on User {
  id
  name
}

fragment UsedFrag on User {
  id
  legacyEmail
}

query DeepUser($id: ID!) {
  user(id: $id, includeArchived: true) {
    ...UsedFrag
    friends(role: LEGACY_USER) {
      bestFriend {
        bestFriend {
          bestFriend {
            id
          }
        }
      }
    }
  }
}
"#,
        );

        let mut opts = AuditOptions {
            max_depth: 4,
            mapped_scalars: BTreeSet::new(),
        };
        opts.mapped_scalars.insert("DateTime".to_string());

        let report = audit_project(&[schema_src], &[doc_src], &opts).expect("audit succeeds");
        assert_eq!(report.summary.unused_fragments, 1);
        assert_eq!(report.summary.deprecated_usages, 3);
        assert_eq!(report.summary.excessive_depth, 1);
        assert_eq!(report.summary.unmapped_scalars, 1);
        assert_eq!(report.summary.total, 6);

        // Verify unused fragment finding has file:line:col
        let unused = report
            .findings
            .iter()
            .find(|f| f.rule == "UnusedFragment")
            .expect("unused finding");
        assert!(unused.message.contains("DeadFrag"));
        let uloc = unused.location.as_ref().expect("location");
        assert_eq!(uloc.file, "src/queries.graphql");
        assert_eq!(uloc.line, 2);

        // Verify deprecated field usage cites reason and file:line:col
        let dep_field = report
            .findings
            .iter()
            .find(|f| f.rule == "DeprecatedFieldUsage" && f.message.contains("User.legacyEmail"))
            .expect("deprecated field finding");
        assert_eq!(dep_field.reason.as_deref(), Some("Use contactEmail"));
        let dloc = dep_field.location.as_ref().expect("location");
        assert_eq!(dloc.file, "src/queries.graphql");
        assert!(dloc.line > 0 && dloc.column > 0);

        // Verify excessive depth finding
        let deep = report
            .findings
            .iter()
            .find(|f| f.rule == "ExcessiveSelectionDepth")
            .expect("depth finding");
        assert!(deep.message.contains("exceeds maximum allowed depth 4"));
        assert!(deep.path.as_deref().unwrap_or("").contains("bestFriend"));

        // Verify unmapped custom scalar only flags BigInt (DateTime is mapped)
        let scalar = report
            .findings
            .iter()
            .find(|f| f.rule == "UnmappedCustomScalar")
            .expect("scalar finding");
        assert!(scalar.message.contains("BigInt"));
        assert!(!scalar.message.contains("DateTime"));
    }

    #[test]
    fn clean_project_produces_zero_findings() {
        let schema_src = Source::new(
            "schema.graphql",
            "scalar DateTime\ntype User { id: ID! createdAt: DateTime! }\ntype Query { user: User }\n",
        );
        let doc_src = Source::new(
            "ops.graphql",
            "fragment U on User { id createdAt }\nquery GetU { user { ...U } }\n",
        );
        let mut opts = AuditOptions::default();
        opts.mapped_scalars.insert("DateTime".to_string());
        let report = audit_project(&[schema_src], &[doc_src], &opts).expect("audit");
        assert!(
            report.is_clean(),
            "expected clean report, got {:?}",
            report.findings
        );
    }
}
