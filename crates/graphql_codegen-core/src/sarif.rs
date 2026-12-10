//! OASIS SARIF 2.1.0 report emitter for `audit`, `diff`, and `compose` CI code-scanning integrations.
//!
//! Produces deterministic, schema-valid SARIF 2.1.0 JSON ready for direct upload to GitHub
//! Code Scanning (`github/codeql-action/upload-sarif`) and GitLab SAST / Security dashboards.

use crate::ast::{Definition, TypeDefinition};
use crate::audit::{AuditReport, AuditSeverity};
use crate::cache::sha256_hex;
use crate::compose::{CompositionReport, CompositionSeverity};
use crate::diff::{ChangeType, Criticality, SchemaDiffReport};
use crate::{introspection, is_blank, parser, Source};
use serde::Serialize;
use std::collections::BTreeMap;

/// Official OASIS SARIF 2.1.0 JSON Schema URI.
pub const SARIF_SCHEMA_URI: &str = "https://json.schemastore.org/sarif-2.1.0.json";

/// OASIS SARIF format version string.
pub const SARIF_VERSION: &str = "2.1.0";

/// Tool driver name reported in `runs[].tool.driver.name`.
pub const SARIF_TOOL_NAME: &str = "graphql-codegen-rs";

/// Tool homepage URI reported in `runs[].tool.driver.informationUri`.
pub const SARIF_TOOL_INFORMATION_URI: &str = "https://github.com/louismarie/graphql-codegen-rs";

/// Top-level OASIS SARIF 2.1.0 log object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifLog {
    #[serde(rename = "$schema")]
    pub schema: &'static str,
    pub version: &'static str,
    pub runs: Vec<SarifRun>,
}

impl SarifLog {
    /// Serializes the SARIF 2.1.0 log as pretty-printed JSON.
    pub fn to_json_pretty(&self) -> Result<String, serde_json::Error> {
        serde_json::to_string_pretty(self)
    }
}

/// A single SARIF 2.1.0 analysis run.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifRun {
    pub tool: SarifTool,
    pub results: Vec<SarifResult>,
}

/// SARIF `tool` object containing the `driver` descriptor.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifTool {
    pub driver: SarifDriver,
}

/// SARIF `tool.driver` component describing `graphql-codegen-rs` and its rules.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifDriver {
    pub name: String,
    pub version: String,
    #[serde(rename = "informationUri")]
    pub information_uri: String,
    pub rules: Vec<SarifRule>,
}

/// SARIF `reportingDescriptor` entry inside `tool.driver.rules[]`.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifRule {
    pub id: String,
    pub name: String,
    #[serde(rename = "shortDescription")]
    pub short_description: SarifMessage,
    #[serde(rename = "fullDescription")]
    pub full_description: SarifMessage,
    #[serde(rename = "helpUri", skip_serializing_if = "Option::is_none")]
    pub help_uri: Option<String>,
    #[serde(rename = "defaultConfiguration")]
    pub default_configuration: SarifReportingConfiguration,
    #[serde(skip_serializing_if = "BTreeMap::is_empty")]
    pub properties: BTreeMap<String, serde_json::Value>,
}

/// SARIF `reportingConfiguration` (`level`: `"error"`, `"warning"`, or `"note"`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifReportingConfiguration {
    pub level: &'static str,
}

/// SARIF `message` object (`{ "text": "..." }`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifMessage {
    pub text: String,
}

/// SARIF `result` entry inside `runs[].results[]`.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifResult {
    #[serde(rename = "ruleId")]
    pub rule_id: String,
    #[serde(rename = "ruleIndex")]
    pub rule_index: usize,
    pub level: &'static str,
    pub message: SarifMessage,
    pub locations: Vec<SarifLocation>,
    #[serde(
        rename = "partialFingerprints",
        skip_serializing_if = "BTreeMap::is_empty"
    )]
    pub partial_fingerprints: BTreeMap<String, String>,
    #[serde(skip_serializing_if = "BTreeMap::is_empty")]
    pub properties: BTreeMap<String, serde_json::Value>,
}

/// SARIF `location` combining physical file/line/column and optional logical GraphQL path.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifLocation {
    #[serde(rename = "physicalLocation")]
    pub physical_location: SarifPhysicalLocation,
    #[serde(rename = "logicalLocations", skip_serializing_if = "Vec::is_empty")]
    pub logical_locations: Vec<SarifLogicalLocation>,
}

/// SARIF `physicalLocation` (`artifactLocation` + 1-based `region`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifPhysicalLocation {
    #[serde(rename = "artifactLocation")]
    pub artifact_location: SarifArtifactLocation,
    pub region: SarifRegion,
}

/// SARIF `artifactLocation` (`uri`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifArtifactLocation {
    pub uri: String,
}

/// SARIF 1-based `region` (`startLine >= 1`, `startColumn >= 1`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifRegion {
    #[serde(rename = "startLine")]
    pub start_line: usize,
    #[serde(rename = "startColumn")]
    pub start_column: usize,
}

/// SARIF `logicalLocation` describing a GraphQL schema/operation path (e.g. `User.email`).
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct SarifLogicalLocation {
    pub name: String,
    #[serde(rename = "fullyQualifiedName")]
    pub fully_qualified_name: String,
    pub kind: &'static str,
}

/// Normalizes a file path into a clean relative POSIX SARIF artifact URI.
pub fn normalize_sarif_uri(raw: &str) -> String {
    let mut s = raw.replace('\\', "/");
    while let Some(rest) = s.strip_prefix("./") {
        s = rest.to_string();
    }
    if s.is_empty() {
        "schema.graphql".to_string()
    } else {
        s
    }
}

fn fingerprint(rule_id: &str, uri: &str, line: usize, col: usize, message: &str) -> String {
    let raw = format!("{rule_id}|{uri}|{line}|{col}|{message}");
    let hex = sha256_hex(raw.as_bytes());
    hex.chars().take(32).collect()
}

fn audit_rules() -> Vec<SarifRule> {
    let mut deprecated_props = BTreeMap::new();
    deprecated_props.insert(
        "tags".to_string(),
        serde_json::json!(["graphql", "maintainability", "deprecation"]),
    );
    deprecated_props.insert("precision".to_string(), serde_json::json!("very-high"));

    let mut depth_props = BTreeMap::new();
    depth_props.insert(
        "tags".to_string(),
        serde_json::json!(["graphql", "security", "dos-protection"]),
    );
    depth_props.insert("precision".to_string(), serde_json::json!("very-high"));
    depth_props.insert("security-severity".to_string(), serde_json::json!("5.0"));

    let mut scalar_props = BTreeMap::new();
    scalar_props.insert(
        "tags".to_string(),
        serde_json::json!(["graphql", "type-safety"]),
    );
    scalar_props.insert("precision".to_string(), serde_json::json!("very-high"));

    let mut unused_props = BTreeMap::new();
    unused_props.insert(
        "tags".to_string(),
        serde_json::json!(["graphql", "maintainability", "dead-code"]),
    );
    unused_props.insert("precision".to_string(), serde_json::json!("very-high"));

    vec![
        SarifRule {
            id: "DeprecatedFieldUsage".to_string(),
            name: "DeprecatedFieldUsage".to_string(),
            short_description: SarifMessage {
                text: "Usage of a @deprecated GraphQL field, argument, input field, or enum value"
                    .to_string(),
            },
            full_description: SarifMessage {
                text: "Detects operations and fragments selecting @deprecated schema fields, arguments, input fields, or enum values and cites the schema deprecation reason."
                    .to_string(),
            },
            help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
            default_configuration: SarifReportingConfiguration { level: "warning" },
            properties: deprecated_props,
        },
        SarifRule {
            id: "ExcessiveSelectionDepth".to_string(),
            name: "ExcessiveSelectionDepth".to_string(),
            short_description: SarifMessage {
                text: "GraphQL operation exceeds maximum allowed selection nesting depth"
                    .to_string(),
            },
            full_description: SarifMessage {
                text: "Detects deeply nested GraphQL operation selections (including across fragment spreads) exceeding the configured depth threshold."
                    .to_string(),
            },
            help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
            default_configuration: SarifReportingConfiguration { level: "warning" },
            properties: depth_props,
        },
        SarifRule {
            id: "UnmappedCustomScalar".to_string(),
            name: "UnmappedCustomScalar".to_string(),
            short_description: SarifMessage {
                text: "Custom GraphQL scalar is missing an explicit TypeScript scalar mapping"
                    .to_string(),
            },
            full_description: SarifMessage {
                text: "Detects custom GraphQL scalars declared in the schema without an explicit `config.scalars` mapping, which causes codegen to fall back to `unknown`."
                    .to_string(),
            },
            help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
            default_configuration: SarifReportingConfiguration { level: "warning" },
            properties: scalar_props,
        },
        SarifRule {
            id: "UnusedFragment".to_string(),
            name: "UnusedFragment".to_string(),
            short_description: SarifMessage {
                text: "GraphQL fragment is defined but never transitively used by any operation"
                    .to_string(),
            },
            full_description: SarifMessage {
                text: "Detects dead GraphQL fragment definitions that are not transitively reachable from any executable operation in the project."
                    .to_string(),
            },
            help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
            default_configuration: SarifReportingConfiguration { level: "warning" },
            properties: unused_props,
        },
    ]
}

fn audit_severity_to_sarif_level(severity: AuditSeverity) -> &'static str {
    match severity {
        AuditSeverity::Error => "error",
        AuditSeverity::Warning => "warning",
        AuditSeverity::Info => "note",
    }
}

/// Converts an [`AuditReport`] into a schema-valid OASIS SARIF 2.1.0 [`SarifLog`].
pub fn audit_report_to_sarif(report: &AuditReport, default_schema_uri: &str) -> SarifLog {
    let mut rules = audit_rules();
    let mut rule_indices: BTreeMap<String, usize> = rules
        .iter()
        .enumerate()
        .map(|(idx, r)| (r.id.clone(), idx))
        .collect();

    let fallback_uri = normalize_sarif_uri(default_schema_uri);
    let mut results = Vec::with_capacity(report.findings.len());

    for finding in &report.findings {
        let rule_index = match rule_indices.get(finding.rule) {
            Some(&idx) => idx,
            None => {
                let idx = rules.len();
                rules.push(SarifRule {
                    id: finding.rule.to_string(),
                    name: finding.rule.to_string(),
                    short_description: SarifMessage {
                        text: format!("GraphQL audit rule {}", finding.rule),
                    },
                    full_description: SarifMessage {
                        text: format!("GraphQL static analysis rule {}.", finding.rule),
                    },
                    help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
                    default_configuration: SarifReportingConfiguration {
                        level: audit_severity_to_sarif_level(finding.severity),
                    },
                    properties: BTreeMap::new(),
                });
                rule_indices.insert(finding.rule.to_string(), idx);
                idx
            }
        };

        let (uri, start_line, start_column) = match &finding.location {
            Some(loc) => (
                normalize_sarif_uri(&loc.file),
                loc.line.max(1),
                loc.column.max(1),
            ),
            None => (fallback_uri.clone(), 1, 1),
        };

        let logical_locations = match &finding.path {
            Some(path) if !path.is_empty() => vec![SarifLogicalLocation {
                name: path.clone(),
                fully_qualified_name: path.clone(),
                kind: "member",
            }],
            _ => Vec::new(),
        };

        let mut partial_fingerprints = BTreeMap::new();
        partial_fingerprints.insert(
            "primaryLocationLineHash".to_string(),
            fingerprint(
                finding.rule,
                &uri,
                start_line,
                start_column,
                &finding.message,
            ),
        );

        let mut properties = BTreeMap::new();
        if let Some(reason) = &finding.reason {
            properties.insert("reason".to_string(), serde_json::json!(reason));
        }
        if let Some(path) = &finding.path {
            properties.insert("path".to_string(), serde_json::json!(path));
        }

        results.push(SarifResult {
            rule_id: finding.rule.to_string(),
            rule_index,
            level: audit_severity_to_sarif_level(finding.severity),
            message: SarifMessage {
                text: finding.message.clone(),
            },
            locations: vec![SarifLocation {
                physical_location: SarifPhysicalLocation {
                    artifact_location: SarifArtifactLocation { uri },
                    region: SarifRegion {
                        start_line,
                        start_column,
                    },
                },
                logical_locations,
            }],
            partial_fingerprints,
            properties,
        });
    }

    SarifLog {
        schema: SARIF_SCHEMA_URI,
        version: SARIF_VERSION,
        runs: vec![SarifRun {
            tool: SarifTool {
                driver: SarifDriver {
                    name: SARIF_TOOL_NAME.to_string(),
                    version: env!("CARGO_PKG_VERSION").to_string(),
                    information_uri: SARIF_TOOL_INFORMATION_URI.to_string(),
                    rules,
                },
            },
            results,
        }],
    }
}

fn criticality_to_sarif_level(criticality: Criticality) -> &'static str {
    match criticality {
        Criticality::Breaking => "error",
        Criticality::Dangerous => "warning",
        Criticality::Safe => "note",
    }
}

fn change_type_pascal_name(ct: ChangeType) -> String {
    let raw = ct.to_string();
    let mut out = String::with_capacity(raw.len());
    for part in raw.split('_') {
        let mut chars = part.chars();
        if let Some(first) = chars.next() {
            out.push(first.to_ascii_uppercase());
            for ch in chars {
                out.push(ch.to_ascii_lowercase());
            }
        }
    }
    out
}

fn change_type_description(ct: ChangeType) -> String {
    let words = ct.to_string().to_ascii_lowercase().replace('_', " ");
    format!("GraphQL schema change: {words}.")
}

/// Indexes 1-based SDL spans for GraphQL schema paths (`Type`, `Type.field`, `Type.field.arg`,
/// `@directive`, `@directive.arg`, `schema`) from parsed SDL sources so SARIF `diff` annotations
/// point directly at the modified schema line & column whenever possible.
fn index_schema_source_spans(sources: &[Source]) -> BTreeMap<String, (String, usize, usize)> {
    let mut map: BTreeMap<String, (String, usize, usize)> = BTreeMap::new();
    for src in sources {
        if introspection::is_introspection_json(&src.name, &src.body) || is_blank(&src.body) {
            continue;
        }
        let Ok(doc) = parser::parse_document(&src.body) else {
            continue;
        };
        let uri = normalize_sarif_uri(&src.name);
        for def in &doc.definitions {
            match def {
                Definition::Schema(s) | Definition::SchemaExtension(s) => {
                    if s.span.is_known() {
                        map.entry("schema".to_string()).or_insert((
                            uri.clone(),
                            s.span.line.max(1),
                            s.span.column.max(1),
                        ));
                    }
                }
                Definition::Directive(d) => {
                    let key = format!("@{}", d.name);
                    if d.span.is_known() {
                        map.entry(key.clone()).or_insert((
                            uri.clone(),
                            d.span.line.max(1),
                            d.span.column.max(1),
                        ));
                    }
                    for arg in &d.arguments {
                        if arg.span.is_known() {
                            map.entry(format!("{key}.{}", arg.name)).or_insert((
                                uri.clone(),
                                arg.span.line.max(1),
                                arg.span.column.max(1),
                            ));
                        }
                    }
                }
                Definition::Type(td) | Definition::TypeExtension(td) => {
                    let tname = td.name().to_string();
                    let tspan = td.span();
                    if tspan.is_known() {
                        map.entry(tname.clone()).or_insert((
                            uri.clone(),
                            tspan.line.max(1),
                            tspan.column.max(1),
                        ));
                    }
                    match td {
                        TypeDefinition::Object(o) | TypeDefinition::Interface(o) => {
                            for field in &o.fields {
                                let fkey = format!("{tname}.{}", field.name);
                                if field.span.is_known() {
                                    map.entry(fkey.clone()).or_insert((
                                        uri.clone(),
                                        field.span.line.max(1),
                                        field.span.column.max(1),
                                    ));
                                }
                                for arg in &field.arguments {
                                    if arg.span.is_known() {
                                        map.entry(format!("{fkey}.{}", arg.name)).or_insert((
                                            uri.clone(),
                                            arg.span.line.max(1),
                                            arg.span.column.max(1),
                                        ));
                                    }
                                }
                            }
                        }
                        TypeDefinition::Enum(e) => {
                            for val in &e.values {
                                if val.span.is_known() {
                                    map.entry(format!("{tname}.{}", val.name)).or_insert((
                                        uri.clone(),
                                        val.span.line.max(1),
                                        val.span.column.max(1),
                                    ));
                                }
                            }
                        }
                        TypeDefinition::InputObject(io) => {
                            for field in &io.fields {
                                if field.span.is_known() {
                                    map.entry(format!("{tname}.{}", field.name)).or_insert((
                                        uri.clone(),
                                        field.span.line.max(1),
                                        field.span.column.max(1),
                                    ));
                                }
                            }
                        }
                        TypeDefinition::Scalar(_) | TypeDefinition::Union(_) => {}
                    }
                }
                _ => {}
            }
        }
    }
    map
}

fn lookup_diff_location(
    path: &str,
    span_index: &BTreeMap<String, (String, usize, usize)>,
    fallback_uri: &str,
) -> (String, usize, usize) {
    if let Some(loc) = span_index.get(path) {
        return loc.clone();
    }
    // Walk up dot-separated parent segments (e.g. `User.deletedField` -> `User`).
    let mut cur = path;
    while let Some((parent, _)) = cur.rsplit_once('.') {
        if let Some(loc) = span_index.get(parent) {
            return loc.clone();
        }
        cur = parent;
    }
    (fallback_uri.to_string(), 1, 1)
}

/// Converts a [`SchemaDiffReport`] into a schema-valid OASIS SARIF 2.1.0 [`SarifLog`].
pub fn diff_report_to_sarif(report: &SchemaDiffReport, schema_uri: &str) -> SarifLog {
    diff_report_to_sarif_with_sources(report, &[], schema_uri)
}

/// Converts a [`SchemaDiffReport`] into a schema-valid OASIS SARIF 2.1.0 [`SarifLog`],
/// resolving exact 1-based SDL line & column locations from `new_schema_sources` where available.
pub fn diff_report_to_sarif_with_sources(
    report: &SchemaDiffReport,
    new_schema_sources: &[Source],
    fallback_schema_uri: &str,
) -> SarifLog {
    let fallback_uri = normalize_sarif_uri(fallback_schema_uri);
    let span_index = index_schema_source_spans(new_schema_sources);

    // Collect distinct rule descriptors deterministically by rule ID (keeping the highest
    // severity observed for each change type, since Breaking < Dangerous < Safe).
    let mut rule_meta: BTreeMap<String, (ChangeType, Criticality)> = BTreeMap::new();
    for change in &report.changes {
        let id = change.change_type.to_string();
        rule_meta
            .entry(id)
            .and_modify(|(_, crit)| {
                if change.criticality < *crit {
                    *crit = change.criticality;
                }
            })
            .or_insert((change.change_type, change.criticality));
    }

    let mut rules: Vec<SarifRule> = Vec::with_capacity(rule_meta.len());
    let mut rule_indices: BTreeMap<String, usize> = BTreeMap::new();
    for (idx, (rule_id, (change_type, criticality))) in rule_meta.into_iter().enumerate() {
        let mut props = BTreeMap::new();
        let crit_tag = match criticality {
            Criticality::Breaking => "breaking-change",
            Criticality::Dangerous => "dangerous-change",
            Criticality::Safe => "safe-change",
        };
        props.insert(
            "tags".to_string(),
            serde_json::json!(["graphql", "schema-diff", crit_tag]),
        );
        props.insert("precision".to_string(), serde_json::json!("very-high"));
        let desc = change_type_description(change_type);
        rules.push(SarifRule {
            id: rule_id.clone(),
            name: change_type_pascal_name(change_type),
            short_description: SarifMessage { text: desc.clone() },
            full_description: SarifMessage { text: desc },
            help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
            default_configuration: SarifReportingConfiguration {
                level: criticality_to_sarif_level(criticality),
            },
            properties: props,
        });
        rule_indices.insert(rule_id, idx);
    }

    let mut results = Vec::with_capacity(report.changes.len());
    for change in &report.changes {
        let rule_id = change.change_type.to_string();
        let rule_index = rule_indices.get(&rule_id).copied().unwrap_or(0);
        let (uri, start_line, start_column) =
            lookup_diff_location(&change.path, &span_index, &fallback_uri);

        let logical_locations = if !change.path.is_empty() {
            vec![SarifLogicalLocation {
                name: change.path.clone(),
                fully_qualified_name: change.path.clone(),
                kind: "member",
            }]
        } else {
            Vec::new()
        };

        let mut partial_fingerprints = BTreeMap::new();
        partial_fingerprints.insert(
            "primaryLocationLineHash".to_string(),
            fingerprint(&rule_id, &uri, start_line, start_column, &change.message),
        );

        let mut properties = BTreeMap::new();
        properties.insert(
            "criticality".to_string(),
            serde_json::json!(change.criticality.to_string()),
        );
        properties.insert(
            "changeType".to_string(),
            serde_json::json!(rule_id.as_str()),
        );
        if !change.path.is_empty() {
            properties.insert("path".to_string(), serde_json::json!(change.path.as_str()));
        }

        results.push(SarifResult {
            rule_id,
            rule_index,
            level: criticality_to_sarif_level(change.criticality),
            message: SarifMessage {
                text: change.message.clone(),
            },
            locations: vec![SarifLocation {
                physical_location: SarifPhysicalLocation {
                    artifact_location: SarifArtifactLocation { uri },
                    region: SarifRegion {
                        start_line,
                        start_column,
                    },
                },
                logical_locations,
            }],
            partial_fingerprints,
            properties,
        });
    }

    SarifLog {
        schema: SARIF_SCHEMA_URI,
        version: SARIF_VERSION,
        runs: vec![SarifRun {
            tool: SarifTool {
                driver: SarifDriver {
                    name: SARIF_TOOL_NAME.to_string(),
                    version: env!("CARGO_PKG_VERSION").to_string(),
                    information_uri: SARIF_TOOL_INFORMATION_URI.to_string(),
                    rules,
                },
            },
            results,
        }],
    }
}

fn compose_severity_to_sarif_level(severity: CompositionSeverity) -> &'static str {
    match severity {
        CompositionSeverity::Error => "error",
        CompositionSeverity::Warning => "warning",
    }
}

fn compose_code_pascal_name(code: &str) -> String {
    let mut out = String::with_capacity(code.len());
    for part in code.split('_') {
        let mut chars = part.chars();
        if let Some(first) = chars.next() {
            out.push(first.to_ascii_uppercase());
            for ch in chars {
                out.push(ch.to_ascii_lowercase());
            }
        }
    }
    out
}

fn compose_code_description(code: &str) -> String {
    let words = code.to_ascii_lowercase().replace('_', " ");
    format!("Apollo Federation v2 composition rule: {words}.")
}

/// Converts a Federation v2 [`CompositionReport`] into a schema-valid OASIS SARIF 2.1.0 [`SarifLog`].
pub fn compose_report_to_sarif(report: &CompositionReport) -> SarifLog {
    let mut rule_meta: BTreeMap<&'static str, CompositionSeverity> = BTreeMap::new();
    for diag in &report.diagnostics {
        rule_meta
            .entry(diag.code)
            .and_modify(|sev| {
                if diag.severity < *sev {
                    *sev = diag.severity;
                }
            })
            .or_insert(diag.severity);
    }

    let mut rules: Vec<SarifRule> = Vec::with_capacity(rule_meta.len());
    let mut rule_indices: BTreeMap<&'static str, usize> = BTreeMap::new();
    for (idx, (code, severity)) in rule_meta.into_iter().enumerate() {
        let mut props = BTreeMap::new();
        props.insert(
            "tags".to_string(),
            serde_json::json!(["graphql", "federation-v2", "composition"]),
        );
        props.insert("precision".to_string(), serde_json::json!("very-high"));
        let desc = compose_code_description(code);
        rules.push(SarifRule {
            id: code.to_string(),
            name: compose_code_pascal_name(code),
            short_description: SarifMessage { text: desc.clone() },
            full_description: SarifMessage { text: desc },
            help_uri: Some(SARIF_TOOL_INFORMATION_URI.to_string()),
            default_configuration: SarifReportingConfiguration {
                level: compose_severity_to_sarif_level(severity),
            },
            properties: props,
        });
        rule_indices.insert(code, idx);
    }

    let mut results = Vec::with_capacity(report.diagnostics.len());
    for diag in &report.diagnostics {
        let rule_index = rule_indices.get(diag.code).copied().unwrap_or(0);
        let (uri, start_line, start_column) = match &diag.location {
            Some(loc) => (
                normalize_sarif_uri(&loc.file),
                loc.line.max(1),
                loc.column.max(1),
            ),
            None => ("supergraph.graphql".to_string(), 1, 1),
        };

        let logical_locations = match &diag.path {
            Some(path) if !path.is_empty() => vec![SarifLogicalLocation {
                name: path.clone(),
                fully_qualified_name: path.clone(),
                kind: "member",
            }],
            _ => Vec::new(),
        };

        let mut partial_fingerprints = BTreeMap::new();
        partial_fingerprints.insert(
            "primaryLocationLineHash".to_string(),
            fingerprint(diag.code, &uri, start_line, start_column, &diag.message),
        );

        let mut properties = BTreeMap::new();
        properties.insert("code".to_string(), serde_json::json!(diag.code));
        if !diag.subgraphs.is_empty() {
            properties.insert("subgraphs".to_string(), serde_json::json!(diag.subgraphs));
        }
        if let Some(path) = &diag.path {
            properties.insert("path".to_string(), serde_json::json!(path));
        }

        results.push(SarifResult {
            rule_id: diag.code.to_string(),
            rule_index,
            level: compose_severity_to_sarif_level(diag.severity),
            message: SarifMessage {
                text: diag.message.clone(),
            },
            locations: vec![SarifLocation {
                physical_location: SarifPhysicalLocation {
                    artifact_location: SarifArtifactLocation { uri },
                    region: SarifRegion {
                        start_line,
                        start_column,
                    },
                },
                logical_locations,
            }],
            partial_fingerprints,
            properties,
        });
    }

    SarifLog {
        schema: SARIF_SCHEMA_URI,
        version: SARIF_VERSION,
        runs: vec![SarifRun {
            tool: SarifTool {
                driver: SarifDriver {
                    name: SARIF_TOOL_NAME.to_string(),
                    version: env!("CARGO_PKG_VERSION").to_string(),
                    information_uri: SARIF_TOOL_INFORMATION_URI.to_string(),
                    rules,
                },
            },
            results,
        }],
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::audit::{audit_project, AuditOptions};
    use crate::build_schema;
    use crate::diff::diff_schemas;
    use std::collections::BTreeSet;

    #[test]
    fn audit_sarif_log_is_valid_sarif_2_1_0() {
        let schema_src = Source::new(
            "./schemas/api.graphql",
            "scalar DateTime\nscalar BigInt\ntype User { id: ID! legacy: String @deprecated(reason: \"Use modern\") friend: User }\ntype Query { user: User }\n",
        );
        let doc_src = Source::new(
            "./src/ops.graphql",
            "fragment Dead on User { id }\nquery GetU { user { legacy friend { friend { friend { id } } } } }\n",
        );
        let mut opts = AuditOptions {
            max_depth: 3,
            mapped_scalars: BTreeSet::new(),
        };
        opts.mapped_scalars.insert("DateTime".to_string());
        let report = audit_project(&[schema_src], &[doc_src], &opts).expect("audit");
        let sarif = audit_report_to_sarif(&report, "./schemas/api.graphql");
        let json_str = sarif.to_json_pretty().expect("serialize");
        let val: serde_json::Value = serde_json::from_str(&json_str).expect("parse json");

        assert_eq!(val["$schema"], SARIF_SCHEMA_URI);
        assert_eq!(val["version"], "2.1.0");
        let run = &val["runs"][0];
        assert_eq!(run["tool"]["driver"]["name"], "graphql-codegen-rs");
        let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
        assert_eq!(rules.len(), 4);
        let results = run["results"].as_array().expect("results");
        assert_eq!(results.len(), 4);
        for res in results {
            let ridx = res["ruleIndex"].as_u64().expect("ruleIndex") as usize;
            assert_eq!(rules[ridx]["id"], res["ruleId"]);
            let loc = &res["locations"][0]["physicalLocation"];
            let uri = loc["artifactLocation"]["uri"].as_str().expect("uri");
            assert!(!uri.starts_with("./"), "uri must be normalized: {uri}");
            assert!(loc["region"]["startLine"].as_u64().unwrap_or(0) >= 1);
            assert!(loc["region"]["startColumn"].as_u64().unwrap_or(0) >= 1);
        }
    }

    #[test]
    fn diff_sarif_maps_criticality_levels_and_sdl_spans() {
        let old_src = Source::new(
            "schema.old.graphql",
            "enum Role { ADMIN MEMBER }\ntype User { id: ID! name: String! oldField: String }\ntype Query { user: User }\n",
        );
        let new_src = Source::new(
            "./schema.new.graphql",
            "enum Role {\n  ADMIN\n  MEMBER\n  GUEST\n}\ntype User {\n  id: ID!\n  name: String\n  bio: String\n}\ntype Query {\n  user: User\n}\n",
        );
        let old_schema = build_schema(&[old_src]).expect("old");
        let new_schema = build_schema(std::slice::from_ref(&new_src)).expect("new");
        let diff = diff_schemas(&old_schema, &new_schema);
        let sarif = diff_report_to_sarif_with_sources(&diff, &[new_src], "./schema.new.graphql");
        let val: serde_json::Value =
            serde_json::from_str(&sarif.to_json_pretty().expect("json")).expect("parse");

        assert_eq!(val["$schema"], SARIF_SCHEMA_URI);
        assert_eq!(val["version"], "2.1.0");
        let run = &val["runs"][0];
        let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
        let results = run["results"].as_array().expect("results");
        assert!(results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_REMOVED" && r["level"] == "error"));
        assert!(results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_TYPE_CHANGED" && r["level"] == "error"));
        assert!(results
            .iter()
            .any(|r| r["ruleId"] == "ENUM_VALUE_ADDED" && r["level"] == "warning"));
        assert!(results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_ADDED" && r["level"] == "note"));

        // Verify FIELD_ADDED (`User.bio`) resolves directly to line 9 in schema.new.graphql!
        let bio_added = results
            .iter()
            .find(|r| r["ruleId"] == "FIELD_ADDED")
            .expect("FIELD_ADDED");
        assert_eq!(
            bio_added["locations"][0]["physicalLocation"]["artifactLocation"]["uri"],
            "schema.new.graphql"
        );
        assert_eq!(
            bio_added["locations"][0]["physicalLocation"]["region"]["startLine"],
            9
        );
        // Verify FIELD_REMOVED (`User.oldField`) falls back to `type User` on line 6!
        let old_removed = results
            .iter()
            .find(|r| r["ruleId"] == "FIELD_REMOVED")
            .expect("FIELD_REMOVED");
        assert_eq!(
            old_removed["locations"][0]["physicalLocation"]["region"]["startLine"],
            6
        );
        for res in results {
            let ridx = res["ruleIndex"].as_u64().expect("ruleIndex") as usize;
            assert_eq!(rules[ridx]["id"], res["ruleId"]);
        }
    }

    #[test]
    fn compose_sarif_maps_federation_v2_conflicts_with_spans() {
        let sub_a = crate::compose::SubgraphInput::new(
            "catalog",
            "./subgraphs/catalog.graphql",
            "type Product @key(fields: \"sku\") {\n  sku: String!\n  title: String!\n}\n",
        );
        let sub_b = crate::compose::SubgraphInput::new(
            "search",
            "./subgraphs/search.graphql",
            "type Product @key(fields: \"sku\") {\n  sku: String!\n  title: Int!\n}\n",
        );
        let report = crate::compose::compose_subgraphs(
            &[sub_a, sub_b],
            &crate::compose::ComposeOptions::default(),
        );
        assert!(!report.ok);
        let sarif = compose_report_to_sarif(&report);
        let val: serde_json::Value =
            serde_json::from_str(&sarif.to_json_pretty().expect("json")).expect("parse");

        assert_eq!(val["$schema"], SARIF_SCHEMA_URI);
        assert_eq!(val["version"], "2.1.0");
        let run = &val["runs"][0];
        let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
        let results = run["results"].as_array().expect("results");
        assert!(
            results.len() >= 2,
            "expected conflict & type mismatch results"
        );
        assert!(results
            .iter()
            .any(|r| r["ruleId"] == "NON_SHAREABLE_FIELD_CONFLICT" && r["level"] == "error"));
        assert!(results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_TYPE_MISMATCH" && r["level"] == "error"));
        for res in results {
            let ridx = res["ruleIndex"].as_u64().expect("ruleIndex") as usize;
            assert_eq!(rules[ridx]["id"], res["ruleId"]);
            let loc = &res["locations"][0]["physicalLocation"];
            let uri = loc["artifactLocation"]["uri"].as_str().expect("uri");
            assert!(!uri.starts_with("./"), "uri must be normalized: {uri}");
            assert!(loc["region"]["startLine"].as_u64().unwrap_or(0) >= 1);
        }
    }
}
