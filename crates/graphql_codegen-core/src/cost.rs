//! Static GraphQL Query Cost / Complexity & `@listSize` Budget Analyzer (`graphql-codegen-rs cost`).
//!
//! Computes deterministic worst-case static complexity scores for every executable operation in a
//! workspace (including operations extracted from `.graphql`, `.gql`, `.ts`, `.tsx`, `.js`,
//! `.jsx`, and `.vue` files):
//!
//! - Honors schema `@cost(weight: ...)` directives on fields, object/interface/scalar/enum types,
//!   field arguments, and input object fields (accepting `Int`, `Float`, or numeric `String`
//!   weights per the IBM / Apollo / HotChocolate GraphQL Cost specification, using exact
//!   fixed-point saturating `u128` milli-cost arithmetic with zero floating-point drift).
//! - Honors `@listSize(assumedSize: ..., slicingArguments: [...], sizedFields: [...],
//!   requireOneSlicingArgument: ..., slicingArgumentDefaultValue: ...)` directives — including
//!   Relay Connection `sizedFields` delegation (`edges` / `nodes`) where pagination arguments on
//!   the connection field scale only the designated child list fields rather than `pageInfo` or
//!   `totalCount`.
//! - Resolves fragment spreads and inline fragments across abstract union and interface types by
//!   evaluating every possible concrete runtime type and selecting the **worst-case branch**
//!   (instead of naively summing mutually exclusive union/interface branches).
//! - Enforces `--max-cost`, `--max-depth`, and `--max-aliases` budgets (neutralizing alias-bombing
//!   and diamond-DAG fragment-bomb DoS queries in CI with memoized DAG traversal + cycle guards).
//! - Emits structured JSON reports and OASIS SARIF 2.1.0 logs via [`CostReport::to_sarif`].

use crate::ast::{
    Definition, Directive, Field, FragmentDefinition, OperationDefinition, Selection, SelectionSet,
    Type, Value,
};
use crate::schema::{FieldDef, InputValue, NamedType, Schema, TypeDef};
use crate::validate::{DiagnosticLocation, SourcedDocument};
use crate::{build_schema, parse_sourced_documents_with_warnings, CodegenError, Source};
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Default maximum allowed static operation cost before emitting `MaxCostExceeded`.
pub const DEFAULT_MAX_COST: u64 = 1_000;

/// Default maximum allowed selection nesting depth before emitting `MaxDepthExceeded`.
pub const DEFAULT_COST_MAX_DEPTH: usize = 10;

/// Default maximum allowed field alias count before emitting `MaxAliasesExceeded`.
pub const DEFAULT_MAX_ALIASES: usize = 30;

/// Default assumed list size when a schema list field has neither `@listSize` nor a literal
/// pagination argument.
pub const DEFAULT_COST_LIST_SIZE: u64 = 10;

/// Upper bound on any single list multiplier to prevent pathological integer blowups.
pub const MAX_COST_LIST_MULTIPLIER: u64 = 100_000;

/// Fixed-point scaling factor (`1.000` cost unit = `1_000` milli-units) for exact deterministic
/// fractional `@cost(weight: "0.5")` math without floating-point rounding drift.
const COST_SCALE: u128 = 1_000;

/// Maximum parseable single weight in milli-units (1 billion cost units).
const MAX_WEIGHT_MILLI: u128 = 1_000_000_000 * COST_SCALE;

/// Defense-in-depth AST traversal step budget per operation.
const MAX_COST_TRAVERSAL_STEPS: usize = 200_000;

/// Maximum recursion depth for scanning nested input object literals for `@cost` input fields.
const MAX_INPUT_VALUE_DEPTH: usize = 32;

/// Maximum number of hotspot field entries retained per operation report.
const MAX_HOTSPOTS_PER_OP: usize = 8;

/// Standard pagination argument names used as fallback when a schema list field does not carry
/// an explicit `@listSize` directive.
const FALLBACK_SLICING_ARGS: &[&str] = &[
    "first", "last", "limit", "take", "count", "pageSize", "perPage",
];

/// Configuration knobs for static query cost / complexity analysis.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CostOptions {
    /// Maximum allowed static operation cost (`None` disables cost enforcement; default `Some(1000)`).
    pub max_cost: Option<u64>,
    /// Maximum allowed selection depth (`None` disables depth enforcement; default `Some(10)`).
    pub max_depth: Option<usize>,
    /// Maximum allowed alias count (`None` disables alias enforcement; default `Some(30)`).
    pub max_aliases: Option<usize>,
    /// Default base cost for scalar/enum leaf fields without an explicit `@cost` (default `1`).
    pub default_scalar_cost: u64,
    /// Default base cost for object/interface/union fields without an explicit `@cost` (default `1`).
    pub default_object_cost: u64,
    /// Default assumed list size for unsized list fields without `@listSize` (default `10`).
    pub default_list_size: u64,
    /// Maximum list multiplier clamp for literal pagination arguments (default `100_000`).
    pub max_list_multiplier: u64,
    /// CLI/config per-field base cost overrides (`"TypeName.fieldName"` or `"fieldName"` -> cost).
    pub field_costs: BTreeMap<String, u64>,
}

impl Default for CostOptions {
    fn default() -> Self {
        Self {
            max_cost: Some(DEFAULT_MAX_COST),
            max_depth: Some(DEFAULT_COST_MAX_DEPTH),
            max_aliases: Some(DEFAULT_MAX_ALIASES),
            default_scalar_cost: 1,
            default_object_cost: 1,
            default_list_size: DEFAULT_COST_LIST_SIZE,
            max_list_multiplier: MAX_COST_LIST_MULTIPLIER,
            field_costs: BTreeMap::new(),
        }
    }
}

/// Configured budget thresholds echoed back in [`CostReport`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CostBudgets {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub max_cost: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub max_depth: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub max_aliases: Option<usize>,
}

/// High-cost field contributor inside an operation, helping developers pinpoint expensive subtrees.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CostHotspot {
    pub path: String,
    pub cost: u64,
    pub multiplier: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub directive_source: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub worst_branch: Option<String>,
}

/// Budget or safety violation detected for a single operation.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CostViolation {
    pub rule: &'static str,
    pub operation_name: String,
    pub message: String,
    pub actual: u64,
    pub limit: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub location: Option<DiagnosticLocation>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub hotspot_path: Option<String>,
}

impl fmt::Display for CostViolation {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        if let Some(loc) = &self.location {
            write!(f, "{loc}: ")?;
        }
        write!(
            f,
            "error [{}] ({}): {}",
            self.rule, self.operation_name, self.message
        )?;
        if let Some(path) = &self.hotspot_path {
            write!(f, " (top hotspot: {path})")?;
        }
        Ok(())
    }
}

/// Per-operation static cost analysis result.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OperationCostReport {
    pub operation_name: String,
    pub operation_kind: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub location: Option<DiagnosticLocation>,
    pub cost: u64,
    pub depth: usize,
    pub field_count: usize,
    pub alias_count: usize,
    pub fragment_spread_count: usize,
    pub exceeded: bool,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub hotspots: Vec<CostHotspot>,
}

/// Aggregate workspace summary across all analyzed operations.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CostSummary {
    pub total_operations: usize,
    pub passed_operations: usize,
    pub failed_operations: usize,
    pub total_violations: usize,
    pub max_operation_cost: u64,
    pub max_operation_depth: usize,
    pub max_operation_aliases: usize,
}

/// Complete workspace cost / complexity analysis report.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CostReport {
    pub ok: bool,
    pub budgets: CostBudgets,
    pub summary: CostSummary,
    pub operations: Vec<OperationCostReport>,
    pub violations: Vec<CostViolation>,
}

impl CostReport {
    /// Converts this cost report into a schema-valid OASIS SARIF 2.1.0 log ready for GitHub Code
    /// Scanning or GitLab Security ingestion.
    pub fn to_sarif(&self) -> crate::sarif::SarifLog {
        crate::sarif::cost_report_to_sarif(self)
    }

    /// Formats a deterministic, human-readable terminal / CI report.
    pub fn format_human(&self) -> String {
        let mut out = String::new();
        if self.operations.is_empty() {
            out.push_str("No executable GraphQL operations found.\n");
            return out;
        }
        for op in &self.operations {
            let status = if op.exceeded { "FAIL" } else { "PASS" };
            let loc = op
                .location
                .as_ref()
                .map(|l| format!(" ({l})"))
                .unwrap_or_default();
            out.push_str(&format!(
                "[{status}] {} {}{loc} — cost: {}, depth: {}, fields: {}, aliases: {}\n",
                op.operation_kind,
                op.operation_name,
                op.cost,
                op.depth,
                op.field_count,
                op.alias_count
            ));
            if op.exceeded {
                if let Some(top) = op.hotspots.first() {
                    let branch_note = top
                        .worst_branch
                        .as_deref()
                        .map(|b| format!(", worst branch: {b}"))
                        .unwrap_or_default();
                    let dir_note = top
                        .directive_source
                        .as_deref()
                        .map(|d| format!(", via {d}"))
                        .unwrap_or_default();
                    out.push_str(&format!(
                        "       top hotspot: {} (cost: {}, multiplier: {}x{dir_note}{branch_note})\n",
                        top.path, top.cost, top.multiplier
                    ));
                }
            }
        }
        if !self.violations.is_empty() {
            out.push_str("\nBudget violations:\n");
            for v in &self.violations {
                out.push_str(&format!("  - {v}\n"));
            }
        }
        out.push_str(&format!(
            "\nCost summary: {}/{} operation(s) within budget (max cost: {}, max depth: {}, max aliases: {}, violations: {}).\n",
            self.summary.passed_operations,
            self.summary.total_operations,
            self.summary.max_operation_cost,
            self.summary.max_operation_depth,
            self.summary.max_operation_aliases,
            self.summary.total_violations
        ));
        out
    }
}

/// Builds the optional schema, parses/extracts all workspace document sources, and evaluates static
/// worst-case query cost, depth, and alias budgets for every executable operation.
pub fn analyze_project_cost(
    schema_sources: &[Source],
    doc_sources: &[Source],
    options: &CostOptions,
) -> Result<CostReport, CodegenError> {
    let schema = if schema_sources.is_empty() {
        None
    } else {
        Some(build_schema(schema_sources)?)
    };
    let (parsed_docs, _warnings) = parse_sourced_documents_with_warnings(doc_sources)?;
    let sourced: Vec<SourcedDocument<'_>> = parsed_docs
        .iter()
        .map(|(file, doc)| SourcedDocument {
            source_name: file.as_str(),
            document: doc,
        })
        .collect();
    Ok(analyze_cost(schema.as_ref(), &sourced, options))
}

/// Evaluates static worst-case query cost, depth, and alias budgets on already-parsed documents.
pub fn analyze_cost(
    schema: Option<&Schema>,
    documents: &[SourcedDocument<'_>],
    options: &CostOptions,
) -> CostReport {
    let budgets = CostBudgets {
        max_cost: options.max_cost,
        max_depth: options.max_depth,
        max_aliases: options.max_aliases,
    };

    // Index all fragments across the workspace deterministically.
    let mut fragments: BTreeMap<&str, &FragmentDefinition> = BTreeMap::new();
    for sdoc in documents {
        for def in &sdoc.document.definitions {
            if let Definition::Fragment(frag) = def {
                fragments.entry(frag.name.as_str()).or_insert(frag);
            }
        }
    }

    let mut operations: Vec<OperationCostReport> = Vec::new();
    let mut violations: Vec<CostViolation> = Vec::new();

    for sdoc in documents {
        for def in &sdoc.document.definitions {
            if let Definition::Operation(op) = def {
                let (op_report, op_violations) =
                    evaluate_operation(op, sdoc.source_name, &fragments, schema, options);
                operations.push(op_report);
                violations.extend(op_violations);
            }
        }
    }

    // Deterministic ordering: highest cost first, then by operation name & file location.
    operations.sort_by(|a, b| {
        b.cost
            .cmp(&a.cost)
            .then_with(|| a.operation_name.cmp(&b.operation_name))
            .then_with(|| {
                let al = a.location.as_ref().map(|l| (&l.file, l.line, l.column));
                let bl = b.location.as_ref().map(|l| (&l.file, l.line, l.column));
                al.cmp(&bl)
            })
    });

    let mut summary = CostSummary {
        total_operations: operations.len(),
        ..CostSummary::default()
    };
    for op in &operations {
        if op.exceeded {
            summary.failed_operations += 1;
        } else {
            summary.passed_operations += 1;
        }
        summary.max_operation_cost = summary.max_operation_cost.max(op.cost);
        summary.max_operation_depth = summary.max_operation_depth.max(op.depth);
        summary.max_operation_aliases = summary.max_operation_aliases.max(op.alias_count);
    }
    summary.total_violations = violations.len();

    CostReport {
        ok: violations.is_empty(),
        budgets,
        summary,
        operations,
        violations,
    }
}

#[derive(Debug, Clone)]
struct ListSizeDirective {
    assumed_size: Option<u64>,
    slicing_arguments: Vec<String>,
    sized_fields: Vec<String>,
    require_one_slicing_argument: bool,
    slicing_argument_default_value: Option<u64>,
}

#[derive(Debug, Clone)]
struct CostDirective {
    weight_milli: Option<u128>,
    multipliers: Vec<String>,
}

#[derive(Debug, Clone, Default)]
struct EvalMetrics {
    cost_milli: u128,
    depth: usize,
    field_count: usize,
    alias_count: usize,
    fragment_spread_count: usize,
    worst_branch: Option<String>,
}

impl EvalMetrics {
    fn saturating_add_assign(&mut self, other: &EvalMetrics) {
        self.cost_milli = self.cost_milli.saturating_add(other.cost_milli);
        self.depth = self.depth.max(other.depth);
        self.field_count = self.field_count.saturating_add(other.field_count);
        self.alias_count = self.alias_count.saturating_add(other.alias_count);
        self.fragment_spread_count = self
            .fragment_spread_count
            .saturating_add(other.fragment_spread_count);
    }
}

/// Memoization key for fragment evaluation: `(fragment_name, concrete_type, sized_fields_snapshot)`.
type FragMemoKey = (String, Option<String>, Vec<(String, u64)>);

struct EvalContext<'a> {
    fragments: &'a BTreeMap<&'a str, &'a FragmentDefinition>,
    schema: Option<&'a Schema>,
    options: &'a CostOptions,
    var_defaults: BTreeMap<&'a str, &'a Value>,
    steps_remaining: usize,
    budget_exhausted: bool,
    cyclic_fragment: Option<String>,
    memo: BTreeMap<FragMemoKey, EvalMetrics>,
    hotspots: Vec<CostHotspot>,
}

impl<'a> EvalContext<'a> {
    fn consume_step(&mut self) -> bool {
        if self.steps_remaining == 0 {
            self.budget_exhausted = true;
            return false;
        }
        self.steps_remaining -= 1;
        true
    }

    fn record_hotspot(
        &mut self,
        path: String,
        cost_milli: u128,
        multiplier: u64,
        directive_source: Option<String>,
        worst_branch: Option<String>,
    ) {
        let cost = milli_to_ceil_u64(cost_milli);
        if cost == 0 {
            return;
        }
        if self.hotspots.len() >= 256 {
            // Keep memory bounded while retaining highest-cost contributors.
            self.hotspots
                .sort_by(|a, b| b.cost.cmp(&a.cost).then_with(|| a.path.cmp(&b.path)));
            self.hotspots.truncate(MAX_HOTSPOTS_PER_OP * 2);
        }
        self.hotspots.push(CostHotspot {
            path,
            cost,
            multiplier,
            directive_source,
            worst_branch,
        });
    }
}

fn normalize_display_path(raw: &str) -> String {
    let mut s = raw.replace('\\', "/");
    while let Some(rest) = s.strip_prefix("./") {
        s = rest.to_string();
    }
    s
}

fn evaluate_operation(
    op: &OperationDefinition,
    file: &str,
    fragments: &BTreeMap<&str, &FragmentDefinition>,
    schema: Option<&Schema>,
    options: &CostOptions,
) -> (OperationCostReport, Vec<CostViolation>) {
    let op_name = op.name.as_deref().unwrap_or("<anonymous>").to_string();
    let clean_file = normalize_display_path(file);
    let location = DiagnosticLocation::new(&clean_file, op.span);
    let root_type = schema.and_then(|s| s.root_type(op.kind));

    let mut var_defaults: BTreeMap<&str, &Value> = BTreeMap::new();
    for var in &op.variable_definitions {
        if let Some(default_val) = &var.default_value {
            var_defaults.insert(var.name.as_str(), default_val);
        }
    }

    let mut ctx = EvalContext {
        fragments,
        schema,
        options,
        var_defaults,
        steps_remaining: MAX_COST_TRAVERSAL_STEPS,
        budget_exhausted: false,
        cyclic_fragment: None,
        memo: BTreeMap::new(),
        hotspots: Vec::new(),
    };

    let empty_sized: BTreeMap<String, u64> = BTreeMap::new();
    let mut active_frags: BTreeSet<&str> = BTreeSet::new();
    let mut path_stack = vec![op_name.clone()];

    let metrics = eval_selection_set(
        &op.selection_set,
        root_type,
        &empty_sized,
        &mut path_stack,
        &mut active_frags,
        &mut ctx,
    );

    let total_cost = milli_to_ceil_u64(metrics.cost_milli);

    // Deduplicate and retain top hotspots deterministically.
    let mut best_by_path: BTreeMap<String, CostHotspot> = BTreeMap::new();
    for h in ctx.hotspots {
        best_by_path
            .entry(h.path.clone())
            .and_modify(|existing| {
                if h.cost > existing.cost {
                    *existing = h.clone();
                }
            })
            .or_insert(h);
    }
    let mut hotspots: Vec<CostHotspot> = best_by_path.into_values().collect();
    hotspots.sort_by(|a, b| b.cost.cmp(&a.cost).then_with(|| a.path.cmp(&b.path)));
    hotspots.truncate(MAX_HOTSPOTS_PER_OP);

    let top_hotspot_path = hotspots.first().map(|h| h.path.clone());
    let mut violations: Vec<CostViolation> = Vec::new();

    if let Some(cycle_name) = ctx.cyclic_fragment {
        violations.push(CostViolation {
            rule: "CyclicFragmentSpread",
            operation_name: op_name.clone(),
            message: format!(
                "Operation \"{op_name}\" references cyclic fragment \"{cycle_name}\", which cannot be statically bounded."
            ),
            actual: 1,
            limit: 0,
            location: location.clone(),
            hotspot_path: top_hotspot_path.clone(),
        });
    }

    if ctx.budget_exhausted {
        violations.push(CostViolation {
            rule: "TraversalBudgetExceeded",
            operation_name: op_name.clone(),
            message: format!(
                "Operation \"{op_name}\" exceeded the static AST traversal safety budget ({MAX_COST_TRAVERSAL_STEPS} steps)."
            ),
            actual: MAX_COST_TRAVERSAL_STEPS as u64,
            limit: MAX_COST_TRAVERSAL_STEPS as u64,
            location: location.clone(),
            hotspot_path: top_hotspot_path.clone(),
        });
    }

    if let Some(max_cost) = options.max_cost {
        if total_cost > max_cost {
            violations.push(CostViolation {
                rule: "MaxCostExceeded",
                operation_name: op_name.clone(),
                message: format!(
                    "Operation \"{op_name}\" worst-case static cost {total_cost} exceeds budget {max_cost}."
                ),
                actual: total_cost,
                limit: max_cost,
                location: location.clone(),
                hotspot_path: top_hotspot_path.clone(),
            });
        }
    }

    if let Some(max_depth) = options.max_depth {
        if metrics.depth > max_depth {
            violations.push(CostViolation {
                rule: "MaxDepthExceeded",
                operation_name: op_name.clone(),
                message: format!(
                    "Operation \"{op_name}\" selection depth {} exceeds budget {max_depth}.",
                    metrics.depth
                ),
                actual: metrics.depth as u64,
                limit: max_depth as u64,
                location: location.clone(),
                hotspot_path: top_hotspot_path.clone(),
            });
        }
    }

    if let Some(max_aliases) = options.max_aliases {
        if metrics.alias_count > max_aliases {
            violations.push(CostViolation {
                rule: "MaxAliasesExceeded",
                operation_name: op_name.clone(),
                message: format!(
                    "Operation \"{op_name}\" alias count {} exceeds budget {max_aliases} (alias-bombing DoS protection).",
                    metrics.alias_count
                ),
                actual: metrics.alias_count as u64,
                limit: max_aliases as u64,
                location: location.clone(),
                hotspot_path: top_hotspot_path,
            });
        }
    }

    let report = OperationCostReport {
        operation_name: op_name,
        operation_kind: op.kind.as_str().to_string(),
        location,
        cost: total_cost,
        depth: metrics.depth,
        field_count: metrics.field_count,
        alias_count: metrics.alias_count,
        fragment_spread_count: metrics.fragment_spread_count,
        exceeded: !violations.is_empty(),
        hotspots,
    };

    (report, violations)
}

fn eval_selection_set<'a>(
    set: &'a SelectionSet,
    parent_type: Option<&'a str>,
    sized_fields: &BTreeMap<String, u64>,
    path_stack: &mut Vec<String>,
    active_frags: &mut BTreeSet<&'a str>,
    ctx: &mut EvalContext<'a>,
) -> EvalMetrics {
    if !ctx.consume_step() {
        return EvalMetrics::default();
    }

    // If parent_type is an abstract type (Union or Interface) in the schema with concrete
    // possible object types, evaluate each possible concrete type independently and pick the
    // WORST-CASE branch!
    if let (Some(schema), Some(ptype)) = (ctx.schema, parent_type) {
        if schema.is_abstract(ptype) {
            let possible = schema.possible_types(ptype);
            if !possible.is_empty() {
                let mut worst: Option<EvalMetrics> = None;
                for concrete in possible {
                    let mut branch = eval_selection_set_for_concrete(
                        set,
                        Some(concrete),
                        Some(ptype),
                        sized_fields,
                        path_stack,
                        active_frags,
                        ctx,
                    );
                    // Include concrete object type's own `@cost(weight)` if declared on that type.
                    if let Some(type_cost) = named_type_cost_milli(schema, concrete) {
                        branch.cost_milli = branch.cost_milli.saturating_add(type_cost);
                    }
                    branch.worst_branch = Some(concrete.to_string());
                    let is_worse = match &worst {
                        None => true,
                        Some(prev) => {
                            (branch.cost_milli, branch.depth, branch.alias_count)
                                > (prev.cost_milli, prev.depth, prev.alias_count)
                        }
                    };
                    if is_worse {
                        worst = Some(branch);
                    }
                }
                return worst.unwrap_or_default();
            }
        }
    }

    // Fallback for schema-less queries or unimplemented abstract types:
    // partition conditional inline fragments / fragment spreads by their type condition and pick
    // the worst-case branch when multiple distinct type conditions appear side by side.
    if parent_type.is_none()
        || ctx
            .schema
            .zip(parent_type)
            .is_some_and(|(s, p)| s.is_abstract(p))
    {
        return eval_selection_set_polymorphic_fallback(
            set,
            parent_type,
            sized_fields,
            path_stack,
            active_frags,
            ctx,
        );
    }

    eval_selection_set_for_concrete(
        set,
        parent_type,
        parent_type,
        sized_fields,
        path_stack,
        active_frags,
        ctx,
    )
}

fn eval_selection_set_polymorphic_fallback<'a>(
    set: &'a SelectionSet,
    parent_type: Option<&'a str>,
    sized_fields: &BTreeMap<String, u64>,
    path_stack: &mut Vec<String>,
    active_frags: &mut BTreeSet<&'a str>,
    ctx: &mut EvalContext<'a>,
) -> EvalMetrics {
    let mut base = EvalMetrics::default();
    let mut by_condition: BTreeMap<&'a str, Vec<&'a Selection>> = BTreeMap::new();

    for sel in &set.selections {
        match sel {
            Selection::Field(field) => {
                let m = eval_field(
                    field,
                    parent_type,
                    sized_fields,
                    path_stack,
                    active_frags,
                    ctx,
                );
                base.saturating_add_assign(&m);
            }
            Selection::InlineFragment(inline) => {
                if let Some(cond) = inline.type_condition.as_deref() {
                    if parent_type.is_some_and(|p| p == cond) {
                        let m = eval_selection_set_polymorphic_fallback(
                            &inline.selection_set,
                            Some(cond),
                            sized_fields,
                            path_stack,
                            active_frags,
                            ctx,
                        );
                        base.saturating_add_assign(&m);
                    } else {
                        by_condition.entry(cond).or_default().push(sel);
                    }
                } else {
                    let m = eval_selection_set_polymorphic_fallback(
                        &inline.selection_set,
                        parent_type,
                        sized_fields,
                        path_stack,
                        active_frags,
                        ctx,
                    );
                    base.saturating_add_assign(&m);
                }
            }
            Selection::FragmentSpread(spread) => {
                if let Some(frag) = ctx.fragments.get(spread.name.as_str()).copied() {
                    let cond = frag.type_condition.as_str();
                    if parent_type.is_some_and(|p| p == cond) {
                        let m = eval_fragment_spread(
                            frag,
                            Some(cond),
                            Some(cond),
                            sized_fields,
                            path_stack,
                            active_frags,
                            ctx,
                        );
                        base.saturating_add_assign(&m);
                    } else {
                        by_condition.entry(cond).or_default().push(sel);
                    }
                } else {
                    base.fragment_spread_count = base.fragment_spread_count.saturating_add(1);
                }
            }
        }
    }

    let mut worst_branch: Option<(String, EvalMetrics)> = None;
    for (cond, sels) in by_condition {
        let mut branch = EvalMetrics::default();
        for sel in sels {
            match sel {
                Selection::InlineFragment(inline) => {
                    let m = eval_selection_set(
                        &inline.selection_set,
                        Some(cond),
                        sized_fields,
                        path_stack,
                        active_frags,
                        ctx,
                    );
                    branch.saturating_add_assign(&m);
                }
                Selection::FragmentSpread(spread) => {
                    if let Some(frag) = ctx.fragments.get(spread.name.as_str()).copied() {
                        let m = eval_fragment_spread(
                            frag,
                            Some(cond),
                            Some(cond),
                            sized_fields,
                            path_stack,
                            active_frags,
                            ctx,
                        );
                        branch.saturating_add_assign(&m);
                    }
                }
                Selection::Field(_) => {}
            }
        }
        let is_worse = match &worst_branch {
            None => true,
            Some((_, prev)) => {
                (branch.cost_milli, branch.depth, branch.alias_count)
                    > (prev.cost_milli, prev.depth, prev.alias_count)
            }
        };
        if is_worse {
            worst_branch = Some((cond.to_string(), branch));
        }
    }

    if let Some((cond, branch)) = worst_branch {
        base.saturating_add_assign(&branch);
        base.worst_branch = Some(cond);
    }
    base
}

fn type_condition_matches(
    schema: Option<&Schema>,
    concrete_type: Option<&str>,
    abstract_parent: Option<&str>,
    condition: &str,
) -> bool {
    let Some(concrete) = concrete_type else {
        return true;
    };
    if concrete == condition {
        return true;
    }
    if abstract_parent == Some(condition) {
        return true;
    }
    if let Some(s) = schema {
        return s.is_sub_type(concrete, condition);
    }
    false
}

fn eval_selection_set_for_concrete<'a>(
    set: &'a SelectionSet,
    concrete_type: Option<&'a str>,
    abstract_parent: Option<&'a str>,
    sized_fields: &BTreeMap<String, u64>,
    path_stack: &mut Vec<String>,
    active_frags: &mut BTreeSet<&'a str>,
    ctx: &mut EvalContext<'a>,
) -> EvalMetrics {
    if !ctx.consume_step() {
        return EvalMetrics::default();
    }
    let mut total = EvalMetrics::default();

    for sel in &set.selections {
        match sel {
            Selection::Field(field) => {
                let m = eval_field(
                    field,
                    concrete_type.or(abstract_parent),
                    sized_fields,
                    path_stack,
                    active_frags,
                    ctx,
                );
                total.saturating_add_assign(&m);
            }
            Selection::InlineFragment(inline) => {
                let applies = match inline.type_condition.as_deref() {
                    None => true,
                    Some(cond) => {
                        type_condition_matches(ctx.schema, concrete_type, abstract_parent, cond)
                    }
                };
                if applies {
                    let m = eval_selection_set_for_concrete(
                        &inline.selection_set,
                        concrete_type,
                        inline.type_condition.as_deref().or(abstract_parent),
                        sized_fields,
                        path_stack,
                        active_frags,
                        ctx,
                    );
                    total.saturating_add_assign(&m);
                }
            }
            Selection::FragmentSpread(spread) => {
                if let Some(frag) = ctx.fragments.get(spread.name.as_str()).copied() {
                    if type_condition_matches(
                        ctx.schema,
                        concrete_type,
                        abstract_parent,
                        &frag.type_condition,
                    ) {
                        let m = eval_fragment_spread(
                            frag,
                            concrete_type,
                            abstract_parent,
                            sized_fields,
                            path_stack,
                            active_frags,
                            ctx,
                        );
                        total.saturating_add_assign(&m);
                    }
                } else {
                    total.fragment_spread_count = total.fragment_spread_count.saturating_add(1);
                }
            }
        }
    }

    total
}

fn eval_fragment_spread<'a>(
    frag: &'a FragmentDefinition,
    concrete_type: Option<&'a str>,
    abstract_parent: Option<&'a str>,
    sized_fields: &BTreeMap<String, u64>,
    path_stack: &mut Vec<String>,
    active_frags: &mut BTreeSet<&'a str>,
    ctx: &mut EvalContext<'a>,
) -> EvalMetrics {
    if !active_frags.insert(frag.name.as_str()) {
        if ctx.cyclic_fragment.is_none() {
            ctx.cyclic_fragment = Some(frag.name.clone());
        }
        return EvalMetrics {
            fragment_spread_count: 1,
            ..EvalMetrics::default()
        };
    }

    let memo_key: FragMemoKey = (
        frag.name.clone(),
        concrete_type.map(ToString::to_string),
        sized_fields
            .iter()
            .map(|(k, v)| (k.clone(), *v))
            .collect::<Vec<_>>(),
    );
    if let Some(cached) = ctx.memo.get(&memo_key).cloned() {
        active_frags.remove(frag.name.as_str());
        let mut out = cached;
        out.fragment_spread_count = out.fragment_spread_count.saturating_add(1);
        return out;
    }

    let evaluated = eval_selection_set_for_concrete(
        &frag.selection_set,
        concrete_type.or(Some(frag.type_condition.as_str())),
        Some(frag.type_condition.as_str()).or(abstract_parent),
        sized_fields,
        path_stack,
        active_frags,
        ctx,
    );

    active_frags.remove(frag.name.as_str());
    ctx.memo.insert(memo_key, evaluated.clone());

    let mut out = evaluated;
    out.fragment_spread_count = out.fragment_spread_count.saturating_add(1);
    out
}

fn eval_field<'a>(
    field: &'a Field,
    parent_type: Option<&'a str>,
    parent_sized_fields: &BTreeMap<String, u64>,
    path_stack: &mut Vec<String>,
    active_frags: &mut BTreeSet<&'a str>,
    ctx: &mut EvalContext<'a>,
) -> EvalMetrics {
    if !ctx.consume_step() {
        return EvalMetrics::default();
    }

    let is_alias = field.alias.is_some();
    let is_typename = field.name == "__typename";

    let field_def: Option<&FieldDef> = if is_typename {
        None
    } else {
        ctx.schema
            .zip(parent_type)
            .and_then(|(s, pt)| s.field(pt, &field.name))
    };

    let return_named_type: Option<&str> = field_def.map(|fd| fd.ty.named());
    let list_nesting: usize = field_def.map(|fd| count_list_layers(&fd.ty)).unwrap_or(0);

    let cost_dir = field_def.and_then(|fd| parse_cost_directive(&fd.directives));
    let list_size_dir = field_def.and_then(|fd| parse_list_size_directive(&fd.directives));

    // 1. Base weight for this field selection.
    let mut directive_tags: Vec<String> = Vec::new();
    let base_cost_milli: u128 = if is_typename {
        0
    } else if let Some(override_cost) = lookup_field_cost_override(parent_type, &field.name, ctx) {
        directive_tags.push(format!("--field-cost={override_cost}"));
        (override_cost as u128).saturating_mul(COST_SCALE)
    } else if let Some(weight) = cost_dir.as_ref().and_then(|c| c.weight_milli) {
        directive_tags.push(format!("@cost(weight: {})", format_milli(weight)));
        weight
    } else if field.selection_set.is_some() {
        (ctx.options.default_object_cost as u128).saturating_mul(COST_SCALE)
    } else {
        (ctx.options.default_scalar_cost as u128).saturating_mul(COST_SCALE)
    };

    // 2. Argument & input-field `@cost` weights for supplied arguments.
    let arg_cost_milli = compute_arguments_cost_milli(field, field_def, ctx);

    // 3. List size & Relay `sizedFields` delegation.
    let parent_override_size = parent_sized_fields.get(&field.name).copied();
    let mut child_sized_fields: BTreeMap<String, u64> = BTreeMap::new();

    let field_multiplier: u64 = if let Some(ls) = &list_size_dir {
        let computed = resolve_list_size_multiplier(field, field_def, ls, ctx);
        if !ls.sized_fields.is_empty() {
            directive_tags.push(format!(
                "@listSize(sizedFields: [{}]={computed})",
                ls.sized_fields.join(", ")
            ));
            for sf in &ls.sized_fields {
                child_sized_fields.insert(sf.clone(), computed);
            }
            // Connection wrapper itself is NOT directly multiplied unless an ancestor's
            // `sizedFields` targeted this field or the field itself returns a GraphQL list.
            if let Some(ov) = parent_override_size {
                ov
            } else if list_nesting > 0 {
                compound_list_multiplier(
                    ctx.options.default_list_size,
                    list_nesting,
                    ctx.options.default_list_size,
                    ctx.options.max_list_multiplier,
                )
            } else {
                1
            }
        } else {
            directive_tags.push(format!("@listSize({computed}x)"));
            let effective = if let Some(ov) = parent_override_size {
                ov.max(computed)
            } else {
                computed
            };
            compound_list_multiplier(
                effective,
                list_nesting.max(1),
                ctx.options.default_list_size,
                ctx.options.max_list_multiplier,
            )
        }
    } else if let Some(ov) = parent_override_size {
        directive_tags.push(format!("parent @listSize.sizedFields({ov}x)"));
        compound_list_multiplier(
            ov,
            list_nesting.max(1),
            ctx.options.default_list_size,
            ctx.options.max_list_multiplier,
        )
    } else if list_nesting > 0 {
        let arg_names: Vec<&str> = cost_dir
            .as_ref()
            .filter(|c| !c.multipliers.is_empty())
            .map(|c| c.multipliers.iter().map(String::as_str).collect())
            .unwrap_or_else(|| FALLBACK_SLICING_ARGS.to_vec());
        let single_dim = resolve_fallback_slicing_size(field, field_def, &arg_names, ctx);
        compound_list_multiplier(
            single_dim,
            list_nesting,
            ctx.options.default_list_size,
            ctx.options.max_list_multiplier,
        )
    } else if field_def.is_none() {
        // Schema-less fallback: honor explicit literal pagination arguments if present.
        extract_literal_pagination_arg(
            field,
            FALLBACK_SLICING_ARGS,
            ctx.options.max_list_multiplier,
        )
        .unwrap_or(1)
    } else {
        1
    };

    // 4. Returned concrete type `@cost(weight)` (for scalar, enum, and concrete object types;
    //    abstract union/interface concrete branch type costs are added inside `eval_selection_set`).
    let return_type_cost_milli: u128 = match (ctx.schema, return_named_type) {
        (Some(schema), Some(rtype)) if !schema.is_abstract(rtype) => {
            named_type_cost_milli(schema, rtype).unwrap_or(0)
        }
        _ => 0,
    };

    // 5. Recursively evaluate child selection set (if any).
    let seg = if let Some(alias) = &field.alias {
        format!("{alias}:{}", field.name)
    } else {
        field.name.clone()
    };
    path_stack.push(seg);
    let current_path = path_stack.join(".");

    let child_metrics = if let Some(sub) = &field.selection_set {
        eval_selection_set(
            sub,
            return_named_type,
            &child_sized_fields,
            path_stack,
            active_frags,
            ctx,
        )
    } else {
        EvalMetrics::default()
    };

    path_stack.pop();

    let own_cost_milli = base_cost_milli.saturating_add(arg_cost_milli);
    let per_item_cost_milli = return_type_cost_milli.saturating_add(child_metrics.cost_milli);
    let total_cost_milli =
        own_cost_milli.saturating_add(per_item_cost_milli.saturating_mul(field_multiplier as u128));

    if field_multiplier > 1
        || !directive_tags.is_empty()
        || child_metrics.worst_branch.is_some()
        || total_cost_milli >= 5 * COST_SCALE
    {
        let directive_source = if directive_tags.is_empty() {
            None
        } else {
            Some(directive_tags.join(", "))
        };
        ctx.record_hotspot(
            current_path,
            total_cost_milli,
            field_multiplier,
            directive_source,
            child_metrics.worst_branch.clone(),
        );
    }

    EvalMetrics {
        cost_milli: total_cost_milli,
        depth: 1usize.saturating_add(child_metrics.depth),
        field_count: 1usize.saturating_add(child_metrics.field_count),
        alias_count: usize::from(is_alias).saturating_add(child_metrics.alias_count),
        fragment_spread_count: child_metrics.fragment_spread_count,
        worst_branch: child_metrics.worst_branch,
    }
}

fn lookup_field_cost_override(
    parent_type: Option<&str>,
    field_name: &str,
    ctx: &EvalContext<'_>,
) -> Option<u64> {
    if ctx.options.field_costs.is_empty() {
        return None;
    }
    if let Some(pt) = parent_type {
        let qualified = format!("{pt}.{field_name}");
        if let Some(&c) = ctx.options.field_costs.get(&qualified) {
            return Some(c);
        }
    }
    ctx.options.field_costs.get(field_name).copied()
}

fn named_type_cost_milli(schema: &Schema, type_name: &str) -> Option<u128> {
    let named: &NamedType = schema.get(type_name)?;
    parse_cost_directive(&named.directives).and_then(|c| c.weight_milli)
}

fn compute_arguments_cost_milli(
    field: &Field,
    field_def: Option<&FieldDef>,
    ctx: &EvalContext<'_>,
) -> u128 {
    let Some(fd) = field_def else {
        return 0;
    };
    let mut total: u128 = 0;
    for arg in &field.arguments {
        if let Some(arg_def) = fd.args.iter().find(|a| a.name == arg.name) {
            if let Some(w) = parse_cost_directive(&arg_def.directives).and_then(|c| c.weight_milli)
            {
                total = total.saturating_add(w);
            }
            if let Some(schema) = ctx.schema {
                let effective_val = match &arg.value {
                    Value::Variable(var_name) => ctx.var_defaults.get(var_name.as_str()).copied(),
                    other => Some(other),
                };
                if let Some(val) = effective_val {
                    let input_cost = compute_input_value_cost_milli(schema, &arg_def.ty, val, 0);
                    total = total.saturating_add(input_cost);
                }
            }
        }
    }
    total
}

fn compute_input_value_cost_milli(schema: &Schema, ty: &Type, val: &Value, depth: usize) -> u128 {
    if depth >= MAX_INPUT_VALUE_DEPTH {
        return 0;
    }
    match val {
        Value::List(items) => {
            let inner_ty = unwrap_list_item_type(ty);
            let mut sum: u128 = 0;
            for item in items {
                sum = sum.saturating_add(compute_input_value_cost_milli(
                    schema,
                    inner_ty,
                    item,
                    depth + 1,
                ));
            }
            sum
        }
        Value::Object(entries) => {
            let Some(named) = schema.get(ty.named()) else {
                return 0;
            };
            let TypeDef::InputObject(input_def) = &named.def else {
                return 0;
            };
            let mut sum: u128 = 0;
            for (fname, fval) in entries {
                if let Some(fdef) = input_def.fields.iter().find(|f| f.name == *fname) {
                    if let Some(w) =
                        parse_cost_directive(&fdef.directives).and_then(|c| c.weight_milli)
                    {
                        sum = sum.saturating_add(w);
                    }
                    sum = sum.saturating_add(compute_input_value_cost_milli(
                        schema,
                        &fdef.ty,
                        fval,
                        depth + 1,
                    ));
                }
            }
            sum
        }
        _ => 0,
    }
}

fn unwrap_list_item_type(ty: &Type) -> &Type {
    match ty {
        Type::NonNull(inner) => unwrap_list_item_type(inner),
        Type::List(inner) => inner,
        other => other,
    }
}

fn resolve_list_size_multiplier(
    field: &Field,
    field_def: Option<&FieldDef>,
    ls: &ListSizeDirective,
    ctx: &EvalContext<'_>,
) -> u64 {
    let clamp = ctx.options.max_list_multiplier;
    let fallback_assumed = ls
        .assumed_size
        .or(ls.slicing_argument_default_value)
        .unwrap_or(ctx.options.default_list_size)
        .min(clamp);

    let mut literal_bounds: Vec<u64> = Vec::new();
    let mut saw_variable_slicing_arg = false;
    let mut variable_bound_max: u64 = 0;

    for arg_name in &ls.slicing_arguments {
        if let Some(arg) = field.arguments.iter().find(|a| a.name == *arg_name) {
            match &arg.value {
                Value::Int(s) => {
                    if let Some(v) = parse_non_negative_u64(s) {
                        literal_bounds.push(v.min(clamp));
                    }
                }
                Value::Variable(var_name) => {
                    saw_variable_slicing_arg = true;
                    // Static worst-case for a variable slicing argument:
                    // honor `assumedSize` (or a larger explicit variable/schema default).
                    let var_default = ctx
                        .var_defaults
                        .get(var_name.as_str())
                        .and_then(|v| value_as_non_negative_u64(v));
                    let schema_default = field_def
                        .and_then(|fd| fd.args.iter().find(|a| a.name == *arg_name))
                        .and_then(|a| a.default_value.as_ref())
                        .and_then(value_as_non_negative_u64);
                    let bound = ls
                        .assumed_size
                        .unwrap_or_else(|| {
                            var_default
                                .or(schema_default)
                                .or(ls.slicing_argument_default_value)
                                .unwrap_or(ctx.options.default_list_size)
                        })
                        .max(var_default.unwrap_or(0))
                        .min(clamp);
                    variable_bound_max = variable_bound_max.max(bound);
                }
                Value::Null => {
                    // Explicit null falls back to schema default or assumedSize below.
                }
                _ => {}
            }
        }
    }

    if !literal_bounds.is_empty() && !saw_variable_slicing_arg {
        return if ls.require_one_slicing_argument {
            literal_bounds.into_iter().max().unwrap_or(fallback_assumed)
        } else {
            literal_bounds
                .into_iter()
                .fold(1u64, |acc, v| acc.saturating_mul(v).min(clamp))
        };
    }

    if saw_variable_slicing_arg {
        let lit_max = literal_bounds.iter().copied().max().unwrap_or(0);
        return if ls.require_one_slicing_argument {
            variable_bound_max.max(lit_max).min(clamp)
        } else {
            let lit_prod = literal_bounds
                .into_iter()
                .fold(1u64, |acc, v| acc.saturating_mul(v).min(clamp));
            variable_bound_max.saturating_mul(lit_prod).min(clamp)
        };
    }

    // No slicing argument supplied in selection: check `slicingArgumentDefaultValue`, then any
    // schema argument default value among `slicingArguments`, then `assumedSize`, then default.
    if let Some(sadv) = ls.slicing_argument_default_value {
        return sadv.min(clamp);
    }
    if let Some(fd) = field_def {
        let mut schema_defaults = ls
            .slicing_arguments
            .iter()
            .filter_map(|aname| fd.args.iter().find(|a| a.name == *aname))
            .filter_map(|a| a.default_value.as_ref())
            .filter_map(value_as_non_negative_u64);
        if let Some(first_def) = schema_defaults.next() {
            let best = schema_defaults.fold(first_def, u64::max);
            return best.min(clamp);
        }
    }

    fallback_assumed
}

fn resolve_fallback_slicing_size(
    field: &Field,
    field_def: Option<&FieldDef>,
    arg_names: &[&str],
    ctx: &EvalContext<'_>,
) -> u64 {
    let clamp = ctx.options.max_list_multiplier;
    let mut best_literal: Option<u64> = None;
    let mut best_var_or_default: Option<u64> = None;

    for &aname in arg_names {
        if let Some(arg) = field.arguments.iter().find(|a| a.name == aname) {
            match &arg.value {
                Value::Int(s) => {
                    if let Some(v) = parse_non_negative_u64(s) {
                        let clamped = v.min(clamp);
                        best_literal = Some(best_literal.map_or(clamped, |p| p.max(clamped)));
                    }
                }
                Value::Variable(var_name) => {
                    let v = ctx
                        .var_defaults
                        .get(var_name.as_str())
                        .and_then(|dv| value_as_non_negative_u64(dv))
                        .unwrap_or(ctx.options.default_list_size)
                        .max(ctx.options.default_list_size)
                        .min(clamp);
                    best_var_or_default = Some(best_var_or_default.map_or(v, |p| p.max(v)));
                }
                _ => {}
            }
        }
    }

    if let Some(lit) = best_literal {
        return lit.max(best_var_or_default.unwrap_or(0)).min(clamp);
    }
    if let Some(vd) = best_var_or_default {
        return vd;
    }

    if let Some(fd) = field_def {
        let mut best_schema_default: Option<u64> = None;
        for &aname in arg_names {
            if let Some(arg_def) = fd.args.iter().find(|a| a.name == aname) {
                if let Some(v) = arg_def
                    .default_value
                    .as_ref()
                    .and_then(value_as_non_negative_u64)
                {
                    let clamped = v.min(clamp);
                    best_schema_default =
                        Some(best_schema_default.map_or(clamped, |p| p.max(clamped)));
                }
            }
        }
        if let Some(sd) = best_schema_default {
            return sd;
        }
    }

    ctx.options.default_list_size.min(clamp)
}

fn extract_literal_pagination_arg(field: &Field, arg_names: &[&str], clamp: u64) -> Option<u64> {
    let mut best: Option<u64> = None;
    for arg in &field.arguments {
        if arg_names.contains(&arg.name.as_str()) {
            if let Value::Int(s) = &arg.value {
                if let Some(v) = parse_non_negative_u64(s) {
                    let clamped = v.min(clamp);
                    best = Some(best.map_or(clamped, |p| p.max(clamped)));
                }
            }
        }
    }
    best
}

fn compound_list_multiplier(
    outer_dim: u64,
    list_nesting: usize,
    inner_default: u64,
    clamp: u64,
) -> u64 {
    let mut mult = outer_dim.min(clamp);
    if list_nesting > 1 {
        let inner = inner_default.min(clamp);
        for _ in 1..list_nesting {
            mult = mult.saturating_mul(inner).min(clamp);
        }
    }
    mult
}

fn count_list_layers(ty: &Type) -> usize {
    match ty {
        Type::Named(_) => 0,
        Type::NonNull(inner) => count_list_layers(inner),
        Type::List(inner) => 1usize.saturating_add(count_list_layers(inner)),
    }
}

fn parse_cost_directive(directives: &[Directive]) -> Option<CostDirective> {
    let dir = directives.iter().find(|d| d.name == "cost")?;
    let mut weight_milli: Option<u128> = None;
    let mut multipliers: Vec<String> = Vec::new();

    for arg in &dir.arguments {
        match arg.name.as_str() {
            "weight" => {
                weight_milli = parse_weight_milli(&arg.value);
            }
            "complexity" if weight_milli.is_none() => {
                weight_milli = parse_weight_milli(&arg.value);
            }
            "multipliers" => {
                extract_string_list(&arg.value, &mut multipliers);
            }
            _ => {}
        }
    }

    Some(CostDirective {
        weight_milli,
        multipliers,
    })
}

fn parse_list_size_directive(directives: &[Directive]) -> Option<ListSizeDirective> {
    let dir = directives.iter().find(|d| d.name == "listSize")?;
    let mut assumed_size: Option<u64> = None;
    let mut slicing_arguments: Vec<String> = Vec::new();
    let mut sized_fields: Vec<String> = Vec::new();
    let mut require_one_slicing_argument = true;
    let mut slicing_argument_default_value: Option<u64> = None;

    for arg in &dir.arguments {
        match arg.name.as_str() {
            "assumedSize" => {
                assumed_size = value_as_non_negative_u64(&arg.value);
            }
            "slicingArguments" => {
                extract_string_list(&arg.value, &mut slicing_arguments);
            }
            "sizedFields" => {
                extract_string_list(&arg.value, &mut sized_fields);
            }
            "requireOneSlicingArgument" => {
                if let Value::Boolean(b) = arg.value {
                    require_one_slicing_argument = b;
                }
            }
            "slicingArgumentDefaultValue" => {
                slicing_argument_default_value = value_as_non_negative_u64(&arg.value);
            }
            _ => {}
        }
    }

    Some(ListSizeDirective {
        assumed_size,
        slicing_arguments,
        sized_fields,
        require_one_slicing_argument,
        slicing_argument_default_value,
    })
}

fn extract_string_list(val: &Value, out: &mut Vec<String>) {
    match val {
        Value::List(items) => {
            for item in items {
                if let Value::String { value, .. } = item {
                    if !value.is_empty() && !out.contains(value) {
                        out.push(value.clone());
                    }
                }
            }
        }
        Value::String { value, .. } if !value.is_empty() && !out.contains(value) => {
            out.push(value.clone());
        }
        _ => {}
    }
}

fn parse_non_negative_u64(s: &str) -> Option<u64> {
    let trimmed = s.trim();
    if trimmed.starts_with('-') {
        return Some(0);
    }
    trimmed.parse::<u64>().ok()
}

fn value_as_non_negative_u64(val: &Value) -> Option<u64> {
    match val {
        Value::Int(s) => parse_non_negative_u64(s),
        _ => None,
    }
}

/// Parses a `@cost(weight: ...)` value (`Int`, `Float`, or numeric `String`) into exact
/// fixed-point milli-units (`1.0 == 1_000`), rounding any sub-milli tail upward (worst-case).
fn parse_weight_milli(val: &Value) -> Option<u128> {
    let raw = match val {
        Value::Int(s) | Value::Float(s) => s.as_str(),
        Value::String { value, .. } => value.as_str(),
        _ => return None,
    };
    parse_decimal_to_milli(raw)
}

fn parse_decimal_to_milli(raw: &str) -> Option<u128> {
    let s = raw.trim();
    if s.is_empty() {
        return None;
    }
    if let Some(rest) = s.strip_prefix('-') {
        // Negative weights are clamped to 0 to prevent negative-cost bypasses, provided the
        // rest is a valid number.
        return parse_non_negative_decimal_to_milli(rest).map(|_| 0);
    }
    let unsigned = s.strip_prefix('+').unwrap_or(s);
    parse_non_negative_decimal_to_milli(unsigned)
}

fn parse_non_negative_decimal_to_milli(s: &str) -> Option<u128> {
    if s.is_empty() {
        return None;
    }
    // Reject scientific notation gracefully by falling back to finite f64 parsing only when 'e'/'E' appears.
    if s.contains('e') || s.contains('E') {
        let f: f64 = s.parse().ok()?;
        if !f.is_finite() || f < 0.0 {
            return None;
        }
        let scaled = (f * (COST_SCALE as f64)).ceil();
        if !scaled.is_finite() || scaled >= (MAX_WEIGHT_MILLI as f64) {
            return Some(MAX_WEIGHT_MILLI);
        }
        return Some(scaled as u128);
    }

    let (int_part, frac_part) = match s.split_once('.') {
        Some((i, f)) => (i, f),
        None => (s, ""),
    };
    if int_part.is_empty() && frac_part.is_empty() {
        return None;
    }
    if !int_part.bytes().all(|b| b.is_ascii_digit())
        || !frac_part.bytes().all(|b| b.is_ascii_digit())
    {
        return None;
    }

    let mut whole: u128 = 0;
    for b in int_part.bytes() {
        let d = (b - b'0') as u128;
        whole = whole.saturating_mul(10).saturating_add(d);
        if whole >= MAX_WEIGHT_MILLI / COST_SCALE {
            return Some(MAX_WEIGHT_MILLI);
        }
    }

    let mut frac_milli: u128 = 0;
    let mut scale: u128 = 100;
    let mut has_nonzero_tail = false;
    for b in frac_part.bytes() {
        let d = (b - b'0') as u128;
        if scale > 0 {
            frac_milli = frac_milli.saturating_add(d.saturating_mul(scale));
            scale /= 10;
        } else if d > 0 {
            has_nonzero_tail = true;
        }
    }
    if has_nonzero_tail {
        frac_milli = frac_milli.saturating_add(1);
    }

    Some(
        whole
            .saturating_mul(COST_SCALE)
            .saturating_add(frac_milli)
            .min(MAX_WEIGHT_MILLI),
    )
}

fn milli_to_ceil_u64(milli: u128) -> u64 {
    let units = milli.div_ceil(COST_SCALE);
    u64::try_from(units).unwrap_or(u64::MAX)
}

fn format_milli(milli: u128) -> String {
    let whole = milli / COST_SCALE;
    let rem = milli % COST_SCALE;
    if rem == 0 {
        format!("{whole}")
    } else {
        let s = format!("{whole}.{rem:03}");
        s.trim_end_matches('0').to_string()
    }
}

/// Helper used by `cost` diagnostics to look up an input value's schema definition if needed.
#[allow(dead_code)]
fn _keep_input_value_ref(_: &InputValue) {}

#[cfg(test)]
mod tests {
    use super::*;
    use proptest::prelude::*;

    const RICH_COST_SCHEMA: &str = r#"
directive @cost(weight: String!) on ARGUMENT_DEFINITION | ENUM | FIELD_DEFINITION | INPUT_FIELD_DEFINITION | OBJECT | SCALAR
directive @listSize(
  assumedSize: Int
  slicingArguments: [String!]
  sizedFields: [String!]
  requireOneSlicingArgument: Boolean = true
  slicingArgumentDefaultValue: Int
) on FIELD_DEFINITION

scalar BigPayload @cost(weight: "4")

input SearchFilter {
  query: String!
  regex: String @cost(weight: "5")
}

interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  name: String!
  email: String! @cost(weight: "0")
  posts(first: Int, last: Int): [Post!]!
    @cost(weight: "3")
    @listSize(assumedSize: 20, slicingArguments: ["first", "last"])
}

type Post implements Node @cost(weight: "2") {
  id: ID!
  title: String!
  body: BigPayload!
  comments(limit: Int): [Comment!]!
    @listSize(assumedSize: 15, slicingArguments: ["limit"])
}

type Comment implements Node {
  id: ID!
  text: String!
}

type PageInfo {
  hasNextPage: Boolean!
  endCursor: String
}

type UserEdge {
  cursor: String!
  node: User!
}

type UserConnection {
  totalCount: Int!
  pageInfo: PageInfo!
  edges: [UserEdge!]!
  nodes: [User!]!
}

type LightItem {
  id: ID!
  label: String!
}

type HeavyReport @cost(weight: "10") {
  id: ID!
  rows(limit: Int): [Comment!]! @listSize(assumedSize: 50, slicingArguments: ["limit"])
}

union SearchResult = LightItem | HeavyReport

type Query {
  user(id: ID!): User
  users(first: Int, last: Int): UserConnection!
    @cost(weight: "5")
    @listSize(assumedSize: 100, slicingArguments: ["first", "last"], sizedFields: ["edges", "nodes"])
  search(
    filter: SearchFilter! @cost(weight: "3")
    limit: Int
  ): [SearchResult!]!
    @listSize(assumedSize: 10, slicingArguments: ["limit"])
  node(id: ID!): Node
}
"#;

    #[test]
    fn honors_cost_weight_and_list_size_slicing_arguments() {
        let schema = Source::new("schema.graphql", RICH_COST_SCHEMA);
        let doc = Source::new(
            "ops.graphql",
            r#"
query UserPostsLiteral {
  user(id: "1") {
    id
    email
    posts(first: 5) {
      id
      title
    }
  }
}

query UserPostsVariable($n: Int) {
  user(id: "1") {
    id
    posts(first: $n) {
      id
      title
    }
  }
}
"#,
        );
        let report =
            analyze_project_cost(&[schema], &[doc], &CostOptions::default()).expect("cost");
        assert!(report.ok);

        // UserPostsLiteral:
        //   user(1) + id(1) + email(0 via @cost(0)) + posts:
        //     own=3 (@cost(3)) + 5 * (Post type @cost(2) + id(1) + title(1)) = 3 + 5*4 = 23
        //   total = 1 + 1 + 0 + 23 = 25
        let lit = report
            .operations
            .iter()
            .find(|o| o.operation_name == "UserPostsLiteral")
            .expect("literal op");
        assert_eq!(lit.cost, 25);
        assert_eq!(lit.depth, 3);

        // UserPostsVariable ($n has no literal -> assumedSize = 20):
        //   user(1) + id(1) + posts: 3 + 20 * (2 + 1 + 1) = 83
        //   total = 1 + 1 + 83 = 85
        let var = report
            .operations
            .iter()
            .find(|o| o.operation_name == "UserPostsVariable")
            .expect("var op");
        assert_eq!(var.cost, 85);
    }

    #[test]
    fn honors_relay_sized_fields_without_multiplying_page_info_or_total_count() {
        let schema = Source::new("schema.graphql", RICH_COST_SCHEMA);
        let doc = Source::new(
            "relay.graphql",
            r#"
query ListUsers {
  users(first: 10) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        id
        name
      }
    }
  }
}
"#,
        );
        let report =
            analyze_project_cost(&[schema], &[doc], &CostOptions::default()).expect("cost");
        assert!(report.ok);
        let op = &report.operations[0];
        // users: @cost(5), sizedFields: ["edges", "nodes"] = 10
        //   totalCount: 1 (NOT multiplied!)
        //   pageInfo: 1 + hasNextPage(1) + endCursor(1) = 3 (NOT multiplied!)
        //   edges: own(1) + 10 * (cursor(1) + node(1 + id(1) + name(1))) = 1 + 10 * 4 = 41
        // total = 5 + 1 + 3 + 41 = 50
        assert_eq!(op.cost, 50);
        assert_eq!(op.depth, 4);
    }

    #[test]
    fn picks_worst_case_union_and_interface_branch_instead_of_summing() {
        let schema = Source::new("schema.graphql", RICH_COST_SCHEMA);
        let doc = Source::new(
            "search.graphql",
            r#"
fragment LightFields on LightItem {
  id
  label
}

query PolySearch {
  search(filter: { query: "abc", regex: ".*" }, limit: 4) {
    __typename
    ...LightFields
    ... on HeavyReport {
      id
      rows(limit: 5) {
        id
        text
      }
    }
  }
}
"#,
        );
        let report =
            analyze_project_cost(&[schema], &[doc], &CostOptions::default()).expect("cost");
        let op = &report.operations[0];
        // search: base(1) + arg filter @cost(3) + input field regex @cost(5) = 9
        // multiplier = 4
        // Branches of SearchResult:
        //   LightItem: __typename(0) + id(1) + label(1) = 2
        //   HeavyReport: type @cost(10) + __typename(0) + id(1) + rows(1 + 5*(id(1)+text(1)) = 11) = 22
        // Worst branch = HeavyReport (22)! NOT 22 + 2 = 24!
        // Total = 9 + 4 * 22 = 97
        assert_eq!(op.cost, 97);
        assert!(
            op.hotspots
                .iter()
                .any(|h| h.worst_branch.as_deref() == Some("HeavyReport")),
            "expected HeavyReport worst branch in hotspots: {:?}",
            op.hotspots
        );
    }

    #[test]
    fn blocks_alias_bombing_dos_and_reports_exact_violations() {
        let schema = Source::new("schema.graphql", RICH_COST_SCHEMA);
        let mut fields = String::new();
        for i in 0..40 {
            fields.push_str(&format!("  a{i}: user(id: \"{i}\") {{ id name }}\n"));
        }
        let query = format!("query AliasBomb {{\n{fields}}}\n");
        let doc = Source::new("bomb.graphql", query);
        let opts = CostOptions {
            max_cost: Some(50),
            max_depth: Some(5),
            max_aliases: Some(15),
            ..CostOptions::default()
        };
        let report = analyze_project_cost(&[schema], &[doc], &opts).expect("cost");
        assert!(!report.ok);
        assert_eq!(report.operations[0].alias_count, 40);
        assert_eq!(report.operations[0].cost, 120); // 40 * (1 + 1 + 1)
        let rules: BTreeSet<&str> = report.violations.iter().map(|v| v.rule).collect();
        assert!(rules.contains("MaxCostExceeded"));
        assert!(rules.contains("MaxAliasesExceeded"));
    }

    #[test]
    fn diamond_dag_fragment_bomb_completes_instantly_with_exact_exponential_cost() {
        let schema = Source::new(
            "schema.graphql",
            "type Node { id: ID! a: Node b: Node }\ntype Query { root: Node }\n",
        );
        let mut gql = String::from("query DiamondBomb { root { ...F0 } }\n");
        for i in 0..22 {
            gql.push_str(&format!(
                "fragment F{i} on Node {{ a {{ ...F{} }} b {{ ...F{} }} }}\n",
                i + 1,
                i + 1
            ));
        }
        gql.push_str("fragment F22 on Node { id }\n");
        let doc = Source::new("diamond.graphql", gql);
        let report =
            analyze_project_cost(&[schema], &[doc], &CostOptions::default()).expect("cost");
        assert!(!report.ok);
        assert!(
            report.operations[0].cost > 1_000_000,
            "expected exponential cost from 22-level diamond DAG, got {}",
            report.operations[0].cost
        );
        assert!(report
            .violations
            .iter()
            .any(|v| v.rule == "MaxCostExceeded"));
        assert!(report
            .violations
            .iter()
            .any(|v| v.rule == "MaxDepthExceeded"));
    }

    #[test]
    fn fractional_weights_accumulate_exactly_without_premature_rounding() {
        let schema = Source::new(
            "schema.graphql",
            r#"
directive @cost(weight: String!) on FIELD_DEFINITION
directive @listSize(assumedSize: Int, slicingArguments: [String!]) on FIELD_DEFINITION
type Item { id: ID! @cost(weight: "0.5") tag: String! @cost(weight: "0.25") }
type Query { items(limit: Int): [Item!]! @cost(weight: "0") @listSize(assumedSize: 10, slicingArguments: ["limit"]) }
"#,
        );
        let doc = Source::new("frac.graphql", "query Q { items(limit: 4) { id tag } }\n");
        let report =
            analyze_project_cost(&[schema], &[doc], &CostOptions::default()).expect("cost");
        // items: 0 + 4 * (0.5 + 0.25) = 4 * 0.75 = 3.0 exact!
        assert_eq!(report.operations[0].cost, 3);
    }

    #[test]
    fn cyclic_fragment_is_flagged_safely_without_infinite_recursion() {
        let schema = Source::new(
            "schema.graphql",
            "type Node { id: ID! next: Node }\ntype Query { node: Node }\n",
        );
        let doc = Source::new(
            "cycle.graphql",
            "fragment A on Node { id next { ...B } }\nfragment B on Node { next { ...A } }\nquery Loop { node { ...A } }\n",
        );
        let report =
            analyze_project_cost(&[schema], &[doc], &CostOptions::default()).expect("cost");
        assert!(!report.ok);
        assert!(report
            .violations
            .iter()
            .any(|v| v.rule == "CyclicFragmentSpread"));
    }

    proptest! {
        #[test]
        fn prop_cost_analyzer_is_deterministic_and_monotonic_in_limit(
            limit_a in 1u64..50,
            delta in 0u64..50,
            weight in 0u64..20,
        ) {
            let limit_b = limit_a + delta;
            let schema_sdl = format!(
                "directive @cost(weight: String!) on FIELD_DEFINITION\n\
                 directive @listSize(assumedSize: Int, slicingArguments: [String!]) on FIELD_DEFINITION\n\
                 type Item {{ id: ID! score: Int! @cost(weight: \"{weight}\") }}\n\
                 type Query {{ items(first: Int): [Item!]! @listSize(assumedSize: 100, slicingArguments: [\"first\"]) }}\n"
            );
            let doc_a = format!("query A {{ items(first: {limit_a}) {{ id score }} }}\n");
            let doc_b = format!("query B {{ items(first: {limit_b}) {{ id score }} }}\n");
            let r1 = analyze_project_cost(
                &[Source::new("s.graphql", schema_sdl.clone())],
                &[Source::new("a.graphql", doc_a.clone()), Source::new("b.graphql", doc_b.clone())],
                &CostOptions { max_cost: None, max_depth: None, max_aliases: None, ..CostOptions::default() },
            ).expect("cost run 1");
            let r2 = analyze_project_cost(
                &[Source::new("s.graphql", schema_sdl)],
                &[Source::new("b.graphql", doc_b), Source::new("a.graphql", doc_a)],
                &CostOptions { max_cost: None, max_depth: None, max_aliases: None, ..CostOptions::default() },
            ).expect("cost run 2");
            prop_assert_eq!(r1.operations.len(), 2);
            prop_assert_eq!(&r1.operations, &r2.operations);
            let cost_a = r1.operations.iter().find(|o| o.operation_name == "A").map(|o| o.cost).unwrap_or(0);
            let cost_b = r1.operations.iter().find(|o| o.operation_name == "B").map(|o| o.cost).unwrap_or(0);
            prop_assert!(cost_b >= cost_a);
        }

        #[test]
        fn prop_decimal_weight_parser_never_panics(raw in "\\PC{0,32}") {
            let _ = parse_decimal_to_milli(&raw);
        }
    }
}
