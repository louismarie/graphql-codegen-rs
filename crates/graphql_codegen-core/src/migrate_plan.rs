//! Phased Zero-Downtime Schema Migration Impact Planner (`graphql-codegen-rs migrate-plan`).
//!
//! Combines semantic schema [`diff_schemas`](crate::diff::diff_schemas) with full workspace
//! operation & fragment AST scanning (across `.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`,
//! and `.vue` files) to:
//!
//! 1. Map every `BREAKING` and `DANGEROUS` schema change to the **exact impacted client
//!    operations** (`operationName`, `file:line:col`, `fieldPath`, optional `viaFragment`, and
//!    `usageKind`).
//! 2. Emit an actionable four-phase zero-downtime migration plan:
//!    - **Phase 1 — `EXPAND`**: Deploy backwards-compatible additive schema changes (new types,
//!      new fields, optional arguments/input fields, client fallback handlers for new enum values
//!      and union members).
//!    - **Phase 2 — `DUAL_SUPPORT`**: Dual-read/dual-resolve on the server while migrating every
//!      impacted client operation (`operationName`, `file:line:col`, `fieldPath`).
//!    - **Phase 3 — `DEPRECATE`**: Mark legacy fields, arguments, input fields, and enum values
//!      `@deprecated(reason: "...")` and freeze new usage in CI (`graphql-codegen-rs audit --strict`).
//!    - **Phase 4 — `CONTRACT`**: Remove legacy schema elements and tighten non-null / `@oneOf`
//!      constraints once all client traffic on legacy fields drains to zero.
//!
//! All analysis is deterministic (`BTreeMap`/`BTreeSet`), recursion-bounded, and panic-free.

use crate::ast::{
    Definition, Directive, Field, FragmentDefinition, OperationDefinition, OperationKind,
    Selection, SelectionSet, Span, Type, Value,
};
use crate::diff::{diff_schemas, ChangeType, Criticality, SchemaChange, SchemaDiffReport};
use crate::schema::{FieldDef, Schema, TypeDef};
use crate::validate::{DiagnosticLocation, SourcedDocument};
use crate::{build_schema, parse_sourced_documents_with_warnings, CodegenError, Source};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Bounded traversal work budget to guard against adversarial diamond-DAG fragment graphs.
const MAX_MIGRATION_SCAN_STEPS: usize = 200_000;

/// Maximum input object / value recursion depth when inspecting argument literals & input types.
const MAX_INPUT_SCAN_DEPTH: usize = 32;

/// Zero-downtime rollout phase in the Expand -> Dual-Support -> Deprecate -> Contract workflow.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum MigrationPhase {
    Expand,
    DualSupport,
    Deprecate,
    Contract,
}

impl MigrationPhase {
    pub fn title(self) -> &'static str {
        match self {
            MigrationPhase::Expand => "Phase 1: EXPAND (Backwards-Compatible Additive Rollout)",
            MigrationPhase::DualSupport => {
                "Phase 2: DUAL-SUPPORT (Server Dual-Read/Resolve & Client Operation Migration)"
            }
            MigrationPhase::Deprecate => {
                "Phase 3: DEPRECATE (Mark Legacy Surface @deprecated & Freeze CI)"
            }
            MigrationPhase::Contract => {
                "Phase 4: CONTRACT (Remove Legacy Surface & Enforce Tightened Constraints)"
            }
        }
    }

    pub fn goal(self) -> &'static str {
        match self {
            MigrationPhase::Expand => {
                "Deploy additive schema fields, optional arguments/inputs, and client fallback handlers without breaking existing clients."
            }
            MigrationPhase::DualSupport => {
                "Serve both legacy and replacement shapes simultaneously while migrating all listed client operations."
            }
            MigrationPhase::Deprecate => {
                "Annotate legacy fields, arguments, input fields, and enum values with @deprecated and enforce zero new usage via `audit --strict`."
            }
            MigrationPhase::Contract => {
                "Once all listed operations have shipped and production traffic drains to zero, drop legacy schema elements and tighten constraints."
            }
        }
    }
}

impl fmt::Display for MigrationPhase {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            MigrationPhase::Expand => f.write_str("EXPAND"),
            MigrationPhase::DualSupport => f.write_str("DUAL_SUPPORT"),
            MigrationPhase::Deprecate => f.write_str("DEPRECATE"),
            MigrationPhase::Contract => f.write_str("CONTRACT"),
        }
    }
}

/// Exact client operation occurrence impacted by a schema change.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OperationImpact {
    pub operation_name: String,
    pub operation_kind: String,
    pub location: DiagnosticLocation,
    pub field_path: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub via_fragment: Option<String>,
    pub usage_kind: &'static str,
}

impl fmt::Display for OperationImpact {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(
            f,
            "{} \"{}\" at {} (path: {}, via: {})",
            self.operation_kind,
            self.operation_name,
            self.location,
            self.field_path,
            self.via_fragment.as_deref().unwrap_or("direct")
        )
    }
}

/// Mapping from a single [`SchemaChange`] to all impacted client operations in the workspace.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ChangeImpact {
    pub change: SchemaChange,
    pub affected_operations: Vec<OperationImpact>,
    pub affected_operation_count: usize,
    pub affected_file_count: usize,
    pub recommended_action: String,
}

/// One concrete actionable step inside a [`PhaseGroup`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MigrationStep {
    pub phase: MigrationPhase,
    pub change_type: ChangeType,
    pub criticality: Criticality,
    pub schema_path: String,
    pub action: String,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub affected_operations: Vec<OperationImpact>,
}

/// Ordered group of steps belonging to one zero-downtime phase.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PhaseGroup {
    pub phase: MigrationPhase,
    pub title: &'static str,
    pub goal: &'static str,
    pub steps: Vec<MigrationStep>,
}

/// Aggregate summary metrics for a schema migration plan.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MigrationPlanSummary {
    pub total_changes: usize,
    pub breaking_changes: usize,
    pub dangerous_changes: usize,
    pub safe_changes: usize,
    pub breaking_changes_with_client_impact: usize,
    pub dangerous_changes_with_client_impact: usize,
    pub affected_operations: usize,
    pub affected_files: usize,
    pub zero_downtime_safe_direct_deploy: bool,
}

/// Complete phased zero-downtime migration plan report.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct MigrationPlanReport {
    pub summary: MigrationPlanSummary,
    pub diff: SchemaDiffReport,
    pub impacts: Vec<ChangeImpact>,
    pub phases: Vec<PhaseGroup>,
}

impl MigrationPlanReport {
    /// Converts impacted breaking/dangerous client usages into an OASIS SARIF 2.1.0 log ready
    /// for inline GitHub PR / GitLab Security annotations on exact client operation lines.
    pub fn to_sarif(&self, default_schema_uri: &str) -> crate::sarif::SarifLog {
        crate::sarif::migration_plan_to_sarif(self, default_schema_uri)
    }

    /// Formats a crisp human-readable terminal & CI plan.
    pub fn format_human(&self) -> String {
        let mut out = String::new();
        if self.diff.is_empty() {
            out.push_str("No schema changes detected — no migration required.\n");
            return out;
        }

        out.push_str("GraphQL Zero-Downtime Schema Migration Plan\n");
        out.push_str("===========================================\n");
        out.push_str(&format!(
            "Changes: {} total ({} breaking, {} dangerous, {} safe)\n",
            self.summary.total_changes,
            self.summary.breaking_changes,
            self.summary.dangerous_changes,
            self.summary.safe_changes
        ));
        out.push_str(&format!(
            "Client impact: {} operation(s) across {} file(s) ({} breaking, {} dangerous with active workspace callers)\n",
            self.summary.affected_operations,
            self.summary.affected_files,
            self.summary.breaking_changes_with_client_impact,
            self.summary.dangerous_changes_with_client_impact
        ));
        out.push_str(&format!(
            "Direct single-step deploy safe: {}\n\n",
            if self.summary.zero_downtime_safe_direct_deploy {
                "YES"
            } else {
                "NO (phased Expand -> Dual-Support -> Deprecate -> Contract rollout required)"
            }
        ));

        let non_safe_impacts: Vec<&ChangeImpact> = self
            .impacts
            .iter()
            .filter(|i| i.change.criticality != Criticality::Safe)
            .collect();
        if !non_safe_impacts.is_empty() {
            out.push_str("Impacted Schema Changes:\n");
            for item in non_safe_impacts {
                let tag = match item.change.criticality {
                    Criticality::Breaking => "[BREAKING] ",
                    Criticality::Dangerous => "[DANGEROUS]",
                    Criticality::Safe => "[SAFE]     ",
                };
                out.push_str(&format!(
                    "  {tag} {} ({}): {}\n",
                    item.change.path, item.change.change_type, item.change.message
                ));
                if item.affected_operations.is_empty() {
                    out.push_str(
                        "    -> 0 workspace operations impacted (verify external clients/APQ logs)\n",
                    );
                } else {
                    for op in &item.affected_operations {
                        let frag = op
                            .via_fragment
                            .as_deref()
                            .map(|fr| format!(" [via fragment {fr}]"))
                            .unwrap_or_default();
                        out.push_str(&format!(
                            "    -> {} {} at {} — path: {} ({}){frag}\n",
                            op.operation_kind,
                            op.operation_name,
                            op.location,
                            op.field_path,
                            op.usage_kind
                        ));
                    }
                }
            }
            out.push('\n');
        }

        for group in &self.phases {
            out.push_str(&format!("{}\n", group.title));
            out.push_str(&format!("  Goal: {}\n", group.goal));
            if group.steps.is_empty() {
                out.push_str("  (no steps in this phase)\n\n");
                continue;
            }
            for (idx, step) in group.steps.iter().enumerate() {
                out.push_str(&format!(
                    "  {}. [{}] {} — {}\n",
                    idx + 1,
                    step.criticality,
                    step.schema_path,
                    step.action
                ));
                for op in &step.affected_operations {
                    out.push_str(&format!(
                        "       * {} `{}` ({}) — `{}`\n",
                        op.operation_kind, op.operation_name, op.location, op.field_path
                    ));
                }
            }
            out.push('\n');
        }

        out
    }

    /// Formats a GitHub/GitLab PR-ready Markdown migration plan with checkboxes per impacted operation.
    pub fn format_markdown(&self) -> String {
        let mut out = String::new();
        out.push_str("# GraphQL Zero-Downtime Schema Migration Plan\n\n");
        if self.diff.is_empty() {
            out.push_str("No schema changes detected — no migration required.\n");
            return out;
        }

        out.push_str("| Metric | Value |\n|---|---|\n");
        out.push_str(&format!(
            "| Total Schema Changes | {} ({} breaking, {} dangerous, {} safe) |\n",
            self.summary.total_changes,
            self.summary.breaking_changes,
            self.summary.dangerous_changes,
            self.summary.safe_changes
        ));
        out.push_str(&format!(
            "| Impacted Client Operations | {} across {} file(s) |\n",
            self.summary.affected_operations, self.summary.affected_files
        ));
        out.push_str(&format!(
            "| Direct Single-Step Deploy Safe | {} |\n\n",
            if self.summary.zero_downtime_safe_direct_deploy {
                "Yes"
            } else {
                "No — phased rollout required"
            }
        ));

        for group in &self.phases {
            out.push_str(&format!("## {}\n\n", group.title));
            out.push_str(&format!("> {}\n\n", group.goal));
            if group.steps.is_empty() {
                out.push_str("_No steps required in this phase._\n\n");
                continue;
            }
            for step in &group.steps {
                out.push_str(&format!(
                    "- [ ] **`[{}]` `{}`** ({}): {}\n",
                    step.criticality, step.schema_path, step.change_type, step.action
                ));
                for op in &step.affected_operations {
                    let frag = op
                        .via_fragment
                        .as_deref()
                        .map(|fr| format!(" via fragment `{fr}`"))
                        .unwrap_or_default();
                    out.push_str(&format!(
                        "  - [ ] {} `{}` at `{}` — `{}` (`{}`){frag}\n",
                        op.operation_kind,
                        op.operation_name,
                        op.location,
                        op.field_path,
                        op.usage_kind
                    ));
                }
            }
            out.push('\n');
        }

        out
    }
}

/// Builds old/new schemas from SDL or Introspection JSON sources, parses/extracts all workspace
/// documents, and builds a deterministic phased migration plan.
pub fn plan_project_migration(
    old_schema_sources: &[Source],
    new_schema_sources: &[Source],
    doc_sources: &[Source],
) -> Result<MigrationPlanReport, CodegenError> {
    let old_schema = build_schema(old_schema_sources)?;
    let new_schema = build_schema(new_schema_sources)?;
    let (parsed_docs, _warnings) = parse_sourced_documents_with_warnings(doc_sources)?;
    let sourced: Vec<SourcedDocument<'_>> = parsed_docs
        .iter()
        .map(|(file, doc)| SourcedDocument {
            source_name: file.as_str(),
            document: doc,
        })
        .collect();
    Ok(plan_schema_migration(&old_schema, &new_schema, &sourced))
}

/// Computes the schema diff, scans all client operations & fragments against `old_schema`, maps
/// every change to its exact impacted client operations, and builds the four-phase
/// Expand -> Dual-Support -> Deprecate -> Contract migration plan.
pub fn plan_schema_migration(
    old_schema: &Schema,
    new_schema: &Schema,
    documents: &[SourcedDocument<'_>],
) -> MigrationPlanReport {
    let diff = diff_schemas(old_schema, new_schema);
    let usage_index = WorkspaceUsageIndex::scan(old_schema, documents);

    // Pre-index newly added fields/arguments/input fields to suggest replacement candidates
    // when a field is renamed (e.g. `User.fullName` removed + `User.displayName` added).
    let mut added_fields_by_type: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut added_args_by_field: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut added_input_fields_by_type: BTreeMap<String, Vec<String>> = BTreeMap::new();

    for c in &diff.changes {
        match c.change_type {
            ChangeType::FieldAdded => {
                if let Some((ty, field)) = c.path.split_once('.') {
                    added_fields_by_type
                        .entry(ty.to_string())
                        .or_default()
                        .push(field.to_string());
                }
            }
            ChangeType::FieldArgumentAdded if c.criticality == Criticality::Safe => {
                if let Some((tf, arg)) = c.path.rsplit_once('.') {
                    added_args_by_field
                        .entry(tf.to_string())
                        .or_default()
                        .push(arg.to_string());
                }
            }
            ChangeType::InputFieldAdded if c.criticality == Criticality::Safe => {
                if let Some((ty, field)) = c.path.split_once('.') {
                    added_input_fields_by_type
                        .entry(ty.to_string())
                        .or_default()
                        .push(field.to_string());
                }
            }
            _ => {}
        }
    }

    let mut impacts: Vec<ChangeImpact> = Vec::with_capacity(diff.changes.len());
    let mut phase_steps: BTreeMap<MigrationPhase, Vec<MigrationStep>> = BTreeMap::new();
    phase_steps.insert(MigrationPhase::Expand, Vec::new());
    phase_steps.insert(MigrationPhase::DualSupport, Vec::new());
    phase_steps.insert(MigrationPhase::Deprecate, Vec::new());
    phase_steps.insert(MigrationPhase::Contract, Vec::new());

    let mut all_affected_ops: BTreeSet<(String, String)> = BTreeSet::new();
    let mut all_affected_files: BTreeSet<String> = BTreeSet::new();
    let mut breaking_with_impact = 0usize;
    let mut dangerous_with_impact = 0usize;

    for change in &diff.changes {
        let affected = find_affected_operations(change, old_schema, &usage_index);
        let op_keys: BTreeSet<(String, String)> = affected
            .iter()
            .map(|i| (i.operation_kind.clone(), i.operation_name.clone()))
            .collect();
        let file_keys: BTreeSet<String> =
            affected.iter().map(|i| i.location.file.clone()).collect();

        if change.criticality != Criticality::Safe {
            all_affected_ops.extend(op_keys.iter().cloned());
            all_affected_files.extend(file_keys.iter().cloned());
        }
        if change.criticality == Criticality::Breaking && !affected.is_empty() {
            breaking_with_impact += 1;
        }
        if change.criticality == Criticality::Dangerous && !affected.is_empty() {
            dangerous_with_impact += 1;
        }

        let replacement_hint = replacement_hint_for(
            change,
            &added_fields_by_type,
            &added_args_by_field,
            &added_input_fields_by_type,
        );
        let recommended_action = build_change_phases(
            change,
            &affected,
            replacement_hint.as_deref(),
            &mut phase_steps,
        );

        impacts.push(ChangeImpact {
            change: change.clone(),
            affected_operation_count: op_keys.len(),
            affected_file_count: file_keys.len(),
            affected_operations: affected,
            recommended_action,
        });
    }

    let phases = [
        MigrationPhase::Expand,
        MigrationPhase::DualSupport,
        MigrationPhase::Deprecate,
        MigrationPhase::Contract,
    ]
    .into_iter()
    .map(|phase| PhaseGroup {
        phase,
        title: phase.title(),
        goal: phase.goal(),
        steps: phase_steps.remove(&phase).unwrap_or_default(),
    })
    .collect();

    let summary = MigrationPlanSummary {
        total_changes: diff.changes.len(),
        breaking_changes: diff.breaking_count,
        dangerous_changes: diff.dangerous_count,
        safe_changes: diff.safe_count,
        breaking_changes_with_client_impact: breaking_with_impact,
        dangerous_changes_with_client_impact: dangerous_with_impact,
        affected_operations: all_affected_ops.len(),
        affected_files: all_affected_files.len(),
        zero_downtime_safe_direct_deploy: diff.breaking_count == 0 && diff.dangerous_count == 0,
    };

    MigrationPlanReport {
        summary,
        diff,
        impacts,
        phases,
    }
}

fn replacement_hint_for(
    change: &SchemaChange,
    added_fields_by_type: &BTreeMap<String, Vec<String>>,
    added_args_by_field: &BTreeMap<String, Vec<String>>,
    added_input_fields_by_type: &BTreeMap<String, Vec<String>>,
) -> Option<String> {
    match change.change_type {
        ChangeType::FieldRemoved => {
            let (ty, _) = change.path.split_once('.')?;
            let candidates = added_fields_by_type.get(ty)?;
            if candidates.is_empty() {
                None
            } else {
                Some(format!(
                    "candidate replacement field(s) on `{ty}`: {}",
                    candidates.join(", ")
                ))
            }
        }
        ChangeType::FieldArgumentRemoved => {
            let (tf, _) = change.path.rsplit_once('.')?;
            let candidates = added_args_by_field.get(tf)?;
            if candidates.is_empty() {
                None
            } else {
                Some(format!(
                    "candidate replacement argument(s) on `{tf}`: {}",
                    candidates.join(", ")
                ))
            }
        }
        ChangeType::InputFieldRemoved => {
            let (ty, _) = change.path.split_once('.')?;
            let candidates = added_input_fields_by_type.get(ty)?;
            if candidates.is_empty() {
                None
            } else {
                Some(format!(
                    "candidate replacement input field(s) on `{ty}`: {}",
                    candidates.join(", ")
                ))
            }
        }
        _ => None,
    }
}

fn push_step(
    phase_steps: &mut BTreeMap<MigrationPhase, Vec<MigrationStep>>,
    phase: MigrationPhase,
    change: &SchemaChange,
    action: String,
    affected: Vec<OperationImpact>,
) {
    phase_steps.entry(phase).or_default().push(MigrationStep {
        phase,
        change_type: change.change_type,
        criticality: change.criticality,
        schema_path: change.path.clone(),
        action,
        affected_operations: affected,
    });
}

fn build_change_phases(
    change: &SchemaChange,
    affected: &[OperationImpact],
    replacement_hint: Option<&str>,
    phase_steps: &mut BTreeMap<MigrationPhase, Vec<MigrationStep>>,
) -> String {
    let hint_suffix = replacement_hint
        .map(|h| format!(" ({h})"))
        .unwrap_or_default();
    let count_note = if affected.is_empty() {
        "0 workspace operations impacted — verify external/mobile clients & APQ logs".to_string()
    } else {
        format!("{} client usage site(s) must migrate", affected.len())
    };

    match change.criticality {
        Criticality::Safe => {
            // Purely additive / documentation / deprecation-marking changes ship safely in EXPAND
            // (except explicit `@deprecated` additions which naturally belong in DEPRECATE).
            let phase = match change.change_type {
                ChangeType::FieldDeprecationAdded
                | ChangeType::FieldArgumentDeprecationAdded
                | ChangeType::EnumValueDeprecationAdded
                | ChangeType::InputFieldDeprecationAdded => MigrationPhase::Deprecate,
                _ => MigrationPhase::Expand,
            };
            let action = format!("Apply backwards-compatible change: {}.", change.message);
            push_step(
                phase_steps,
                phase,
                change,
                action.clone(),
                if phase == MigrationPhase::Deprecate {
                    affected.to_vec()
                } else {
                    Vec::new()
                },
            );
            action
        }
        Criticality::Dangerous => match change.change_type {
            ChangeType::EnumValueAdded => {
                let expand_act = format!(
                    "Ship client fallback/default branch handling for `{}` before the server starts returning the new enum value ({}).",
                    change.path, change.message
                );
                let dual_act = format!(
                    "Verify exhaustive enum handling in affected operations ({count_note}), then deploy `{}` to the schema.",
                    change.path
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Expand,
                    change,
                    expand_act.clone(),
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act,
                    affected.to_vec(),
                );
                expand_act
            }
            ChangeType::UnionMemberAdded => {
                let expand_act = format!(
                    "Add default `__typename` fallback handling on union `{}` across clients before emitting the new member ({}).",
                    change.path, change.message
                );
                let dual_act = format!(
                    "Audit union consumers for `{}` ({count_note}), then enable returning the new member on the server.",
                    change.path
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Expand,
                    change,
                    expand_act.clone(),
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act,
                    affected.to_vec(),
                );
                expand_act
            }
            ChangeType::FieldArgumentDefaultChanged | ChangeType::InputFieldDefaultChanged => {
                let dual_act = format!(
                    "Pass `{}` explicitly in affected client operations so default-value shift does not alter runtime behavior ({}; {count_note}).",
                    change.path, change.message
                );
                let contract_act = format!(
                    "After clients pass `{}` explicitly, switch the schema default value.",
                    change.path
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act.clone(),
                    affected.to_vec(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Contract,
                    change,
                    contract_act,
                    Vec::new(),
                );
                dual_act
            }
            ChangeType::ObjectTypeInterfaceAdded | ChangeType::InterfaceTypeInterfaceAdded => {
                let dual_act = format!(
                    "Verify fragment matcher / `possibleTypes` regeneration before deploying: {} ({count_note}).",
                    change.message
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Expand,
                    change,
                    dual_act.clone(),
                    affected.to_vec(),
                );
                dual_act
            }
            _ => {
                let dual_act = format!(
                    "Audit client consumers before rollout: {} ({count_note}).",
                    change.message
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act.clone(),
                    affected.to_vec(),
                );
                dual_act
            }
        },
        Criticality::Breaking => match change.change_type {
            ChangeType::FieldRemoved
            | ChangeType::FieldArgumentRemoved
            | ChangeType::InputFieldRemoved
            | ChangeType::EnumValueRemoved
            | ChangeType::TypeRemoved
            | ChangeType::UnionMemberRemoved
            | ChangeType::ObjectTypeInterfaceRemoved
            | ChangeType::InterfaceTypeInterfaceRemoved
            | ChangeType::DirectiveRemoved
            | ChangeType::DirectiveArgumentRemoved
            | ChangeType::DirectiveLocationRemoved => {
                let expand_act = format!(
                    "Ensure replacement schema surface is deployed and server resolvers dual-populate before removing `{}`{hint_suffix}.",
                    change.path
                );
                let dual_act = format!(
                    "Migrate all client operations off `{}`{hint_suffix} ({count_note}).",
                    change.path
                );
                let deprecate_act = format!(
                    "Annotate `{}` with `@deprecated(reason: \"Migrate before removal\")` and block new usages via `graphql-codegen-rs audit --strict`.",
                    change.path
                );
                let contract_act = format!(
                    "Once production traffic on `{}` reaches zero, apply breaking removal: {}.",
                    change.path, change.message
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Expand,
                    change,
                    expand_act,
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act.clone(),
                    affected.to_vec(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Deprecate,
                    change,
                    deprecate_act,
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Contract,
                    change,
                    contract_act,
                    Vec::new(),
                );
                dual_act
            }
            ChangeType::FieldArgumentAdded
            | ChangeType::InputFieldAdded
            | ChangeType::DirectiveArgumentAdded => {
                let expand_act = format!(
                    "Add `{}` as OPTIONAL (nullable or with server default) first instead of required ({}).",
                    change.path, change.message
                );
                let dual_act = format!(
                    "Update all client operations to supply `{}` while the server accepts both omitted and provided values ({count_note}).",
                    change.path
                );
                let deprecate_act = format!(
                    "Log/alert on requests omitting `{}` and enforce supplying it in CI before tightening nullability.",
                    change.path
                );
                let contract_act = format!(
                    "Tighten `{}` to NonNull (required) once 100% of live requests supply it.",
                    change.path
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Expand,
                    change,
                    expand_act.clone(),
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act,
                    affected.to_vec(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Deprecate,
                    change,
                    deprecate_act,
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Contract,
                    change,
                    contract_act,
                    Vec::new(),
                );
                expand_act
            }
            ChangeType::FieldTypeChanged
            | ChangeType::FieldArgumentTypeChanged
            | ChangeType::InputFieldTypeChanged
            | ChangeType::DirectiveArgumentTypeChanged
            | ChangeType::TypeKindChanged
            | ChangeType::InputObjectOneOfAdded
            | ChangeType::InputObjectOneOfRemoved => {
                let expand_act = format!(
                    "Introduce a parallel replacement field/type for `{}` rather than mutating its type in place ({}).",
                    change.path, change.message
                );
                let dual_act = format!(
                    "Dual-read/dual-write old and new representations on the server and migrate affected client operations ({count_note})."
                );
                let deprecate_act = format!(
                    "Mark the legacy representation of `{}` as `@deprecated` and enforce zero new usages in CI.",
                    change.path
                );
                let contract_act = format!(
                    "Remove the legacy shape or finalize the breaking type change on `{}` once all clients have migrated.",
                    change.path
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Expand,
                    change,
                    expand_act.clone(),
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act,
                    affected.to_vec(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Deprecate,
                    change,
                    deprecate_act,
                    Vec::new(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Contract,
                    change,
                    contract_act,
                    Vec::new(),
                );
                expand_act
            }
            _ => {
                let dual_act = format!(
                    "Coordinate server dual-support and migrate affected client operations for `{}` ({}; {count_note}).",
                    change.path, change.message
                );
                let contract_act = format!("Finalize breaking change: {}.", change.message);
                push_step(
                    phase_steps,
                    MigrationPhase::DualSupport,
                    change,
                    dual_act.clone(),
                    affected.to_vec(),
                );
                push_step(
                    phase_steps,
                    MigrationPhase::Contract,
                    change,
                    contract_act,
                    Vec::new(),
                );
                dual_act
            }
        },
    }
}

#[derive(Debug, Clone)]
struct FieldSelectionUsage {
    impact: OperationImpact,
    provided_args: BTreeSet<String>,
}

#[derive(Debug, Clone)]
struct InputObjectLiteralUsage {
    impact: OperationImpact,
    provided_fields: BTreeSet<String>,
}

#[derive(Default)]
struct WorkspaceUsageIndex {
    root_ops: BTreeMap<OperationKind, BTreeSet<OperationImpact>>,
    /// `"TypeName.fieldName"` -> every selection site (+ provided argument names).
    field_selections: BTreeMap<String, Vec<FieldSelectionUsage>>,
    /// `"TypeName.fieldName.argName"` -> every explicit argument usage site.
    field_arg_usages: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `"TypeName"` -> every reference site (variables, type conditions, return types).
    type_references: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `"TypeName"` -> operations returning `TypeName` in selection outputs (e.g. output enums/unions).
    output_type_consumers: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `"InputOrEnumType"` -> operations declaring variables that directly or transitively contain this type.
    input_variable_consumers: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `"InputType.fieldName"` -> explicit literal usages of that input field.
    input_field_literal_usages: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `"InputType"` -> every inline input object literal (+ provided field names).
    input_object_literals: BTreeMap<String, Vec<InputObjectLiteralUsage>>,
    /// `"EnumType.VALUE"` -> explicit literal usages of that enum value.
    enum_value_usages: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `("UnionType", "MemberType")` -> inline/named fragments narrowing `UnionType` to `MemberType`.
    union_member_fragments: BTreeMap<(String, String), BTreeSet<OperationImpact>>,
    /// `("ConcreteOrSubInterface", "Interface")` -> fragments relying on `ConcreteOrSubInterface implements Interface`.
    interface_impl_usages: BTreeMap<(String, String), BTreeSet<OperationImpact>>,
    /// `"@directiveName"` -> directive application sites.
    directive_usages: BTreeMap<String, BTreeSet<OperationImpact>>,
    /// `"@directiveName.argName"` -> directive argument usage sites.
    directive_arg_usages: BTreeMap<String, BTreeSet<OperationImpact>>,
}

struct FragmentInfo<'a> {
    file: &'a str,
    def: &'a FragmentDefinition,
}

impl WorkspaceUsageIndex {
    fn scan(schema: &Schema, documents: &[SourcedDocument<'_>]) -> Self {
        let mut index = WorkspaceUsageIndex::default();

        // 1. Index all fragment definitions deterministically.
        let mut fragments: BTreeMap<&str, FragmentInfo<'_>> = BTreeMap::new();
        for sdoc in documents {
            for def in &sdoc.document.definitions {
                if let Definition::Fragment(frag) = def {
                    fragments.entry(frag.name.as_str()).or_insert(FragmentInfo {
                        file: sdoc.source_name,
                        def: frag,
                    });
                }
            }
        }

        // 2. Scan every operation (transitively following fragment spreads so every impacted
        //    operation is linked to exact `file:line:col` inside either the operation or the
        //    spread fragment!).
        let mut reached_fragments: BTreeSet<&str> = BTreeSet::new();
        for sdoc in documents {
            for def in &sdoc.document.definitions {
                if let Definition::Operation(op) = def {
                    index.scan_operation(
                        schema,
                        sdoc.source_name,
                        op,
                        &fragments,
                        &mut reached_fragments,
                    );
                }
            }
        }

        // 3. Also scan any unreferenced library fragments so shared fragment files never silently
        //    escape migration impact detection.
        for (frag_name, info) in &fragments {
            if !reached_fragments.contains(frag_name) {
                let mut active: BTreeSet<&str> = BTreeSet::new();
                active.insert(frag_name);
                let mut steps = MAX_MIGRATION_SCAN_STEPS;
                let mut path = vec![format!("fragment {frag_name}")];
                let mut dummy_reached = BTreeSet::new();
                let op_ctx = OpScanContext {
                    op_name: &format!("fragment {frag_name}"),
                    op_kind: "fragment",
                    via_fragment: Some(frag_name),
                };
                index.record_type_ref(
                    &info.def.type_condition,
                    &op_ctx,
                    info.file,
                    best_span(info.def.type_condition_span, info.def.span),
                    &path.join("."),
                    "fragment_type_condition",
                );
                index.scan_directives(
                    schema,
                    &op_ctx,
                    info.file,
                    info.def.span,
                    &path.join("."),
                    &info.def.directives,
                );
                index.scan_selection_set(
                    schema,
                    &op_ctx,
                    info.file,
                    &info.def.type_condition,
                    &info.def.selection_set,
                    &fragments,
                    &mut path,
                    &mut active,
                    &mut dummy_reached,
                    &mut steps,
                );
            }
        }

        index
    }

    fn scan_operation<'a>(
        &mut self,
        schema: &Schema,
        file: &'a str,
        op: &'a OperationDefinition,
        fragments: &BTreeMap<&'a str, FragmentInfo<'a>>,
        reached_fragments: &mut BTreeSet<&'a str>,
    ) {
        let op_name = op.name.as_deref().unwrap_or("<anonymous>");
        let op_kind = op.kind.as_str();
        let op_ctx = OpScanContext {
            op_name,
            op_kind,
            via_fragment: None,
        };

        self.root_ops
            .entry(op.kind)
            .or_default()
            .insert(OperationImpact {
                operation_name: op_name.to_string(),
                operation_kind: op_kind.to_string(),
                location: make_location(file, op.span),
                field_path: op_name.to_string(),
                via_fragment: None,
                usage_kind: "root_operation",
            });

        self.scan_directives(schema, &op_ctx, file, op.span, op_name, &op.directives);

        // Scan variable definitions (type references, transitive input types, default values, directives).
        for var in &op.variable_definitions {
            let var_path = format!("{op_name}.${}", var.name);
            let var_span = best_span(var.type_span, var.span);
            let var_type_name = var.ty.named();
            self.record_type_ref(
                var_type_name,
                &op_ctx,
                file,
                var_span,
                &var_path,
                "variable_type",
            );
            self.record_transitive_input_variable_types(
                schema,
                var_type_name,
                &op_ctx,
                file,
                var_span,
                &var_path,
            );
            if let Some(default_val) = &var.default_value {
                self.scan_input_value(
                    schema,
                    &op_ctx,
                    file,
                    var.span,
                    &var_path,
                    &var.ty,
                    default_val,
                    0,
                );
            }
            self.scan_directives(schema, &op_ctx, file, var.span, &var_path, &var.directives);
        }

        if let Some(root_type) = schema.root_type(op.kind) {
            let mut path = vec![op_name.to_string()];
            let mut active: BTreeSet<&'a str> = BTreeSet::new();
            let mut steps = MAX_MIGRATION_SCAN_STEPS;
            self.scan_selection_set(
                schema,
                &op_ctx,
                file,
                root_type,
                &op.selection_set,
                fragments,
                &mut path,
                &mut active,
                reached_fragments,
                &mut steps,
            );
        }
    }

    fn record_transitive_input_variable_types(
        &mut self,
        schema: &Schema,
        root_type_name: &str,
        op_ctx: &OpScanContext<'_>,
        file: &str,
        span: Span,
        field_path: &str,
    ) {
        let mut visited: BTreeSet<&str> = BTreeSet::new();
        let mut stack: Vec<&str> = vec![root_type_name];
        while let Some(tname) = stack.pop() {
            if !visited.insert(tname) {
                continue;
            }
            let impact = OperationImpact {
                operation_name: op_ctx.op_name.to_string(),
                operation_kind: op_ctx.op_kind.to_string(),
                location: make_location(file, span),
                field_path: field_path.to_string(),
                via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                usage_kind: "input_variable_type",
            };
            self.input_variable_consumers
                .entry(tname.to_string())
                .or_default()
                .insert(impact.clone());
            self.type_references
                .entry(tname.to_string())
                .or_default()
                .insert(impact);

            if let Some(named) = schema.get(tname) {
                if let TypeDef::InputObject(io) = &named.def {
                    for f in &io.fields {
                        stack.push(f.ty.named());
                    }
                }
            }
        }
    }

    #[allow(clippy::too_many_arguments)]
    fn scan_selection_set<'a>(
        &mut self,
        schema: &Schema,
        op_ctx: &OpScanContext<'_>,
        file: &'a str,
        parent_type: &str,
        set: &'a SelectionSet,
        fragments: &BTreeMap<&'a str, FragmentInfo<'a>>,
        path: &mut Vec<String>,
        active_frags: &mut BTreeSet<&'a str>,
        reached_fragments: &mut BTreeSet<&'a str>,
        steps: &mut usize,
    ) {
        if *steps == 0 {
            return;
        }
        *steps -= 1;

        for sel in &set.selections {
            match sel {
                Selection::Field(field) => {
                    self.scan_field(
                        schema,
                        op_ctx,
                        file,
                        parent_type,
                        field,
                        fragments,
                        path,
                        active_frags,
                        reached_fragments,
                        steps,
                    );
                }
                Selection::InlineFragment(inline) => {
                    let loc_path = path.join(".");
                    self.scan_directives(
                        schema,
                        op_ctx,
                        file,
                        inline.span,
                        &loc_path,
                        &inline.directives,
                    );
                    let target_type = inline.type_condition.as_deref().unwrap_or(parent_type);
                    if let Some(cond) = inline.type_condition.as_deref() {
                        let cond_span = best_span(inline.type_condition_span, inline.span);
                        self.record_type_condition_usage(
                            schema,
                            op_ctx,
                            file,
                            cond_span,
                            &loc_path,
                            parent_type,
                            cond,
                        );
                    }
                    self.scan_selection_set(
                        schema,
                        op_ctx,
                        file,
                        target_type,
                        &inline.selection_set,
                        fragments,
                        path,
                        active_frags,
                        reached_fragments,
                        steps,
                    );
                }
                Selection::FragmentSpread(spread) => {
                    let loc_path = path.join(".");
                    self.scan_directives(
                        schema,
                        op_ctx,
                        file,
                        spread.span,
                        &loc_path,
                        &spread.directives,
                    );
                    if let Some(info) = fragments.get(spread.name.as_str()) {
                        reached_fragments.insert(spread.name.as_str());
                        self.record_type_condition_usage(
                            schema,
                            op_ctx,
                            file,
                            spread.span,
                            &loc_path,
                            parent_type,
                            &info.def.type_condition,
                        );
                        if active_frags.insert(spread.name.as_str()) {
                            let nested_ctx = OpScanContext {
                                op_name: op_ctx.op_name,
                                op_kind: op_ctx.op_kind,
                                via_fragment: Some(spread.name.as_str()),
                            };
                            self.scan_directives(
                                schema,
                                &nested_ctx,
                                info.file,
                                info.def.span,
                                &loc_path,
                                &info.def.directives,
                            );
                            self.scan_selection_set(
                                schema,
                                &nested_ctx,
                                info.file,
                                &info.def.type_condition,
                                &info.def.selection_set,
                                fragments,
                                path,
                                active_frags,
                                reached_fragments,
                                steps,
                            );
                            active_frags.remove(spread.name.as_str());
                        }
                    }
                }
            }
        }
    }

    #[allow(clippy::too_many_arguments)]
    fn scan_field<'a>(
        &mut self,
        schema: &Schema,
        op_ctx: &OpScanContext<'_>,
        file: &'a str,
        parent_type: &str,
        field: &'a Field,
        fragments: &BTreeMap<&'a str, FragmentInfo<'a>>,
        path: &mut Vec<String>,
        active_frags: &mut BTreeSet<&'a str>,
        reached_fragments: &mut BTreeSet<&'a str>,
        steps: &mut usize,
    ) {
        if *steps == 0 {
            return;
        }
        *steps -= 1;

        let seg = if let Some(alias) = &field.alias {
            format!("{alias}:{}", field.name)
        } else {
            field.name.clone()
        };
        path.push(seg);
        let current_path = path.join(".");

        self.scan_directives(
            schema,
            op_ctx,
            file,
            field.span,
            &current_path,
            &field.directives,
        );

        if field.name == "__typename" {
            path.pop();
            return;
        }

        let field_key = format!("{parent_type}.{}", field.name);
        let provided_args: BTreeSet<String> =
            field.arguments.iter().map(|a| a.name.clone()).collect();
        let selection_impact = OperationImpact {
            operation_name: op_ctx.op_name.to_string(),
            operation_kind: op_ctx.op_kind.to_string(),
            location: make_location(file, field.span),
            field_path: current_path.clone(),
            via_fragment: op_ctx.via_fragment.map(ToString::to_string),
            usage_kind: "field_selection",
        };
        self.field_selections
            .entry(field_key)
            .or_default()
            .push(FieldSelectionUsage {
                impact: selection_impact.clone(),
                provided_args,
            });

        let field_def: Option<&FieldDef> = schema.field(parent_type, &field.name);
        if let Some(fd) = field_def {
            let ret_type = fd.ty.named();
            self.record_type_ref(
                ret_type,
                op_ctx,
                file,
                field.span,
                &current_path,
                "field_return_type",
            );
            self.output_type_consumers
                .entry(ret_type.to_string())
                .or_default()
                .insert(OperationImpact {
                    usage_kind: "output_type_consumer",
                    ..selection_impact
                });

            // Scan explicit arguments passed to this field.
            for arg in &field.arguments {
                let arg_key = format!("{parent_type}.{}.{}", field.name, arg.name);
                let arg_path = format!("{current_path}({})", arg.name);
                let arg_span = best_span(arg.span, field.span);
                self.field_arg_usages
                    .entry(arg_key)
                    .or_default()
                    .insert(OperationImpact {
                        operation_name: op_ctx.op_name.to_string(),
                        operation_kind: op_ctx.op_kind.to_string(),
                        location: make_location(file, arg_span),
                        field_path: arg_path.clone(),
                        via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                        usage_kind: "argument_usage",
                    });
                if let Some(arg_def) = fd.args.iter().find(|a| a.name == arg.name) {
                    self.scan_input_value(
                        schema,
                        op_ctx,
                        file,
                        arg_span,
                        &arg_path,
                        &arg_def.ty,
                        &arg.value,
                        0,
                    );
                }
            }

            if let Some(sub) = &field.selection_set {
                self.scan_selection_set(
                    schema,
                    op_ctx,
                    file,
                    ret_type,
                    sub,
                    fragments,
                    path,
                    active_frags,
                    reached_fragments,
                    steps,
                );
            }
        }

        path.pop();
    }

    #[allow(clippy::too_many_arguments)]
    fn record_type_condition_usage(
        &mut self,
        schema: &Schema,
        op_ctx: &OpScanContext<'_>,
        file: &str,
        span: Span,
        field_path: &str,
        parent_type: &str,
        cond_type: &str,
    ) {
        self.record_type_ref(
            cond_type,
            op_ctx,
            file,
            span,
            field_path,
            "fragment_type_condition",
        );

        if schema.is_union(parent_type) && parent_type != cond_type {
            self.union_member_fragments
                .entry((parent_type.to_string(), cond_type.to_string()))
                .or_default()
                .insert(OperationImpact {
                    operation_name: op_ctx.op_name.to_string(),
                    operation_kind: op_ctx.op_kind.to_string(),
                    location: make_location(file, span),
                    field_path: format!("{field_path}...on {cond_type}"),
                    via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                    usage_kind: "union_member_fragment",
                });
        }

        // Interface implementation dependency: either `parent_type` is an interface and
        // `cond_type` implements it, or `cond_type` is an interface and `parent_type` implements it.
        if parent_type != cond_type {
            if schema.is_interface(parent_type) && schema.is_sub_type(cond_type, parent_type) {
                self.interface_impl_usages
                    .entry((cond_type.to_string(), parent_type.to_string()))
                    .or_default()
                    .insert(OperationImpact {
                        operation_name: op_ctx.op_name.to_string(),
                        operation_kind: op_ctx.op_kind.to_string(),
                        location: make_location(file, span),
                        field_path: format!("{field_path}...on {cond_type}"),
                        via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                        usage_kind: "interface_fragment",
                    });
            } else if schema.is_interface(cond_type) && schema.is_sub_type(parent_type, cond_type) {
                self.interface_impl_usages
                    .entry((parent_type.to_string(), cond_type.to_string()))
                    .or_default()
                    .insert(OperationImpact {
                        operation_name: op_ctx.op_name.to_string(),
                        operation_kind: op_ctx.op_kind.to_string(),
                        location: make_location(file, span),
                        field_path: format!("{field_path}...on {cond_type}"),
                        via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                        usage_kind: "interface_fragment",
                    });
            }
        }
    }

    fn record_type_ref(
        &mut self,
        type_name: &str,
        op_ctx: &OpScanContext<'_>,
        file: &str,
        span: Span,
        field_path: &str,
        usage_kind: &'static str,
    ) {
        self.type_references
            .entry(type_name.to_string())
            .or_default()
            .insert(OperationImpact {
                operation_name: op_ctx.op_name.to_string(),
                operation_kind: op_ctx.op_kind.to_string(),
                location: make_location(file, span),
                field_path: field_path.to_string(),
                via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                usage_kind,
            });
    }

    #[allow(clippy::too_many_arguments)]
    fn scan_input_value(
        &mut self,
        schema: &Schema,
        op_ctx: &OpScanContext<'_>,
        file: &str,
        span: Span,
        field_path: &str,
        expected_ty: &Type,
        val: &Value,
        depth: usize,
    ) {
        if depth >= MAX_INPUT_SCAN_DEPTH {
            return;
        }
        match val {
            Value::List(items) => {
                let inner = unwrap_list_type(expected_ty);
                for item in items {
                    self.scan_input_value(
                        schema,
                        op_ctx,
                        file,
                        span,
                        field_path,
                        inner,
                        item,
                        depth + 1,
                    );
                }
            }
            Value::Enum(enum_val) => {
                let type_name = expected_ty.named();
                if matches!(
                    schema.get(type_name).map(|t| &t.def),
                    Some(TypeDef::Enum(_))
                ) {
                    self.enum_value_usages
                        .entry(format!("{type_name}.{enum_val}"))
                        .or_default()
                        .insert(OperationImpact {
                            operation_name: op_ctx.op_name.to_string(),
                            operation_kind: op_ctx.op_kind.to_string(),
                            location: make_location(file, span),
                            field_path: field_path.to_string(),
                            via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                            usage_kind: "enum_value_usage",
                        });
                }
            }
            Value::Object(entries) => {
                let type_name = expected_ty.named();
                if let Some(TypeDef::InputObject(io)) = schema.get(type_name).map(|t| &t.def) {
                    let provided_fields: BTreeSet<String> =
                        entries.iter().map(|(k, _)| k.clone()).collect();
                    let obj_impact = OperationImpact {
                        operation_name: op_ctx.op_name.to_string(),
                        operation_kind: op_ctx.op_kind.to_string(),
                        location: make_location(file, span),
                        field_path: field_path.to_string(),
                        via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                        usage_kind: "input_object_literal",
                    };
                    self.input_object_literals
                        .entry(type_name.to_string())
                        .or_default()
                        .push(InputObjectLiteralUsage {
                            impact: obj_impact,
                            provided_fields,
                        });
                    for (fname, fval) in entries {
                        let sub_path = format!("{field_path}.{fname}");
                        self.input_field_literal_usages
                            .entry(format!("{type_name}.{fname}"))
                            .or_default()
                            .insert(OperationImpact {
                                operation_name: op_ctx.op_name.to_string(),
                                operation_kind: op_ctx.op_kind.to_string(),
                                location: make_location(file, span),
                                field_path: sub_path.clone(),
                                via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                                usage_kind: "input_field_usage",
                            });
                        if let Some(fdef) = io.fields.iter().find(|f| f.name == *fname) {
                            self.scan_input_value(
                                schema,
                                op_ctx,
                                file,
                                span,
                                &sub_path,
                                &fdef.ty,
                                fval,
                                depth + 1,
                            );
                        }
                    }
                }
            }
            _ => {}
        }
    }

    fn scan_directives(
        &mut self,
        schema: &Schema,
        op_ctx: &OpScanContext<'_>,
        file: &str,
        span: Span,
        field_path: &str,
        directives: &[Directive],
    ) {
        for dir in directives {
            let dir_key = format!("@{}", dir.name);
            let dir_path = format!("{field_path}@{dir_name}", dir_name = dir.name);
            self.directive_usages
                .entry(dir_key)
                .or_default()
                .insert(OperationImpact {
                    operation_name: op_ctx.op_name.to_string(),
                    operation_kind: op_ctx.op_kind.to_string(),
                    location: make_location(file, span),
                    field_path: dir_path.clone(),
                    via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                    usage_kind: "directive_usage",
                });

            let dir_def = schema.directive_defs.iter().find(|d| d.name == dir.name);
            for arg in &dir.arguments {
                let arg_span = best_span(arg.span, span);
                let arg_path = format!("{dir_path}({})", arg.name);
                self.directive_arg_usages
                    .entry(format!("@{}.{}", dir.name, arg.name))
                    .or_default()
                    .insert(OperationImpact {
                        operation_name: op_ctx.op_name.to_string(),
                        operation_kind: op_ctx.op_kind.to_string(),
                        location: make_location(file, arg_span),
                        field_path: arg_path.clone(),
                        via_fragment: op_ctx.via_fragment.map(ToString::to_string),
                        usage_kind: "directive_argument_usage",
                    });
                if let Some(arg_def) =
                    dir_def.and_then(|dd| dd.args.iter().find(|a| a.name == arg.name))
                {
                    self.scan_input_value(
                        schema,
                        op_ctx,
                        file,
                        arg_span,
                        &arg_path,
                        &arg_def.ty,
                        &arg.value,
                        0,
                    );
                }
            }
        }
    }
}

struct OpScanContext<'a> {
    op_name: &'a str,
    op_kind: &'a str,
    via_fragment: Option<&'a str>,
}

fn find_affected_operations(
    change: &SchemaChange,
    _old_schema: &Schema,
    index: &WorkspaceUsageIndex,
) -> Vec<OperationImpact> {
    let mut matched: BTreeSet<OperationImpact> = BTreeSet::new();

    match change.change_type {
        ChangeType::SchemaQueryTypeChanged | ChangeType::SchemaQueryTypeRemoved => {
            if let Some(ops) = index.root_ops.get(&OperationKind::Query) {
                matched.extend(ops.iter().cloned());
            }
        }
        ChangeType::SchemaMutationTypeChanged | ChangeType::SchemaMutationTypeRemoved => {
            if let Some(ops) = index.root_ops.get(&OperationKind::Mutation) {
                matched.extend(ops.iter().cloned());
            }
        }
        ChangeType::SchemaSubscriptionTypeChanged | ChangeType::SchemaSubscriptionTypeRemoved => {
            if let Some(ops) = index.root_ops.get(&OperationKind::Subscription) {
                matched.extend(ops.iter().cloned());
            }
        }
        ChangeType::TypeRemoved | ChangeType::TypeKindChanged => {
            if let Some(refs) = index.type_references.get(&change.path) {
                matched.extend(refs.iter().cloned());
            }
        }
        ChangeType::InputObjectOneOfAdded | ChangeType::InputObjectOneOfRemoved => {
            if let Some(vars) = index.input_variable_consumers.get(&change.path) {
                matched.extend(vars.iter().cloned());
            }
            if let Some(lits) = index.input_object_literals.get(&change.path) {
                for l in lits {
                    matched.insert(l.impact.clone());
                }
            }
        }
        ChangeType::FieldRemoved
        | ChangeType::FieldTypeChanged
        | ChangeType::FieldDeprecationAdded => {
            if let Some(sels) = index.field_selections.get(&change.path) {
                for s in sels {
                    matched.insert(s.impact.clone());
                }
            }
        }
        ChangeType::FieldArgumentRemoved
        | ChangeType::FieldArgumentTypeChanged
        | ChangeType::FieldArgumentDeprecationAdded => {
            if let Some(args) = index.field_arg_usages.get(&change.path) {
                matched.extend(args.iter().cloned());
            }
        }
        ChangeType::FieldArgumentAdded if change.criticality == Criticality::Breaking => {
            if let Some((tf, arg_name)) = change.path.rsplit_once('.') {
                if let Some(sels) = index.field_selections.get(tf) {
                    for s in sels {
                        if !s.provided_args.contains(arg_name) {
                            matched.insert(OperationImpact {
                                usage_kind: "missing_required_argument",
                                ..s.impact.clone()
                            });
                        }
                    }
                }
            }
        }
        ChangeType::FieldArgumentDefaultChanged => {
            if let Some((tf, arg_name)) = change.path.rsplit_once('.') {
                if let Some(sels) = index.field_selections.get(tf) {
                    for s in sels {
                        if !s.provided_args.contains(arg_name) {
                            matched.insert(OperationImpact {
                                usage_kind: "implicit_argument_default",
                                ..s.impact.clone()
                            });
                        }
                    }
                }
            }
        }
        ChangeType::EnumValueRemoved | ChangeType::EnumValueDeprecationAdded => {
            if let Some(lits) = index.enum_value_usages.get(&change.path) {
                matched.extend(lits.iter().cloned());
            }
            if let Some((enum_name, _)) = change.path.split_once('.') {
                if let Some(outs) = index.output_type_consumers.get(enum_name) {
                    for o in outs {
                        matched.insert(OperationImpact {
                            usage_kind: "output_enum_consumer",
                            ..o.clone()
                        });
                    }
                }
                if let Some(vars) = index.input_variable_consumers.get(enum_name) {
                    for v in vars {
                        matched.insert(OperationImpact {
                            usage_kind: "input_enum_variable",
                            ..v.clone()
                        });
                    }
                }
            }
        }
        ChangeType::EnumValueAdded => {
            if let Some((enum_name, _)) = change.path.split_once('.') {
                if let Some(outs) = index.output_type_consumers.get(enum_name) {
                    for o in outs {
                        matched.insert(OperationImpact {
                            usage_kind: "output_enum_consumer",
                            ..o.clone()
                        });
                    }
                }
            }
        }
        ChangeType::UnionMemberRemoved => {
            if let Some(member) = extract_quoted_token_after(&change.message, "Union member '") {
                if let Some(frags) = index
                    .union_member_fragments
                    .get(&(change.path.clone(), member.to_string()))
                {
                    matched.extend(frags.iter().cloned());
                }
            }
            if let Some(outs) = index.output_type_consumers.get(&change.path) {
                for o in outs {
                    matched.insert(OperationImpact {
                        usage_kind: "union_consumer",
                        ..o.clone()
                    });
                }
            }
        }
        ChangeType::UnionMemberAdded => {
            if let Some(outs) = index.output_type_consumers.get(&change.path) {
                for o in outs {
                    matched.insert(OperationImpact {
                        usage_kind: "union_consumer",
                        ..o.clone()
                    });
                }
            }
        }
        ChangeType::ObjectTypeInterfaceRemoved | ChangeType::InterfaceTypeInterfaceRemoved => {
            if let Some(iface) =
                extract_quoted_token_after(&change.message, "implements interface '")
            {
                if let Some(usages) = index
                    .interface_impl_usages
                    .get(&(change.path.clone(), iface.to_string()))
                {
                    matched.extend(usages.iter().cloned());
                }
            }
        }
        ChangeType::ObjectTypeInterfaceAdded | ChangeType::InterfaceTypeInterfaceAdded => {
            if let Some(iface) =
                extract_quoted_token_after(&change.message, "implements interface '")
            {
                if let Some(outs) = index.output_type_consumers.get(iface) {
                    for o in outs {
                        matched.insert(OperationImpact {
                            usage_kind: "interface_consumer",
                            ..o.clone()
                        });
                    }
                }
            }
        }
        ChangeType::InputFieldRemoved
        | ChangeType::InputFieldTypeChanged
        | ChangeType::InputFieldDeprecationAdded => {
            if let Some(lits) = index.input_field_literal_usages.get(&change.path) {
                matched.extend(lits.iter().cloned());
            }
            if let Some((input_ty, _)) = change.path.split_once('.') {
                if let Some(vars) = index.input_variable_consumers.get(input_ty) {
                    matched.extend(vars.iter().cloned());
                }
            }
        }
        ChangeType::InputFieldAdded if change.criticality == Criticality::Breaking => {
            if let Some((input_ty, fname)) = change.path.split_once('.') {
                if let Some(lits) = index.input_object_literals.get(input_ty) {
                    for l in lits {
                        if !l.provided_fields.contains(fname) {
                            matched.insert(OperationImpact {
                                usage_kind: "missing_required_input_field",
                                ..l.impact.clone()
                            });
                        }
                    }
                }
                if let Some(vars) = index.input_variable_consumers.get(input_ty) {
                    matched.extend(vars.iter().cloned());
                }
            }
        }
        ChangeType::InputFieldDefaultChanged => {
            if let Some((input_ty, fname)) = change.path.split_once('.') {
                if let Some(lits) = index.input_object_literals.get(input_ty) {
                    for l in lits {
                        if !l.provided_fields.contains(fname) {
                            matched.insert(OperationImpact {
                                usage_kind: "implicit_input_default",
                                ..l.impact.clone()
                            });
                        }
                    }
                }
                if let Some(vars) = index.input_variable_consumers.get(input_ty) {
                    matched.extend(vars.iter().cloned());
                }
            }
        }
        ChangeType::DirectiveRemoved
        | ChangeType::DirectiveRepeatableRemoved
        | ChangeType::DirectiveLocationRemoved => {
            if let Some(dirs) = index.directive_usages.get(&change.path) {
                matched.extend(dirs.iter().cloned());
            }
        }
        ChangeType::DirectiveArgumentRemoved | ChangeType::DirectiveArgumentTypeChanged => {
            if let Some(dargs) = index.directive_arg_usages.get(&change.path) {
                matched.extend(dargs.iter().cloned());
            }
        }
        ChangeType::DirectiveArgumentAdded if change.criticality == Criticality::Breaking => {
            if let Some((dir_key, _)) = change.path.rsplit_once('.') {
                if let Some(dirs) = index.directive_usages.get(dir_key) {
                    matched.extend(dirs.iter().cloned());
                }
            }
        }
        _ => {}
    }

    matched.into_iter().collect()
}

fn extract_quoted_token_after<'a>(msg: &'a str, marker: &str) -> Option<&'a str> {
    let rest = msg.split_once(marker)?.1;
    rest.split_once('\'').map(|(tok, _)| tok)
}

fn unwrap_list_type(ty: &Type) -> &Type {
    match ty {
        Type::NonNull(inner) => unwrap_list_type(inner),
        Type::List(inner) => inner,
        other => other,
    }
}

fn best_span(primary: Span, fallback: Span) -> Span {
    if primary.is_known() {
        primary
    } else {
        fallback
    }
}

fn normalize_display_path(raw: &str) -> String {
    let mut s = raw.replace('\\', "/");
    while let Some(rest) = s.strip_prefix("./") {
        s = rest.to_string();
    }
    s
}

fn make_location(file: &str, span: Span) -> DiagnosticLocation {
    DiagnosticLocation {
        file: normalize_display_path(file),
        line: span.line.max(1),
        column: span.column.max(1),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use proptest::prelude::*;

    const OLD_SCHEMA: &str = r#"
enum OrderStatus {
  PENDING
  SHIPPED
  LEGACY_HOLD
}

input CreateOrderInput {
  sku: String!
  quantity: Int = 1
  promoCode: String
}

interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  fullName: String!
  legacyEmail: String
}

type Order implements Node {
  id: ID!
  status: OrderStatus!
  totalCents: Int!
  buyer: User!
}

type Invoice {
  id: ID!
  amount: Int!
}

union BillingRecord = Order | Invoice

type Query {
  user(id: ID!, includeInactive: Boolean = false): User
  orders(limit: Int = 20): [Order!]!
  billingRecords: [BillingRecord!]!
}

type Mutation {
  createOrder(input: CreateOrderInput!): Order!
}
"#;

    const NEW_SCHEMA: &str = r#"
enum OrderStatus {
  PENDING
  SHIPPED
  REFUNDED
}

input CreateOrderInput {
  sku: String!
  quantity: Int = 5
  idempotencyKey: String!
}

interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  displayName: String!
  email: String
}

type Order implements Node {
  id: ID!
  status: OrderStatus!
  totalCents: String!
  buyer: User!
}

type Invoice {
  id: ID!
  amount: Int!
}

type CreditMemo {
  id: ID!
  reason: String!
}

union BillingRecord = Order | Invoice | CreditMemo

type Query {
  user(id: ID!, tenantId: ID!): User
  orders(limit: Int = 50): [Order!]!
  billingRecords: [BillingRecord!]!
}

type Mutation {
  createOrder(input: CreateOrderInput!): Order!
}
"#;

    #[test]
    fn maps_breaking_and_dangerous_changes_to_exact_operations_and_builds_four_phases() {
        let old_src = Source::new("schema.v1.graphql", OLD_SCHEMA);
        let new_src = Source::new("schema.v2.graphql", NEW_SCHEMA);
        let docs = vec![
            Source::new(
                "src/fragments/user.graphql",
                "fragment UserIdentity on User {\n  id\n  fullName\n  legacyEmail\n}\n",
            ),
            Source::new(
                "src/pages/Profile.tsx",
                r#"
import { gql } from '@apollo/client';
export const GET_PROFILE = gql`
  query GetProfile($id: ID!) {
    user(id: $id, includeInactive: true) {
      ...UserIdentity
    }
  }
`;
"#,
            ),
            Source::new(
                "src/pages/Orders.graphql",
                r#"
query ListOrders {
  orders {
    id
    status
    totalCents
    buyer {
      ...UserIdentity
    }
  }
}

query ListBilling {
  billingRecords {
    __typename
    ... on Order {
      id
    }
  }
}

mutation PlaceOrder($input: CreateOrderInput!) {
  createOrder(input: $input) {
    id
  }
}

mutation QuickOrder {
  createOrder(input: { sku: "ABC", promoCode: "SAVE10" }) {
    id
  }
}
"#,
            ),
        ];

        let plan = plan_project_migration(&[old_src], &[new_src], &docs).expect("plan");
        assert!(!plan.summary.zero_downtime_safe_direct_deploy);
        assert!(plan.summary.breaking_changes > 0);
        assert!(plan.summary.dangerous_changes > 0);
        assert!(plan.summary.affected_operations >= 4);
        assert_eq!(plan.phases.len(), 4);
        assert_eq!(plan.phases[0].phase, MigrationPhase::Expand);
        assert_eq!(plan.phases[1].phase, MigrationPhase::DualSupport);
        assert_eq!(plan.phases[2].phase, MigrationPhase::Deprecate);
        assert_eq!(plan.phases[3].phase, MigrationPhase::Contract);

        // 1. User.fullName removed -> must impact BOTH GetProfile and ListOrders via UserIdentity at line 3!
        let full_name_impact = plan
            .impacts
            .iter()
            .find(|i| {
                i.change.path == "User.fullName" && i.change.change_type == ChangeType::FieldRemoved
            })
            .expect("User.fullName impact");
        let ops: BTreeSet<&str> = full_name_impact
            .affected_operations
            .iter()
            .map(|o| o.operation_name.as_str())
            .collect();
        assert!(ops.contains("GetProfile"), "{ops:?}");
        assert!(ops.contains("ListOrders"), "{ops:?}");
        assert!(full_name_impact.affected_operations.iter().all(|o| {
            o.location.file == "src/fragments/user.graphql"
                && o.location.line == 3
                && o.via_fragment.as_deref() == Some("UserIdentity")
        }));
        assert!(
            full_name_impact.recommended_action.contains("displayName"),
            "expected replacement field hint in: {}",
            full_name_impact.recommended_action
        );

        // 2. Query.user.tenantId added (required!) -> impacts GetProfile because it omits tenantId
        let tenant_arg = plan
            .impacts
            .iter()
            .find(|i| {
                i.change.path == "Query.user.tenantId"
                    && i.change.change_type == ChangeType::FieldArgumentAdded
            })
            .expect("tenantId impact");
        assert_eq!(tenant_arg.affected_operations.len(), 1);
        assert_eq!(
            tenant_arg.affected_operations[0].operation_name,
            "GetProfile"
        );
        assert_eq!(
            tenant_arg.affected_operations[0].usage_kind,
            "missing_required_argument"
        );

        // 3. Query.orders.limit default changed (20 -> 50) -> impacts ListOrders because it omits `limit`!
        let orders_default = plan
            .impacts
            .iter()
            .find(|i| {
                i.change.path == "Query.orders.limit"
                    && i.change.change_type == ChangeType::FieldArgumentDefaultChanged
            })
            .expect("orders default impact");
        assert_eq!(orders_default.affected_operations.len(), 1);
        assert_eq!(
            orders_default.affected_operations[0].operation_name,
            "ListOrders"
        );
        assert_eq!(
            orders_default.affected_operations[0].usage_kind,
            "implicit_argument_default"
        );

        // 4. CreateOrderInput.idempotencyKey added (required!) -> impacts BOTH PlaceOrder (variable) and QuickOrder (literal missing field)!
        let idemp_impact = plan
            .impacts
            .iter()
            .find(|i| {
                i.change.path == "CreateOrderInput.idempotencyKey"
                    && i.change.change_type == ChangeType::InputFieldAdded
            })
            .expect("idempotencyKey impact");
        let idemp_ops: BTreeSet<&str> = idemp_impact
            .affected_operations
            .iter()
            .map(|o| o.operation_name.as_str())
            .collect();
        assert!(idemp_ops.contains("PlaceOrder"), "{idemp_ops:?}");
        assert!(idemp_ops.contains("QuickOrder"), "{idemp_ops:?}");

        // 5. EnumValueAdded (OrderStatus.REFUNDED) -> impacts ListOrders (output_enum_consumer)
        let enum_added = plan
            .impacts
            .iter()
            .find(|i| {
                i.change.path == "OrderStatus.REFUNDED"
                    && i.change.change_type == ChangeType::EnumValueAdded
            })
            .expect("enum added impact");
        assert!(enum_added
            .affected_operations
            .iter()
            .any(|o| o.operation_name == "ListOrders"));

        // 6. UnionMemberAdded (CreditMemo on BillingRecord) -> impacts ListBilling
        let union_added = plan
            .impacts
            .iter()
            .find(|i| {
                i.change.path == "BillingRecord"
                    && i.change.change_type == ChangeType::UnionMemberAdded
            })
            .expect("union added impact");
        assert!(union_added
            .affected_operations
            .iter()
            .any(|o| o.operation_name == "ListBilling"));

        // Verify both human and markdown renderers contain all four phases
        let human = plan.format_human();
        assert!(human.contains("Phase 1: EXPAND"));
        assert!(human.contains("Phase 2: DUAL-SUPPORT"));
        assert!(human.contains("Phase 3: DEPRECATE"));
        assert!(human.contains("Phase 4: CONTRACT"));
        let md = plan.format_markdown();
        assert!(md.contains("## Phase 1: EXPAND"));
        assert!(md.contains("## Phase 4: CONTRACT"));
    }

    #[test]
    fn purely_additive_migration_is_direct_deploy_safe_with_zero_contract_steps() {
        let old_src = Source::new(
            "v1.graphql",
            "type User { id: ID! name: String! }\ntype Query { user: User }\n",
        );
        let new_src = Source::new(
            "v2.graphql",
            "type User { id: ID! name: String! avatarUrl: String }\ntype Query { user: User }\n",
        );
        let doc = Source::new("q.graphql", "query Q { user { id name } }\n");
        let plan = plan_project_migration(&[old_src], &[new_src], &[doc]).expect("plan");
        assert!(plan.summary.zero_downtime_safe_direct_deploy);
        assert_eq!(plan.summary.affected_operations, 0);
        assert_eq!(plan.phases[0].steps.len(), 1); // EXPAND has FieldAdded
        assert!(plan.phases[1].steps.is_empty());
        assert!(plan.phases[2].steps.is_empty());
        assert!(plan.phases[3].steps.is_empty());
    }

    proptest! {
        #[test]
        fn prop_migration_plan_is_reflexive_on_identical_schemas(
            field_suffix in "[a-z]{1,8}",
            arg_suffix in "[a-z]{1,6}",
        ) {
            let sdl = format!(
                "type Item {{ id: ID! f_{field_suffix}: String }}\n\
                 type Query {{ item(a_{arg_suffix}: Int = 1): Item }}\n"
            );
            let op = format!("query Get {{ item {{ id f_{field_suffix} }} }}\n");
            let plan = plan_project_migration(
                &[Source::new("old.graphql", sdl.clone())],
                &[Source::new("new.graphql", sdl)],
                &[Source::new("op.graphql", op)],
            ).expect("plan");
            prop_assert!(plan.diff.is_empty());
            prop_assert!(plan.summary.zero_downtime_safe_direct_deploy);
            prop_assert_eq!(plan.summary.affected_operations, 0);
            prop_assert_eq!(plan.phases.len(), 4);
            prop_assert!(plan.phases.iter().all(|p| p.steps.is_empty()));
        }
    }
}
