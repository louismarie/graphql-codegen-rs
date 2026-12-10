//! Workspace migration & production diagnostics engine (`graphql-codegen-rs doctor`).
//!
//! Inspects a repository's codegen configuration, `tsconfig.json` compiler options, GraphQL
//! schemas, and executable documents across monorepo packages to surface real migration and
//! production pitfalls:
//!
//! - Duplicate operation and fragment names across monorepo packages (`DuplicateOperationName`,
//!   `DuplicateFragmentName`)
//! - `tsconfig.json` `verbatimModuleSyntax: true` (or `importsNotUsedAsValues: "error"`)
//!   without `useTypeImports: true` (`VerbatimModuleSyntaxWithoutTypeImports`)
//! - `constEnums: true` with `isolatedModules: true` (`ConstEnumsWithIsolatedModules`) and
//!   runtime `enum` emissions vs `isolatedModules` / `erasableSyntaxOnly` (`EnumsAsTypesVsIsolatedModules`)
//! - Unmapped custom scalars (`UnmappedCustomScalar`) and missing `strictScalars: true`
//!   (`MissingStrictScalars`)
//! - Unused, empty, overlapping, or broken output targets (`UnusedOutputTarget`,
//!   `DuplicateOutputTarget`)
//! - Direct/indirect GraphQL fragment spread cycles and cross-file circular fragment module
//!   imports (`CircularFragmentSpread`, `CircularFragmentImport`)
//! - NodeNext/Node16 ESM `moduleResolution` without `importExtension` (`MissingEsmImportExtension`)

use crate::ast::{Definition, Document, OperationKind, Selection, SelectionSet};
use crate::config::CodegenConfig;
use crate::near_operation_file::{
    compute_output_path_for_docs, compute_output_path_for_fragment, NearOperationFileConfig,
};
use crate::schema::{TypeDef, BUILT_IN_SCALARS};
use crate::validate::DiagnosticLocation;
use crate::{build_schema, parse_sourced_documents_with_warnings, Plugin, Source};
use serde::Serialize;
use serde_json::Value as JsonValue;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Severity of a workspace diagnostic finding.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum DoctorSeverity {
    Error,
    Warning,
    Info,
}

impl fmt::Display for DoctorSeverity {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DoctorSeverity::Error => write!(f, "error"),
            DoctorSeverity::Warning => write!(f, "warning"),
            DoctorSeverity::Info => write!(f, "info"),
        }
    }
}

/// A single actionable workspace diagnostic finding.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct DoctorFinding {
    pub severity: DoctorSeverity,
    pub code: &'static str,
    pub message: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub target: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub file: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub suggestion: Option<String>,
}

impl fmt::Display for DoctorFinding {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} [{}]", self.severity, self.code)?;
        if let Some(target) = &self.target {
            write!(f, " ({target})")?;
        } else if let Some(file) = &self.file {
            write!(f, " ({file})")?;
        }
        write!(f, ": {}", self.message)?;
        if let Some(suggestion) = &self.suggestion {
            write!(f, "\n  fix: {suggestion}")?;
        }
        Ok(())
    }
}

/// Categorized summary counts for a [`DoctorReport`].
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct DoctorSummary {
    pub total: usize,
    pub errors: usize,
    pub warnings: usize,
    pub info: usize,
    pub duplicate_operations: usize,
    pub duplicate_fragments: usize,
    pub circular_fragment_imports: usize,
    pub tsconfig_mismatches: usize,
    pub unmapped_scalars: usize,
    pub missing_strict_scalars: usize,
    pub unused_targets: usize,
}

/// Extracted `tsconfig.json` compiler options relevant to GraphQL codegen.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct TsConfigOptions {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub path: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub verbatim_module_syntax: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub isolated_modules: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub erasable_syntax_only: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub imports_not_used_as_values: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub module_resolution: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub strict: Option<bool>,
}

impl TsConfigOptions {
    /// Parses `compilerOptions` from a JSONC `tsconfig.json` document (supporting `//` line
    /// comments, `/* ... */` block comments, and trailing commas).
    pub fn parse_jsonc(raw: &str, path: Option<String>) -> Result<(Self, Option<String>), String> {
        let stripped = strip_jsonc(raw);
        let root: JsonValue =
            serde_json::from_str(&stripped).map_err(|e| format!("invalid tsconfig JSON: {e}"))?;
        let extends = root
            .get("extends")
            .and_then(|v| v.as_str())
            .map(str::to_string);
        let mut opts = TsConfigOptions {
            path,
            ..TsConfigOptions::default()
        };
        if let Some(co) = root.get("compilerOptions").and_then(|v| v.as_object()) {
            opts.verbatim_module_syntax = co.get("verbatimModuleSyntax").and_then(|v| v.as_bool());
            opts.isolated_modules = co.get("isolatedModules").and_then(|v| v.as_bool());
            opts.erasable_syntax_only = co.get("erasableSyntaxOnly").and_then(|v| v.as_bool());
            opts.imports_not_used_as_values = co
                .get("importsNotUsedAsValues")
                .and_then(|v| v.as_str())
                .map(str::to_string);
            opts.module_resolution = co
                .get("moduleResolution")
                .and_then(|v| v.as_str())
                .map(str::to_string);
            opts.strict = co.get("strict").and_then(|v| v.as_bool());
        }
        Ok((opts, extends))
    }

    /// Merges base `extends` compiler options underneath `self` (child values take precedence).
    pub fn merge_base(&mut self, base: &TsConfigOptions) {
        if self.verbatim_module_syntax.is_none() {
            self.verbatim_module_syntax = base.verbatim_module_syntax;
        }
        if self.isolated_modules.is_none() {
            self.isolated_modules = base.isolated_modules;
        }
        if self.erasable_syntax_only.is_none() {
            self.erasable_syntax_only = base.erasable_syntax_only;
        }
        if self.imports_not_used_as_values.is_none() {
            self.imports_not_used_as_values = base.imports_not_used_as_values.clone();
        }
        if self.module_resolution.is_none() {
            self.module_resolution = base.module_resolution.clone();
        }
        if self.strict.is_none() {
            self.strict = base.strict;
        }
    }
}

/// Strips JSONC comments (`//`, `/* ... */`) and trailing commas outside string literals.
pub fn strip_jsonc(raw: &str) -> String {
    let bytes = raw.as_bytes();
    let len = bytes.len();
    let mut no_comments = String::with_capacity(len);
    let mut i = 0usize;
    let mut in_str = false;

    while let Some(&b) = bytes.get(i) {
        if in_str {
            if b == b'\\' {
                if let Some(&next_b) = bytes.get(i + 1) {
                    no_comments.push(b as char);
                    no_comments.push(next_b as char);
                    i += 2;
                    continue;
                }
            }
            if b == b'"' {
                in_str = false;
            }
            if let Some(ch) = raw.get(i..).and_then(|s| s.chars().next()) {
                no_comments.push(ch);
                i += ch.len_utf8();
            } else {
                i += 1;
            }
            continue;
        }
        if b == b'"' {
            in_str = true;
            no_comments.push('"');
            i += 1;
            continue;
        }
        if b == b'/' && bytes.get(i + 1) == Some(&b'/') {
            i += 2;
            while let Some(&c) = bytes.get(i) {
                if c == b'\n' {
                    break;
                }
                i += 1;
            }
            continue;
        }
        if b == b'/' && bytes.get(i + 1) == Some(&b'*') {
            i += 2;
            while let (Some(&c0), Some(&c1)) = (bytes.get(i), bytes.get(i + 1)) {
                if c0 == b'*' && c1 == b'/' {
                    break;
                }
                i += 1;
            }
            i = (i + 2).min(len);
            continue;
        }
        if let Some(ch) = raw.get(i..).and_then(|s| s.chars().next()) {
            no_comments.push(ch);
            i += ch.len_utf8();
        } else {
            i += 1;
        }
    }

    // Second pass: remove trailing commas before `}` or `]` outside strings.
    let cb = no_comments.as_bytes();
    let mut out = String::with_capacity(cb.len());
    let mut j = 0usize;
    let mut in_s = false;
    while let Some(&b) = cb.get(j) {
        if in_s {
            if b == b'\\' {
                if let Some(&next_b) = cb.get(j + 1) {
                    out.push(b as char);
                    out.push(next_b as char);
                    j += 2;
                    continue;
                }
            }
            if b == b'"' {
                in_s = false;
            }
            if let Some(ch) = no_comments.get(j..).and_then(|s| s.chars().next()) {
                out.push(ch);
                j += ch.len_utf8();
            } else {
                j += 1;
            }
            continue;
        }
        if b == b'"' {
            in_s = true;
            out.push('"');
            j += 1;
            continue;
        }
        if b == b',' {
            let mut k = j + 1;
            while let Some(&ws) = cb.get(k) {
                if !ws.is_ascii_whitespace() {
                    break;
                }
                k += 1;
            }
            if matches!(cb.get(k), Some(b'}' | b']')) {
                j += 1;
                continue;
            }
        }
        if let Some(ch) = no_comments.get(j..).and_then(|s| s.chars().next()) {
            out.push(ch);
            j += ch.len_utf8();
        } else {
            j += 1;
        }
    }
    out
}

/// Resolved input describing a single `generates` target for [`diagnose_workspace`].
#[derive(Debug, Clone)]
pub struct DoctorTargetInput {
    /// Configured output path key (normalized posix string).
    pub output_path: String,
    /// Optional preset name (`"client"`, `"near-operation-file"`).
    pub preset: Option<String>,
    /// Configured plugins for this target.
    pub plugins: Vec<Plugin>,
    /// Effective merged plugin configuration.
    pub config: CodegenConfig,
    /// Optional `near-operation-file` preset configuration.
    pub near_op_config: Option<NearOperationFileConfig>,
    /// Optional `client-preset` import extension (e.g. `".js"`).
    pub client_preset_import_extension: Option<String>,
    /// Raw schema entries / globs configured for this target.
    pub schema_patterns: Vec<String>,
    /// Raw document globs configured for this target.
    pub document_patterns: Vec<String>,
    /// Loaded schema sources for this target.
    pub schema_sources: Vec<Source>,
    /// Loaded document sources for this target.
    pub document_sources: Vec<Source>,
    /// Whether `baseTypesPath` (for `near-operation-file`) already exists on disk or is produced by another target.
    pub base_types_exists: bool,
}

/// Complete workspace input passed to [`diagnose_workspace`].
#[derive(Debug, Clone, Default)]
pub struct DoctorWorkspaceInput {
    pub config_path: Option<String>,
    pub tsconfig: Option<TsConfigOptions>,
    pub targets: Vec<DoctorTargetInput>,
}

/// Full report produced by [`diagnose_workspace`].
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct DoctorReport {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub config_path: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub tsconfig_path: Option<String>,
    pub targets_checked: usize,
    pub schemas_checked: usize,
    pub documents_checked: usize,
    pub summary: DoctorSummary,
    pub findings: Vec<DoctorFinding>,
}

impl DoctorReport {
    pub fn is_clean(&self) -> bool {
        self.findings.is_empty()
    }

    pub fn has_errors(&self) -> bool {
        self.summary.errors > 0
    }

    fn push(&mut self, finding: DoctorFinding) {
        self.summary.total += 1;
        match finding.severity {
            DoctorSeverity::Error => self.summary.errors += 1,
            DoctorSeverity::Warning => self.summary.warnings += 1,
            DoctorSeverity::Info => self.summary.info += 1,
        }
        match finding.code {
            "DuplicateOperationName" => self.summary.duplicate_operations += 1,
            "DuplicateFragmentName" => self.summary.duplicate_fragments += 1,
            "CircularFragmentSpread" | "CircularFragmentImport" => {
                self.summary.circular_fragment_imports += 1;
            }
            "VerbatimModuleSyntaxWithoutTypeImports"
            | "ConstEnumsWithIsolatedModules"
            | "EnumsAsTypesVsIsolatedModules"
            | "ConflictingEnumOptions"
            | "MissingEsmImportExtension" => {
                self.summary.tsconfig_mismatches += 1;
            }
            "UnmappedCustomScalar" => self.summary.unmapped_scalars += 1,
            "MissingStrictScalars" => self.summary.missing_strict_scalars += 1,
            "UnusedOutputTarget" | "DuplicateOutputTarget" | "MissingBaseTypesTarget" => {
                self.summary.unused_targets += 1;
            }
            _ => {}
        }
        self.findings.push(finding);
    }
}

fn target_emits_typescript(target: &DoctorTargetInput) -> bool {
    if target.preset.is_some() {
        return true;
    }
    target.plugins.iter().any(|p| {
        !matches!(
            p,
            Plugin::SchemaAst | Plugin::Introspection | Plugin::Add(_)
        )
    }) && !target.output_path.ends_with(".json")
        && !target.output_path.ends_with(".graphql")
        && !target.output_path.ends_with(".gql")
}

fn target_emits_schema_enums(target: &DoctorTargetInput) -> bool {
    if matches!(target.preset.as_deref(), Some("client")) {
        return true;
    }
    target
        .plugins
        .iter()
        .any(|p| matches!(p, Plugin::Typescript))
}

fn target_requires_documents(target: &DoctorTargetInput) -> bool {
    if target.preset.is_some() {
        return true;
    }
    target.plugins.iter().any(|p| {
        matches!(
            p,
            Plugin::TypescriptOperations
                | Plugin::TypedDocumentNode
                | Plugin::TypescriptGenericSdk
                | Plugin::TypescriptGraphqlRequest
                | Plugin::NamedOperationsObject
                | Plugin::TypescriptDocumentNodes
                | Plugin::TypescriptVueApollo
                | Plugin::TypescriptReactApollo
        )
    })
}

fn target_imports_types(target: &DoctorTargetInput) -> bool {
    if target.preset.is_some() {
        return true;
    }
    target.plugins.iter().any(|p| {
        matches!(
            p,
            Plugin::TypedDocumentNode
                | Plugin::TypescriptGenericSdk
                | Plugin::TypescriptGraphqlRequest
                | Plugin::TypescriptResolvers
                | Plugin::TypescriptApolloClientHelpers
                | Plugin::TypescriptDocumentNodes
                | Plugin::TypescriptVueApollo
                | Plugin::TypescriptReactApollo
        )
    })
}

fn collect_spreads_from_selection_set(set: &SelectionSet, out: &mut BTreeSet<String>) {
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    collect_spreads_from_selection_set(sub, out);
                }
            }
            Selection::InlineFragment(i) => {
                collect_spreads_from_selection_set(&i.selection_set, out);
            }
            Selection::FragmentSpread(s) => {
                out.insert(s.name.clone());
            }
        }
    }
}

/// Finds deterministic elementary cycles in a directed graph (using `BTreeMap`/`BTreeSet`).
fn find_directed_cycles(graph: &BTreeMap<String, BTreeSet<String>>) -> Vec<Vec<String>> {
    let mut cycles: Vec<Vec<String>> = Vec::new();
    let mut seen_canonical: BTreeSet<Vec<String>> = BTreeSet::new();
    let mut visited_global: BTreeSet<String> = BTreeSet::new();

    for start in graph.keys() {
        if visited_global.contains(start) {
            continue;
        }
        let mut stack: Vec<(String, Vec<String>, usize)> = Vec::new();
        let mut on_stack: Vec<String> = Vec::new();
        let mut on_stack_set: BTreeSet<String> = BTreeSet::new();

        let neighbors: Vec<String> = graph
            .get(start)
            .map(|s| s.iter().cloned().collect())
            .unwrap_or_default();
        stack.push((start.clone(), neighbors, 0));
        on_stack.push(start.clone());
        on_stack_set.insert(start.clone());

        while let Some((_, nbrs, idx)) = stack.last_mut() {
            if let Some(next) = nbrs.get(*idx).cloned() {
                *idx += 1;
                if on_stack_set.contains(&next) {
                    if let Some(pos) = on_stack.iter().position(|n| n == &next) {
                        let raw_cycle: Vec<String> = on_stack.get(pos..).unwrap_or(&[]).to_vec();
                        if !raw_cycle.is_empty() {
                            // Canonicalize rotation by lexicographically smallest node for dedup.
                            let min_idx = raw_cycle
                                .iter()
                                .enumerate()
                                .min_by(|(_, a), (_, b)| a.cmp(b))
                                .map(|(i, _)| i)
                                .unwrap_or(0);
                            let mut canonical = Vec::with_capacity(raw_cycle.len());
                            if let Some(tail) = raw_cycle.get(min_idx..) {
                                canonical.extend_from_slice(tail);
                            }
                            if let Some(head) = raw_cycle.get(..min_idx) {
                                canonical.extend_from_slice(head);
                            }
                            if seen_canonical.insert(canonical.clone()) {
                                let mut display = canonical;
                                if let Some(first) = display.first().cloned() {
                                    display.push(first);
                                }
                                cycles.push(display);
                            }
                        }
                    }
                } else if !visited_global.contains(&next) {
                    let next_nbrs: Vec<String> = graph
                        .get(&next)
                        .map(|s| s.iter().cloned().collect())
                        .unwrap_or_default();
                    on_stack.push(next.clone());
                    on_stack_set.insert(next.clone());
                    stack.push((next, next_nbrs, 0));
                }
            } else if let Some((done, _, _)) = stack.pop() {
                on_stack.pop();
                on_stack_set.remove(&done);
                visited_global.insert(done);
            }
        }
    }
    cycles
}

/// Runs all workspace diagnostics and returns a deterministic [`DoctorReport`].
pub fn diagnose_workspace(workspace: &DoctorWorkspaceInput) -> DoctorReport {
    let mut report = DoctorReport {
        config_path: workspace.config_path.clone(),
        tsconfig_path: workspace.tsconfig.as_ref().and_then(|t| t.path.clone()),
        targets_checked: workspace.targets.len(),
        ..DoctorReport::default()
    };

    if workspace.targets.is_empty() {
        report.push(DoctorFinding {
            severity: DoctorSeverity::Warning,
            code: "UnusedOutputTarget",
            message: "Codegen configuration defines 0 output targets under `generates`."
                .to_string(),
            target: None,
            file: workspace.config_path.clone(),
            suggestion: Some(
                "Add at least one target under `generates` or run `graphql-codegen-rs init`."
                    .to_string(),
            ),
        });
        return report;
    }

    // Track unique schema files and unique document files across the whole monorepo.
    let mut all_schema_files: BTreeSet<String> = BTreeSet::new();
    let mut unique_doc_sources: BTreeMap<String, Source> = BTreeMap::new();
    let mut seen_output_paths: BTreeMap<String, usize> = BTreeMap::new();

    for target in &workspace.targets {
        let norm_out = target.output_path.replace('\\', "/");
        let count = seen_output_paths.entry(norm_out.clone()).or_insert(0);
        *count += 1;
        if *count == 2 {
            report.push(DoctorFinding {
                severity: DoctorSeverity::Error,
                code: "DuplicateOutputTarget",
                message: format!(
                    "Output target \"{norm_out}\" is declared multiple times and targets will overwrite each other."
                ),
                target: Some(norm_out.clone()),
                file: workspace.config_path.clone(),
                suggestion: Some(
                    "Consolidate plugins under a single target key or write to distinct output paths."
                        .to_string(),
                ),
            });
        }

        if target.preset.is_none() && target.plugins.is_empty() {
            report.push(DoctorFinding {
                severity: DoctorSeverity::Warning,
                code: "UnusedOutputTarget",
                message: format!(
                    "Output target \"{norm_out}\" declares neither `preset` nor `plugins` and produces no output."
                ),
                target: Some(norm_out.clone()),
                file: workspace.config_path.clone(),
                suggestion: Some("Add `plugins` or `preset`, or remove this unused target.".to_string()),
            });
        }

        if !target.schema_patterns.is_empty() && target.schema_sources.is_empty() {
            report.push(DoctorFinding {
                severity: DoctorSeverity::Warning,
                code: "UnusedOutputTarget",
                message: format!(
                    "Schema pattern(s) [{}] for target \"{norm_out}\" matched 0 files.",
                    target.schema_patterns.join(", ")
                ),
                target: Some(norm_out.clone()),
                file: workspace.config_path.clone(),
                suggestion: Some(
                    "Verify the `schema` path/glob relative to the config file directory."
                        .to_string(),
                ),
            });
        }

        if target_requires_documents(target) {
            if target.document_patterns.is_empty() {
                report.push(DoctorFinding {
                    severity: DoctorSeverity::Warning,
                    code: "UnusedOutputTarget",
                    message: format!(
                        "Target \"{norm_out}\" uses operation/document plugins but has no `documents` configured."
                    ),
                    target: Some(norm_out.clone()),
                    file: workspace.config_path.clone(),
                    suggestion: Some(
                        "Add a `documents` glob matching your `.graphql`/`.ts`/`.tsx`/`.vue` operation files, or remove this unused target."
                            .to_string(),
                    ),
                });
            } else if target.document_sources.is_empty() {
                report.push(DoctorFinding {
                    severity: DoctorSeverity::Warning,
                    code: "UnusedOutputTarget",
                    message: format!(
                        "Document pattern(s) [{}] for target \"{norm_out}\" matched 0 files; this target is effectively unused.",
                        target.document_patterns.join(", ")
                    ),
                    target: Some(norm_out.clone()),
                    file: workspace.config_path.clone(),
                    suggestion: Some(
                        "Check your `documents` glob pattern(s) or remove the unused target from `generates`."
                            .to_string(),
                    ),
                });
            }
        }

        if let Some(near_cfg) = &target.near_op_config {
            if !near_cfg.base_types_path.is_empty()
                && !near_cfg.base_types_path.starts_with('~')
                && !target.base_types_exists
            {
                report.push(DoctorFinding {
                    severity: DoctorSeverity::Warning,
                    code: "MissingBaseTypesTarget",
                    message: format!(
                        "`near-operation-file` target \"{norm_out}\" references `baseTypesPath: \"{}\"` which is neither emitted by another target nor present on disk.",
                        near_cfg.base_types_path
                    ),
                    target: Some(norm_out.clone()),
                    file: workspace.config_path.clone(),
                    suggestion: Some(format!(
                        "Add a sibling `typescript` target generating \"{}\" or prefix a package path with `~`.",
                        near_cfg.base_types_path
                    )),
                });
            }
        }

        for s in &target.schema_sources {
            all_schema_files.insert(s.name.clone());
        }
        for d in &target.document_sources {
            unique_doc_sources
                .entry(d.name.clone())
                .or_insert_with(|| d.clone());
        }

        // Parse target schema to inspect custom scalars and enums.
        let parsed_schema = if !target.schema_sources.is_empty() {
            build_schema(&target.schema_sources).ok()
        } else {
            None
        };
        let has_enums = parsed_schema.as_ref().is_some_and(|s| {
            s.types
                .iter()
                .any(|t| !t.built_in && matches!(t.def, TypeDef::Enum(_)))
        });

        // TypeScript compiler option compatibility checks.
        if target_emits_typescript(target) {
            if target.config.enums_as_types && target.config.const_enums {
                report.push(DoctorFinding {
                    severity: DoctorSeverity::Warning,
                    code: "ConflictingEnumOptions",
                    message: format!(
                        "Target \"{norm_out}\" enables both `enumsAsTypes: true` and `constEnums: true`."
                    ),
                    target: Some(norm_out.clone()),
                    file: workspace.config_path.clone(),
                    suggestion: Some(
                        "Keep `enumsAsTypes: true` (recommended for `isolatedModules`) and remove `constEnums: true`."
                            .to_string(),
                    ),
                });
            }

            if let Some(ts) = &workspace.tsconfig {
                let requires_type_imports = ts.verbatim_module_syntax == Some(true)
                    || ts.imports_not_used_as_values.as_deref() == Some("error");
                if requires_type_imports
                    && !target.config.use_type_imports
                    && target_imports_types(target)
                {
                    let flag_name = if ts.verbatim_module_syntax == Some(true) {
                        "`verbatimModuleSyntax: true`"
                    } else {
                        "`importsNotUsedAsValues: \"error\"`"
                    };
                    report.push(DoctorFinding {
                        severity: DoctorSeverity::Error,
                        code: "VerbatimModuleSyntaxWithoutTypeImports",
                        message: format!(
                            "tsconfig enables {flag_name} but target \"{norm_out}\" does not set `useTypeImports: true`."
                        ),
                        target: Some(norm_out.clone()),
                        file: ts.path.clone(),
                        suggestion: Some(
                            "Set `useTypeImports: true` in global `config` (or on this target) so type-only imports emit `import type`."
                                .to_string(),
                        ),
                    });
                }

                let isolated = ts.isolated_modules == Some(true);
                let erasable = ts.erasable_syntax_only == Some(true);
                let is_const_enum = target.config.const_enums
                    || matches!(target.config.enum_type.as_deref(), Some("native-const"));
                let is_erased_enum = target.config.enums_as_types
                    || target.config.enums_as_const
                    || matches!(
                        target.config.enum_type.as_deref(),
                        Some("string-literal" | "const")
                    );

                if target_emits_schema_enums(target) {
                    if (isolated || erasable) && is_const_enum {
                        report.push(DoctorFinding {
                            severity: DoctorSeverity::Error,
                            code: "ConstEnumsWithIsolatedModules",
                            message: format!(
                                "Target \"{norm_out}\" emits `const enum` (`constEnums: true`) which fails TypeScript compilation (TS2748) when `isolatedModules: true` is enabled."
                            ),
                            target: Some(norm_out.clone()),
                            file: ts.path.clone(),
                            suggestion: Some(
                                "Replace `constEnums: true` with `enumsAsTypes: true` or `enumsAsConst: true`."
                                    .to_string(),
                            ),
                        });
                    } else if erasable && !is_erased_enum && has_enums {
                        report.push(DoctorFinding {
                            severity: DoctorSeverity::Error,
                            code: "EnumsAsTypesVsIsolatedModules",
                            message: format!(
                                "Target \"{norm_out}\" emits runtime TypeScript `enum` declarations while tsconfig enables `erasableSyntaxOnly: true` (TS1294)."
                            ),
                            target: Some(norm_out.clone()),
                            file: ts.path.clone(),
                            suggestion: Some(
                                "Set `enumsAsTypes: true` (or `enumsAsConst: true`) so generated enums are erasable TypeScript."
                                    .to_string(),
                            ),
                        });
                    } else if isolated && !is_erased_enum && has_enums {
                        report.push(DoctorFinding {
                            severity: DoctorSeverity::Warning,
                            code: "EnumsAsTypesVsIsolatedModules",
                            message: format!(
                                "Target \"{norm_out}\" emits runtime TypeScript `enum` declarations with `isolatedModules: true`; prefer `enumsAsTypes: true` or `enumsAsConst: true` for safe `import type` and single-file transpilers (esbuild/SWC/Vite)."
                            ),
                            target: Some(norm_out.clone()),
                            file: ts.path.clone(),
                            suggestion: Some(
                                "Enable `enumsAsTypes: true` (union types) or `enumsAsConst: true` (`as const` object + type)."
                                    .to_string(),
                            ),
                        });
                    }
                }

                // NodeNext / Node16 ESM import extension check for presets.
                let is_node_esm = ts.module_resolution.as_deref().is_some_and(|mr| {
                    mr.eq_ignore_ascii_case("nodenext") || mr.eq_ignore_ascii_case("node16")
                });
                if is_node_esm {
                    let has_import_ext = target
                        .config
                        .import_extension
                        .as_deref()
                        .is_some_and(|s| !s.is_empty())
                        || target
                            .client_preset_import_extension
                            .as_deref()
                            .is_some_and(|s| !s.is_empty());
                    if target.preset.is_some() && !has_import_ext {
                        report.push(DoctorFinding {
                            severity: DoctorSeverity::Warning,
                            code: "MissingEsmImportExtension",
                            message: format!(
                                "tsconfig sets `moduleResolution: \"{}\"` but preset target \"{norm_out}\" has no `importExtension` (e.g. `\".js\"`).",
                                ts.module_resolution.as_deref().unwrap_or("NodeNext")
                            ),
                            target: Some(norm_out.clone()),
                            file: ts.path.clone(),
                            suggestion: Some(
                                "Configure `importExtension: \".js\"` on the preset/target so relative imports resolve under NodeNext/Node16 ESM."
                                    .to_string(),
                            ),
                        });
                    }
                }
            }

            // Custom scalar & strictScalars checks.
            if let Some(schema) = &parsed_schema {
                let custom_scalars: Vec<&str> = schema
                    .types
                    .iter()
                    .filter(|t| {
                        !t.built_in
                            && matches!(t.def, TypeDef::Scalar)
                            && !BUILT_IN_SCALARS.contains(&t.name.as_str())
                    })
                    .map(|t| t.name.as_str())
                    .collect();

                let uses_scalars = matches!(target.preset.as_deref(), Some("client"))
                    || target.plugins.iter().any(|p| {
                        matches!(
                            p,
                            Plugin::Typescript
                                | Plugin::TypescriptOperations
                                | Plugin::TypescriptResolvers
                                | Plugin::TypescriptGenericSdk
                                | Plugin::TypescriptGraphqlRequest
                        )
                    });

                if uses_scalars {
                    for scalar_name in &custom_scalars {
                        if !target.config.scalars.contains_key(*scalar_name) {
                            report.push(DoctorFinding {
                                severity: DoctorSeverity::Warning,
                                code: "UnmappedCustomScalar",
                                message: format!(
                                    "Custom scalar \"{scalar_name}\" in target \"{norm_out}\" is not mapped in `config.scalars` and will fall back to `{}`.",
                                    target.config.default_scalar_type.as_deref().unwrap_or("unknown")
                                ),
                                target: Some(norm_out.clone()),
                                file: workspace.config_path.clone(),
                                suggestion: Some(format!(
                                    "Map `{scalar_name}` explicitly under `config.scalars` (e.g. `{scalar_name}: string`)."
                                )),
                            });
                        }
                    }

                    if !target.config.strict_scalars {
                        report.push(DoctorFinding {
                            severity: DoctorSeverity::Warning,
                            code: "MissingStrictScalars",
                            message: format!(
                                "Target \"{norm_out}\" does not set `strictScalars: true`; new custom scalars will silently fall back to `{}`.",
                                target.config.default_scalar_type.as_deref().unwrap_or("unknown")
                            ),
                            target: Some(norm_out.clone()),
                            file: workspace.config_path.clone(),
                            suggestion: Some(
                                "Set `strictScalars: true` and map every custom scalar explicitly under `config.scalars`."
                                    .to_string(),
                            ),
                        });
                    }
                }
            }
        }

        // Per-target check: document files matched, but zero GraphQL operations/fragments extracted.
        if target_requires_documents(target) && !target.document_sources.is_empty() {
            if let Ok((parsed_docs, _)) =
                parse_sourced_documents_with_warnings(&target.document_sources)
            {
                let has_any_def = parsed_docs.iter().any(|(_, d)| !d.definitions.is_empty());
                if !has_any_def {
                    report.push(DoctorFinding {
                        severity: DoctorSeverity::Warning,
                        code: "UnusedOutputTarget",
                        message: format!(
                            "Target \"{norm_out}\" scanned {} document file(s) but extracted 0 GraphQL operations or fragments.",
                            target.document_sources.len()
                        ),
                        target: Some(norm_out.clone()),
                        file: workspace.config_path.clone(),
                        suggestion: Some(
                            "Verify your `documents` glob matches files containing GraphQL operations or `gql` template tags."
                                .to_string(),
                        ),
                    });
                }
            }
        }
    }

    report.schemas_checked = all_schema_files.len();
    report.documents_checked = unique_doc_sources.len();

    // Parse all unique monorepo documents once for cross-package duplicate & cycle analysis.
    let all_doc_sources: Vec<Source> = unique_doc_sources.into_values().collect();
    if let Ok((sourced_docs, _)) = parse_sourced_documents_with_warnings(&all_doc_sources) {
        analyze_monorepo_documents(&sourced_docs, workspace, &mut report);
    }

    report
}

fn analyze_monorepo_documents(
    sourced_docs: &[(String, Document)],
    workspace: &DoctorWorkspaceInput,
    report: &mut DoctorReport,
) {
    // 1. Duplicate operation names & duplicate fragment names across files/packages.
    // Key: (OperationKind, name) -> list of (file, loc_string)
    let mut op_locations: BTreeMap<(OperationKind, String), Vec<(String, String)>> =
        BTreeMap::new();
    // Key: fragment name -> list of (file, loc_string, canonical_body)
    let mut frag_locations: BTreeMap<String, Vec<(String, String, String)>> = BTreeMap::new();
    // Fragment spread graph: fragment_name -> directly referenced fragment names.
    let mut frag_spread_graph: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
    // File defining each fragment: fragment_name -> defining source file(s).
    let mut frag_defined_in: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
    // Fragments spread inside each source file: source_file -> spread fragment names.
    let mut file_spreads: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();

    for (file, doc) in sourced_docs {
        for def in &doc.definitions {
            match def {
                Definition::Operation(op) => {
                    if let Some(name) = op.name.as_deref().filter(|s| !s.is_empty()) {
                        let loc = DiagnosticLocation::new(file, op.span)
                            .map(|l| l.to_string())
                            .unwrap_or_else(|| file.clone());
                        op_locations
                            .entry((op.kind, name.to_string()))
                            .or_default()
                            .push((file.clone(), loc));
                    }
                    collect_spreads_from_selection_set(
                        &op.selection_set,
                        file_spreads.entry(file.clone()).or_default(),
                    );
                }
                Definition::Fragment(frag) => {
                    let loc = DiagnosticLocation::new(file, frag.span)
                        .map(|l| l.to_string())
                        .unwrap_or_else(|| file.clone());
                    let printed = crate::ast::print_fragment(frag);
                    frag_locations.entry(frag.name.clone()).or_default().push((
                        file.clone(),
                        loc,
                        printed,
                    ));
                    frag_defined_in
                        .entry(frag.name.clone())
                        .or_default()
                        .insert(file.clone());
                    let entry = frag_spread_graph.entry(frag.name.clone()).or_default();
                    collect_spreads_from_selection_set(&frag.selection_set, entry);
                    collect_spreads_from_selection_set(
                        &frag.selection_set,
                        file_spreads.entry(file.clone()).or_default(),
                    );
                }
                _ => {}
            }
        }
    }

    for ((kind, op_name), locs) in &op_locations {
        if locs.len() > 1 {
            let distinct_locs: Vec<&str> = locs.iter().map(|(_, l)| l.as_str()).collect();
            let first_file = locs.first().map(|(f, _)| f.clone());
            report.push(DoctorFinding {
                severity: DoctorSeverity::Error,
                code: "DuplicateOperationName",
                message: format!(
                    "Duplicate {} operation \"{op_name}\" defined {} times across workspace: {}.",
                    kind.as_str(),
                    locs.len(),
                    distinct_locs.join(", ")
                ),
                target: None,
                file: first_file,
                suggestion: Some(format!(
                    "Rename \"{op_name}\" so every operation name is globally unique across monorepo packages."
                )),
            });
        }
    }

    for (frag_name, locs) in &frag_locations {
        if locs.len() > 1 {
            let distinct_locs: Vec<&str> = locs.iter().map(|(_, l, _)| l.as_str()).collect();
            let unique_bodies: BTreeSet<&str> = locs.iter().map(|(_, _, b)| b.as_str()).collect();
            let first_file = locs.first().map(|(f, _, _)| f.clone());
            let differing = unique_bodies.len() > 1;
            report.push(DoctorFinding {
                severity: if differing {
                    DoctorSeverity::Error
                } else {
                    DoctorSeverity::Warning
                },
                code: "DuplicateFragmentName",
                message: if differing {
                    format!(
                        "Conflicting fragment \"{frag_name}\" defined {} times with different selections across workspace: {}.",
                        locs.len(),
                        distinct_locs.join(", ")
                    )
                } else {
                    format!(
                        "Duplicate fragment \"{frag_name}\" defined {} times across workspace: {}.",
                        locs.len(),
                        distinct_locs.join(", ")
                    )
                },
                target: None,
                file: first_file,
                suggestion: Some(format!(
                    "Deduplicate or rename fragment \"{frag_name}\" so a single canonical definition is shared across packages."
                )),
            });
        }
    }

    // 2. Direct / indirect GraphQL fragment spread cycles (fragment A -> B -> A).
    for cycle in find_directed_cycles(&frag_spread_graph) {
        let first_file = cycle
            .first()
            .and_then(|name| frag_defined_in.get(name))
            .and_then(|files| files.iter().next())
            .cloned();
        report.push(DoctorFinding {
            severity: DoctorSeverity::Error,
            code: "CircularFragmentSpread",
            message: format!(
                "Circular GraphQL fragment spread cycle detected: {}.",
                cycle.join(" -> ")
            ),
            target: None,
            file: first_file,
            suggestion: Some(
                "Break the fragment spread cycle by inlining the shared leaf fields or removing the recursive spread."
                    .to_string(),
            ),
        });
    }

    // 3. Cross-file circular fragment imports (e.g. a.graphql <-> b.graphql).
    // Check both raw source file graph and any `near-operation-file` mapped output file graph.
    let mut raw_file_graph: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
    for (src_file, spreads) in &file_spreads {
        for spread_name in spreads {
            if let Some(def_files) = frag_defined_in.get(spread_name) {
                for def_file in def_files {
                    if def_file != src_file {
                        raw_file_graph
                            .entry(src_file.clone())
                            .or_default()
                            .insert(def_file.clone());
                    }
                }
            }
        }
    }

    let mut reported_file_cycles: BTreeSet<String> = BTreeSet::new();
    for cycle in find_directed_cycles(&raw_file_graph) {
        if cycle.len() >= 3 {
            let sig = cycle.join(" -> ");
            if reported_file_cycles.insert(sig.clone()) {
                report.push(DoctorFinding {
                    severity: DoctorSeverity::Error,
                    code: "CircularFragmentImport",
                    message: format!("Circular cross-file fragment import cycle detected: {sig}."),
                    target: None,
                    file: cycle.first().cloned(),
                    suggestion: Some(
                        "Extract shared fragments into a leaf `.graphql` module imported by both files to eliminate circular TypeScript imports."
                            .to_string(),
                    ),
                });
            }
        }
    }

    // Also check generated sibling import cycles specifically for `near-operation-file` targets
    // where `fileName` merging or `filePerOperation` can map multiple source files to sibling outputs.
    for target in &workspace.targets {
        let Some(near_cfg) = &target.near_op_config else {
            continue;
        };
        if near_cfg.import_all_fragments_from.is_some() {
            continue;
        }
        let mut per_file: BTreeMap<String, Vec<Document>> = BTreeMap::new();
        for (f, d) in sourced_docs {
            per_file.entry(f.clone()).or_default().push(d.clone());
        }
        let mut frag_out_file: BTreeMap<String, String> = BTreeMap::new();
        for (src_file, docs) in &per_file {
            for doc in docs {
                for def in &doc.definitions {
                    if let Definition::Fragment(frag) = def {
                        let out_p =
                            compute_output_path_for_fragment(src_file, &frag.name, near_cfg);
                        frag_out_file.insert(frag.name.clone(), out_p);
                    }
                }
            }
        }
        let mut gen_graph: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
        for (src_file, docs) in &per_file {
            let out_p = compute_output_path_for_docs(src_file, docs, near_cfg);
            let mut spreads = BTreeSet::new();
            for doc in docs {
                for def in &doc.definitions {
                    match def {
                        Definition::Operation(op) => {
                            collect_spreads_from_selection_set(&op.selection_set, &mut spreads);
                        }
                        Definition::Fragment(frag) => {
                            collect_spreads_from_selection_set(&frag.selection_set, &mut spreads);
                        }
                        _ => {}
                    }
                }
            }
            for spread_name in spreads {
                if let Some(target_out) = frag_out_file.get(&spread_name) {
                    if target_out != &out_p {
                        gen_graph
                            .entry(out_p.clone())
                            .or_default()
                            .insert(target_out.clone());
                    }
                }
            }
        }
        for cycle in find_directed_cycles(&gen_graph) {
            if cycle.len() >= 3 {
                let sig = format!("near-op:{}", cycle.join(" -> "));
                // Avoid double-reporting if raw source cycle already caught identical cycle size.
                if reported_file_cycles.is_empty() && reported_file_cycles.insert(sig) {
                    report.push(DoctorFinding {
                        severity: DoctorSeverity::Error,
                        code: "CircularFragmentImport",
                        message: format!(
                            "Generated `near-operation-file` modules form a circular fragment import cycle: {}.",
                            cycle.join(" -> ")
                        ),
                        target: Some(target.output_path.clone()),
                        file: cycle.first().cloned(),
                        suggestion: Some(
                            "Move shared fragments into a dedicated file or configure `importAllFragmentsFrom`."
                                .to_string(),
                        ),
                    });
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_jsonc_tsconfig_with_comments_and_trailing_commas() {
        let raw = r#"{
            // base config
            "extends": "./tsconfig.base.json",
            /* compiler flags */
            "compilerOptions": {
                "verbatimModuleSyntax": true,
                "isolatedModules": true,
                "erasableSyntaxOnly": false,
                "moduleResolution": "NodeNext",
                "strict": true,
            },
        }"#;
        let (opts, extends) =
            TsConfigOptions::parse_jsonc(raw, Some("tsconfig.json".into())).expect("parse");
        assert_eq!(extends.as_deref(), Some("./tsconfig.base.json"));
        assert_eq!(opts.verbatim_module_syntax, Some(true));
        assert_eq!(opts.isolated_modules, Some(true));
        assert_eq!(opts.erasable_syntax_only, Some(false));
        assert_eq!(opts.module_resolution.as_deref(), Some("NodeNext"));
        assert_eq!(opts.strict, Some(true));
    }

    #[test]
    fn flags_all_workspace_pitfalls_deterministically() {
        let schema = Source::new(
            "schema.graphql",
            r#"
            scalar DateTime
            enum Status { OPEN CLOSED }
            type User { id: ID!, status: Status!, createdAt: DateTime! }
            type Query { user(id: ID!): User }
            "#,
        );
        let doc_a = Source::new(
            "packages/a/user.graphql",
            r#"
            fragment FragA on User { id ...FragB }
            query GetUser($id: ID!) { user(id: $id) { ...FragA } }
            "#,
        );
        let doc_b = Source::new(
            "packages/b/profile.graphql",
            r#"
            fragment FragB on User { status ...FragA }
            query GetUser($id: ID!) { user(id: $id) { id } }
            "#,
        );

        let workspace = DoctorWorkspaceInput {
            config_path: Some("codegen.ts".into()),
            tsconfig: Some(TsConfigOptions {
                path: Some("tsconfig.json".into()),
                verbatim_module_syntax: Some(true),
                isolated_modules: Some(true),
                module_resolution: Some("NodeNext".into()),
                ..TsConfigOptions::default()
            }),
            targets: vec![
                DoctorTargetInput {
                    output_path: "src/gql/".into(),
                    preset: Some("client".into()),
                    plugins: Vec::new(),
                    config: CodegenConfig {
                        const_enums: true,
                        ..CodegenConfig::default()
                    },
                    near_op_config: None,
                    client_preset_import_extension: None,
                    schema_patterns: vec!["schema.graphql".into()],
                    document_patterns: vec!["packages/**/*.graphql".into()],
                    schema_sources: vec![schema.clone()],
                    document_sources: vec![doc_a, doc_b],
                    base_types_exists: true,
                },
                DoctorTargetInput {
                    output_path: "src/dead.ts".into(),
                    preset: None,
                    plugins: vec![Plugin::TypescriptOperations],
                    config: CodegenConfig::default(),
                    near_op_config: None,
                    client_preset_import_extension: None,
                    schema_patterns: vec!["schema.graphql".into()],
                    document_patterns: vec!["src/missing/**/*.graphql".into()],
                    schema_sources: vec![schema],
                    document_sources: Vec::new(),
                    base_types_exists: true,
                },
            ],
        };

        let report = diagnose_workspace(&workspace);
        let codes: BTreeSet<&str> = report.findings.iter().map(|f| f.code).collect();
        assert!(codes.contains("VerbatimModuleSyntaxWithoutTypeImports"));
        assert!(codes.contains("ConstEnumsWithIsolatedModules"));
        assert!(codes.contains("UnmappedCustomScalar"));
        assert!(codes.contains("MissingStrictScalars"));
        assert!(codes.contains("UnusedOutputTarget"));
        assert!(codes.contains("DuplicateOperationName"));
        assert!(codes.contains("CircularFragmentSpread"));
        assert!(codes.contains("CircularFragmentImport"));
        assert!(codes.contains("MissingEsmImportExtension"));
        assert!(report.has_errors());
    }

    #[test]
    fn clean_workspace_reports_zero_findings() {
        let schema = Source::new(
            "schema.graphql",
            "scalar DateTime\nenum Status { OPEN }\ntype Query { now: DateTime!, status: Status! }",
        );
        let doc = Source::new("src/query.graphql", "query Now { now status }");
        let mut cfg = CodegenConfig {
            use_type_imports: true,
            enums_as_types: true,
            strict_scalars: true,
            ..CodegenConfig::default()
        };
        cfg.scalars.insert(
            "DateTime".into(),
            crate::ScalarMapping::Single("string".into()),
        );

        let workspace = DoctorWorkspaceInput {
            config_path: Some("codegen.yml".into()),
            tsconfig: Some(TsConfigOptions {
                path: Some("tsconfig.json".into()),
                verbatim_module_syntax: Some(true),
                isolated_modules: Some(true),
                strict: Some(true),
                ..TsConfigOptions::default()
            }),
            targets: vec![DoctorTargetInput {
                output_path: "src/gql/".into(),
                preset: Some("client".into()),
                plugins: Vec::new(),
                config: cfg,
                near_op_config: None,
                client_preset_import_extension: None,
                schema_patterns: vec!["schema.graphql".into()],
                document_patterns: vec!["src/**/*.graphql".into()],
                schema_sources: vec![schema],
                document_sources: vec![doc],
                base_types_exists: true,
            }],
        };

        let report = diagnose_workspace(&workspace);
        assert!(
            report.is_clean(),
            "expected clean report, got: {:?}",
            report.findings
        );
    }
}
