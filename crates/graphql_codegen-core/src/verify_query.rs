//! Persisted-Operations Allowlist Runtime Gate (`graphql-codegen-rs verify-query`).
//!
//! Verifies any incoming GraphQL operation document or SHA-256 (or SHA-1) persisted hash against
//! an APQ / persisted-operations `manifest.json` allowlist:
//!
//! - Canonicalizes incoming GraphQL operations via AST printing (stripping comments and
//!   normalizing whitespace/formatting) plus `@graphql-codegen/client-preset` APQ normalization.
//! - Supports both `Record<hash, document>` manifests (from `graphql-codegen-rs manifest` and
//!   `client-preset`'s `persisted-documents.json`) and Apollo Persisted Query Manifest v1 JSON.
//! - Verifies hash-only lookups, document-only lookups, and paired `(hash, document)` APQ
//!   integrity checks (rejecting hash/document tampering).
//! - Computes exact selection depth, query complexity (pagination-argument & schema-list aware),
//!   field count, alias count, fragment spread count, and directive count with bounded DoS
//!   protection against cyclic or diamond-DAG fragment bombs.
//! - Enforces configurable depth, complexity, and alias budgets, reporting structured `ALLOW`
//!   or `DENY` verdicts with exact violation codes.

use crate::ast::{
    print_executable_document, Definition, Document, Field, FragmentDefinition,
    OperationDefinition, Selection, SelectionSet, Type, Value,
};
use crate::cache::{sha1_hex, sha256_hex};
use crate::client_preset::normalize_and_print_document_node;
use crate::parser;
use crate::schema::Schema;
use crate::validate::{validate_documents_with_options, ValidationOptions};
use crate::CodegenError;
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Default maximum allowed selection depth enforced by the runtime gate.
pub const DEFAULT_VERIFY_MAX_DEPTH: usize = 10;

/// Default maximum allowed query complexity enforced by the runtime gate.
pub const DEFAULT_VERIFY_MAX_COMPLEXITY: usize = 1_000;

/// Default list multiplier applied when a schema indicates a list field without an explicit
/// pagination limit argument.
pub const DEFAULT_LIST_MULTIPLIER: usize = 10;

/// Upper bound on list multipliers parsed from pagination arguments to guard against overflow.
pub const DEFAULT_MAX_LIST_MULTIPLIER: usize = 10_000;

/// Bounded traversal work budget to neutralize adversarial diamond-DAG fragment bombs.
const MAX_VERIFY_TRAVERSAL_STEPS: usize = 100_000;

/// Pagination argument names recognized for list-complexity multiplication.
const PAGINATION_ARG_NAMES: &[&str] = &[
    "first", "last", "limit", "take", "count", "pageSize", "perPage",
];

/// A single entry stored in a persisted-operations allowlist manifest.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AllowlistEntry {
    /// Original key/ID from the manifest file (e.g. `"sha256:abcd..."` or bare hex digest).
    pub manifest_key: String,
    /// Raw document string recorded in the manifest.
    pub body: String,
    /// Optional operation name metadata (from Apollo v1 manifests or parsed AST).
    pub operation_name: Option<String>,
}

/// Parsed, indexed persisted-operations allowlist built from `manifest.json`.
#[derive(Debug, Clone, Default)]
pub struct PersistedAllowlist {
    entries: Vec<AllowlistEntry>,
    /// Lookup index: normalized key / hex digest / canonical AST SHA-256 / APQ SHA-256 -> entry index.
    index: BTreeMap<String, usize>,
}

impl PersistedAllowlist {
    /// Parses a persisted-operations manifest JSON string into an indexed [`PersistedAllowlist`].
    ///
    /// Accepts:
    /// 1. Flat JSON object: `{ "sha256:<hex>": "query ...", "<hex>": "query ..." }`
    ///    (emitted by `graphql-codegen-rs manifest` and `client-preset` `persisted-documents.json`)
    /// 2. Apollo Persisted Query Manifest v1:
    ///    `{ "format": "apollo-persisted-query-manifest", "version": 1, "operations": [{ "id": "...", "body": "...", "name": "..." }] }`
    pub fn from_json(json: &str) -> Result<Self, CodegenError> {
        let value: serde_json::Value = serde_json::from_str(json)
            .map_err(|e| CodegenError::Config(format!("invalid persisted manifest JSON: {e}")))?;

        let Some(obj) = value.as_object() else {
            return Err(CodegenError::Config(
                "persisted manifest JSON must be a top-level JSON object".into(),
            ));
        };

        let mut list = Self::default();

        // Detect Apollo Persisted Query Manifest v1 format
        if let Some(ops) = obj.get("operations").and_then(|v| v.as_array()) {
            if obj
                .get("format")
                .and_then(|v| v.as_str())
                .is_some_and(|f| f.contains("persisted-query-manifest"))
            {
                for (i, item) in ops.iter().enumerate() {
                    let Some(op_obj) = item.as_object() else {
                        return Err(CodegenError::Config(format!(
                            "persisted manifest `operations[{i}]` must be an object"
                        )));
                    };
                    let Some(id) = op_obj.get("id").and_then(|v| v.as_str()) else {
                        return Err(CodegenError::Config(format!(
                            "persisted manifest `operations[{i}]` is missing string `id`"
                        )));
                    };
                    let Some(body) = op_obj.get("body").and_then(|v| v.as_str()) else {
                        return Err(CodegenError::Config(format!(
                            "persisted manifest `operations[{i}]` is missing string `body`"
                        )));
                    };
                    let name = op_obj
                        .get("name")
                        .and_then(|v| v.as_str())
                        .map(ToString::to_string);
                    list.insert_entry(id.to_string(), body.to_string(), name);
                }
                return Ok(list);
            }
        }

        // Flat `hash -> GraphQL document` map (sorted deterministically by key)
        let mut pairs: Vec<(&String, &serde_json::Value)> = obj.iter().collect();
        pairs.sort_by_key(|(ka, _)| *ka);
        for (key, val) in pairs {
            let Some(body) = val.as_str() else {
                return Err(CodegenError::Config(format!(
                    "persisted manifest entry \"{key}\" must map to a GraphQL document string"
                )));
            };
            list.insert_entry(key.clone(), body.to_string(), None);
        }

        Ok(list)
    }

    /// Constructs an allowlist directly from a `BTreeMap<String, String>` (e.g. returned by
    /// [`crate::generate_persisted_query_manifest`]).
    pub fn from_map(map: &BTreeMap<String, String>) -> Self {
        let mut list = Self::default();
        for (key, body) in map {
            list.insert_entry(key.clone(), body.clone(), None);
        }
        list
    }

    /// Number of operations registered in this allowlist.
    pub fn len(&self) -> usize {
        self.entries.len()
    }

    pub fn is_empty(&self) -> bool {
        self.entries.is_empty()
    }

    /// Looks up a manifest entry by exact key or normalized hex hash.
    pub fn get_by_hash(&self, hash: &str) -> Option<&AllowlistEntry> {
        let trimmed = hash.trim();
        if let Some(&idx) = self.index.get(trimmed) {
            return self.entries.get(idx);
        }
        let lower = trimmed.to_ascii_lowercase();
        if let Some(&idx) = self.index.get(&lower) {
            return self.entries.get(idx);
        }
        let bare = strip_hash_prefix(&lower);
        self.index.get(bare).and_then(|&idx| self.entries.get(idx))
    }

    fn insert_entry(&mut self, manifest_key: String, body: String, explicit_name: Option<String>) {
        let idx = self.entries.len();
        let mut op_name = explicit_name;

        let mut keys_to_index: Vec<String> = Vec::new();
        keys_to_index.push(manifest_key.clone());
        let lower_key = manifest_key.to_ascii_lowercase();
        keys_to_index.push(lower_key.clone());
        let bare_key = strip_hash_prefix(&lower_key).to_string();
        if !bare_key.is_empty() {
            keys_to_index.push(bare_key);
        }

        // Index raw body digests
        keys_to_index.push(sha256_hex(body.as_bytes()));
        keys_to_index.push(sha1_hex(body.as_bytes()));

        // Parse & index canonical AST-printed and APQ-normalized digests so incoming queries with
        // different whitespace/comments/formatting match reliably.
        if let Ok(doc) = parser::parse_document(&body) {
            if op_name.is_none() {
                op_name = doc.definitions.iter().find_map(|d| match d {
                    Definition::Operation(op) => op.name.clone(),
                    _ => None,
                });
            }
            let ast_printed = print_executable_document(&doc);
            let ast_compact = normalize_whitespace(&ast_printed);
            let apq_norm = normalize_and_print_document_node(&doc);
            keys_to_index.push(sha256_hex(ast_printed.as_bytes()));
            keys_to_index.push(sha256_hex(ast_compact.as_bytes()));
            keys_to_index.push(sha256_hex(apq_norm.as_bytes()));
            keys_to_index.push(sha1_hex(apq_norm.as_bytes()));
        }

        self.entries.push(AllowlistEntry {
            manifest_key,
            body,
            operation_name: op_name,
        });

        for k in keys_to_index {
            self.index.entry(k).or_insert(idx);
        }
    }
}

/// Incoming GraphQL operation verification input (document, hash, or both).
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct VerifyQueryRequest<'a> {
    /// Incoming GraphQL operation document text (optional if `hash` is supplied).
    pub query: Option<&'a str>,
    /// Incoming APQ / persisted hash (`sha256:<hex>`, bare 64-char hex, `sha1:<hex>`, or bare 40-char hex).
    pub hash: Option<&'a str>,
    /// Optional GraphQL `operationName` when a document defines multiple operations.
    pub operation_name: Option<&'a str>,
}

/// Budget & complexity configuration for [`verify_query`].
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct VerifyQueryOptions {
    /// Maximum allowed selection depth (`None` disables depth enforcement; default `Some(10)`).
    pub max_depth: Option<usize>,
    /// Maximum allowed query complexity (`None` disables complexity enforcement; default `Some(1000)`).
    pub max_complexity: Option<usize>,
    /// Optional maximum allowed alias count (`None` disables alias cap).
    pub max_aliases: Option<usize>,
    /// Base complexity cost for leaf/scalar fields (default `1`).
    pub scalar_cost: usize,
    /// Base complexity cost for composite/object fields (default `1`).
    pub object_cost: usize,
    /// Default list multiplier when a schema marks a field as a list without an explicit limit arg (default `10`).
    pub default_list_multiplier: usize,
    /// Maximum list multiplier clamp for integer pagination arguments (default `10_000`).
    pub max_list_multiplier: usize,
    /// Custom per-field cost overrides (`"TypeName.fieldName"` or `"fieldName"` -> base cost).
    pub field_costs: BTreeMap<String, usize>,
    /// When `true` and a `Schema` is supplied, also validate the operation against the schema.
    pub validate_against_schema: bool,
}

impl Default for VerifyQueryOptions {
    fn default() -> Self {
        Self {
            max_depth: Some(DEFAULT_VERIFY_MAX_DEPTH),
            max_complexity: Some(DEFAULT_VERIFY_MAX_COMPLEXITY),
            max_aliases: None,
            scalar_cost: 1,
            object_cost: 1,
            default_list_multiplier: DEFAULT_LIST_MULTIPLIER,
            max_list_multiplier: DEFAULT_MAX_LIST_MULTIPLIER,
            field_costs: BTreeMap::new(),
            validate_against_schema: false,
        }
    }
}

/// Configured budgets echoed back in [`VerifyQueryReport`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct QueryBudgets {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub max_depth: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub max_complexity: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub max_aliases: Option<usize>,
}

/// Exact structural metrics computed for the verified GraphQL operation.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct QueryMetrics {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub operation_name: Option<String>,
    pub operation_kind: String,
    pub depth: usize,
    pub complexity: usize,
    pub field_count: usize,
    pub alias_count: usize,
    pub fragment_spread_count: usize,
    pub directive_count: usize,
}

/// Structured reason explaining why a query was denied.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct VerifyDenialReason {
    pub code: &'static str,
    pub message: String,
}

impl fmt::Display for VerifyDenialReason {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "[{}] {}", self.code, self.message)
    }
}

/// Complete allow/deny verdict returned by [`verify_query`].
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct VerifyQueryReport {
    pub allowed: bool,
    pub verdict: &'static str,
    pub in_allowlist: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub matched_hash: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub computed_sha256: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub canonical_query: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub metrics: Option<QueryMetrics>,
    pub budgets: QueryBudgets,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub reasons: Vec<VerifyDenialReason>,
}

/// Verifies an incoming GraphQL query document and/or persisted hash against `allowlist`
/// and enforces depth, complexity, and alias budgets.
pub fn verify_query(
    allowlist: &PersistedAllowlist,
    request: &VerifyQueryRequest<'_>,
    schema: Option<&Schema>,
    options: &VerifyQueryOptions,
) -> VerifyQueryReport {
    let budgets = QueryBudgets {
        max_depth: options.max_depth,
        max_complexity: options.max_complexity,
        max_aliases: options.max_aliases,
    };
    let mut reasons: Vec<VerifyDenialReason> = Vec::new();

    let incoming_query = request.query.map(str::trim).filter(|s| !s.is_empty());
    let incoming_hash = request.hash.map(str::trim).filter(|s| !s.is_empty());

    if incoming_query.is_none() && incoming_hash.is_none() {
        reasons.push(VerifyDenialReason {
            code: "EMPTY_REQUEST",
            message:
                "Either a GraphQL operation document or a persisted SHA-256 hash must be provided."
                    .into(),
        });
        return deny_report(false, None, None, None, None, budgets, reasons);
    }

    // Validate hash format when supplied
    let normalized_hash = if let Some(raw_hash) = incoming_hash {
        match validate_and_normalize_hash(raw_hash) {
            Ok(norm) => Some(norm),
            Err(msg) => {
                reasons.push(VerifyDenialReason {
                    code: "INVALID_HASH_FORMAT",
                    message: msg,
                });
                None
            }
        }
    } else {
        None
    };

    // Case 1: Hash-only verification (APQ persisted hash lookup)
    if incoming_query.is_none() {
        let Some(norm_hash) = normalized_hash else {
            return deny_report(false, None, None, None, None, budgets, reasons);
        };
        let Some(entry) = allowlist.get_by_hash(&norm_hash) else {
            reasons.push(VerifyDenialReason {
                code: "HASH_NOT_IN_ALLOWLIST",
                message: format!(
                    "Persisted query hash \"{norm_hash}\" is not present in the allowlist ({} registered operation(s)).",
                    allowlist.len()
                ),
            });
            return deny_report(false, None, None, None, None, budgets, reasons);
        };

        // Parse stored operation body to compute canonical form, SHA-256, depth, and complexity
        let doc = match parser::parse_document(&entry.body) {
            Ok(d) => d,
            Err(err) => {
                reasons.push(VerifyDenialReason {
                    code: "SYNTAX_ERROR",
                    message: format!(
                        "Manifest entry \"{}\" failed to parse: {err}",
                        entry.manifest_key
                    ),
                });
                return deny_report(
                    true,
                    Some(entry.manifest_key.clone()),
                    None,
                    None,
                    None,
                    budgets,
                    reasons,
                );
            }
        };

        let canonical = print_executable_document(&doc);
        let computed_sha256 = sha256_hex(normalize_and_print_document_node(&doc).as_bytes());
        let metrics =
            evaluate_document_budgets(&doc, request.operation_name, schema, options, &mut reasons);

        let allowed = reasons.is_empty();
        return VerifyQueryReport {
            allowed,
            verdict: if allowed { "ALLOW" } else { "DENY" },
            in_allowlist: true,
            matched_hash: Some(entry.manifest_key.clone()),
            computed_sha256: Some(computed_sha256),
            canonical_query: Some(canonical),
            metrics,
            budgets,
            reasons,
        };
    }

    // Case 2: Incoming GraphQL document (optionally paired with `--hash`)
    let raw_query = incoming_query.unwrap_or("");
    let doc = match parser::parse_document(raw_query) {
        Ok(d) => d,
        Err(err) => {
            reasons.push(VerifyDenialReason {
                code: "SYNTAX_ERROR",
                message: format!("Failed to parse incoming GraphQL document: {err}"),
            });
            return deny_report(false, None, None, None, None, budgets, reasons);
        }
    };

    // Reject SDL / type-system definitions at the runtime query gate
    let has_non_executable = doc
        .definitions
        .iter()
        .any(|d| !matches!(d, Definition::Operation(_) | Definition::Fragment(_)));
    if has_non_executable {
        reasons.push(VerifyDenialReason {
            code: "NON_EXECUTABLE_DOCUMENT",
            message: "Incoming document contains GraphQL type-system (SDL) definitions; only executable operations and fragments are allowed.".into(),
        });
        return deny_report(false, None, None, None, None, budgets, reasons);
    }

    let op_count = doc
        .definitions
        .iter()
        .filter(|d| matches!(d, Definition::Operation(_)))
        .count();
    if op_count == 0 {
        reasons.push(VerifyDenialReason {
            code: "EMPTY_DOCUMENT",
            message: "Incoming GraphQL document contains no executable operation definition."
                .into(),
        });
        return deny_report(false, None, None, None, None, budgets, reasons);
    }

    // Canonicalize via AST printing (stripping comments & normalizing whitespace/punctuation)
    // and via APQ document normalization (matching `graphql-codegen-rs manifest` / `client-preset`).
    let ast_printed = print_executable_document(&doc);
    let ast_compact = normalize_whitespace(&ast_printed);
    let apq_normalized = normalize_and_print_document_node(&doc);

    let raw_sha256 = sha256_hex(raw_query.as_bytes());
    let ast_sha256 = sha256_hex(ast_printed.as_bytes());
    let ast_compact_sha256 = sha256_hex(ast_compact.as_bytes());
    let apq_sha256 = sha256_hex(apq_normalized.as_bytes());
    let apq_sha1 = sha1_hex(apq_normalized.as_bytes());

    // Look up canonicalized document in the allowlist
    let doc_match = allowlist
        .get_by_hash(&apq_sha256)
        .or_else(|| allowlist.get_by_hash(&ast_compact_sha256))
        .or_else(|| allowlist.get_by_hash(&ast_sha256))
        .or_else(|| allowlist.get_by_hash(&raw_sha256))
        .or_else(|| allowlist.get_by_hash(&apq_sha1));

    // When both `--hash` and `--query` are provided, verify they match each other!
    if let Some(ref norm_hash) = normalized_hash {
        let bare = strip_hash_prefix(norm_hash);
        let matches_doc_digest = bare == apq_sha256
            || bare == ast_compact_sha256
            || bare == ast_sha256
            || bare == raw_sha256
            || bare == apq_sha1
            || doc_match
                .is_some_and(|e| strip_hash_prefix(&e.manifest_key.to_ascii_lowercase()) == bare);
        if !matches_doc_digest {
            reasons.push(VerifyDenialReason {
                code: "HASH_QUERY_MISMATCH",
                message: format!(
                    "Provided persisted hash \"{norm_hash}\" does not match the canonical SHA-256 digest (\"{apq_sha256}\") of the incoming GraphQL document."
                ),
            });
        }
    }

    let (in_allowlist, matched_hash) = match doc_match {
        Some(entry) => (true, Some(entry.manifest_key.clone())),
        None => {
            reasons.push(VerifyDenialReason {
                code: "QUERY_NOT_IN_ALLOWLIST",
                message: format!(
                    "Incoming GraphQL operation (canonical sha256:{apq_sha256}) is not present in the persisted-operations allowlist."
                ),
            });
            (false, None)
        }
    };

    // Optional schema validation
    if options.validate_against_schema {
        if let Some(s) = schema {
            let val_opts = ValidationOptions::default();
            if let Err(err) =
                validate_documents_with_options(s, std::slice::from_ref(&doc), &val_opts)
            {
                reasons.push(VerifyDenialReason {
                    code: "SCHEMA_VALIDATION_FAILED",
                    message: err.to_string(),
                });
            }
        }
    }

    let metrics =
        evaluate_document_budgets(&doc, request.operation_name, schema, options, &mut reasons);

    let allowed = in_allowlist && reasons.is_empty();
    VerifyQueryReport {
        allowed,
        verdict: if allowed { "ALLOW" } else { "DENY" },
        in_allowlist,
        matched_hash,
        computed_sha256: Some(apq_sha256),
        canonical_query: Some(ast_printed),
        metrics,
        budgets,
        reasons,
    }
}

fn deny_report(
    in_allowlist: bool,
    matched_hash: Option<String>,
    computed_sha256: Option<String>,
    canonical_query: Option<String>,
    metrics: Option<QueryMetrics>,
    budgets: QueryBudgets,
    reasons: Vec<VerifyDenialReason>,
) -> VerifyQueryReport {
    VerifyQueryReport {
        allowed: false,
        verdict: "DENY",
        in_allowlist,
        matched_hash,
        computed_sha256,
        canonical_query,
        metrics,
        budgets,
        reasons,
    }
}

fn normalize_whitespace(s: &str) -> String {
    s.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn strip_hash_prefix(s: &str) -> &str {
    s.strip_prefix("sha256:")
        .or_else(|| s.strip_prefix("sha1:"))
        .unwrap_or(s)
}

fn validate_and_normalize_hash(raw: &str) -> Result<String, String> {
    let trimmed = raw.trim().to_ascii_lowercase();
    let (prefix, hex) = if let Some(rest) = trimmed.strip_prefix("sha256:") {
        (Some("sha256"), rest)
    } else if let Some(rest) = trimmed.strip_prefix("sha1:") {
        (Some("sha1"), rest)
    } else {
        (None, trimmed.as_str())
    };

    if hex.is_empty() || !hex.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err(format!(
            "Invalid persisted hash \"{raw}\": expected hex-encoded SHA-256 (64 hex chars) or SHA-1 (40 hex chars)."
        ));
    }

    match (prefix, hex.len()) {
        (Some("sha256"), 64) | (None, 64) => Ok(trimmed),
        (Some("sha1"), 40) | (None, 40) => Ok(trimmed),
        _ => Err(format!(
            "Invalid persisted hash length ({} hex chars) for \"{raw}\": expected 64 hex chars for SHA-256 or 40 hex chars for SHA-1.",
            hex.len()
        )),
    }
}

fn evaluate_document_budgets(
    doc: &Document,
    operation_name: Option<&str>,
    schema: Option<&Schema>,
    options: &VerifyQueryOptions,
    reasons: &mut Vec<VerifyDenialReason>,
) -> Option<QueryMetrics> {
    let mut fragments: BTreeMap<&str, &FragmentDefinition> = BTreeMap::new();
    let mut operations: Vec<&OperationDefinition> = Vec::new();
    for def in &doc.definitions {
        match def {
            Definition::Fragment(f) => {
                fragments.insert(f.name.as_str(), f);
            }
            Definition::Operation(op) => operations.push(op),
            _ => {}
        }
    }

    let target_op = if let Some(name) = operation_name {
        match operations
            .iter()
            .copied()
            .find(|op| op.name.as_deref() == Some(name))
        {
            Some(op) => op,
            None => {
                reasons.push(VerifyDenialReason {
                    code: "UNKNOWN_OPERATION",
                    message: format!("Operation \"{name}\" was not found in the GraphQL document."),
                });
                return None;
            }
        }
    } else if operations.len() == 1 {
        operations.first().copied()?
    } else if operations.is_empty() {
        return None;
    } else {
        reasons.push(VerifyDenialReason {
            code: "AMBIGUOUS_OPERATION",
            message: format!(
                "Document contains {} operations; specify `--operation-name` to select one.",
                operations.len()
            ),
        });
        return None;
    };

    let root_type_name = schema.and_then(|s| s.root_type(target_op.kind));
    let mut ctx = EvalContext {
        fragments: &fragments,
        schema,
        options,
        steps_remaining: MAX_VERIFY_TRAVERSAL_STEPS,
        budget_exhausted: false,
        field_count: 0,
        alias_count: 0,
        fragment_spread_count: 0,
        directive_count: target_op.directives.len(),
    };

    let mut active_frags: BTreeSet<&str> = BTreeSet::new();
    let (depth, complexity) = eval_selection_set(
        &target_op.selection_set,
        root_type_name,
        0,
        &mut active_frags,
        &mut ctx,
    );

    if ctx.budget_exhausted {
        reasons.push(VerifyDenialReason {
            code: "WORK_BUDGET_EXCEEDED",
            message: format!(
                "Operation exceeded the AST traversal safety budget ({MAX_VERIFY_TRAVERSAL_STEPS} steps)."
            ),
        });
    }

    if let Some(max_d) = options.max_depth {
        if depth > max_d {
            reasons.push(VerifyDenialReason {
                code: "MAX_DEPTH_EXCEEDED",
                message: format!(
                    "Query selection depth {depth} exceeds maximum allowed depth budget {max_d}."
                ),
            });
        }
    }

    if let Some(max_c) = options.max_complexity {
        if complexity > max_c {
            reasons.push(VerifyDenialReason {
                code: "MAX_COMPLEXITY_EXCEEDED",
                message: format!(
                    "Query complexity {complexity} exceeds maximum allowed complexity budget {max_c}."
                ),
            });
        }
    }

    if let Some(max_a) = options.max_aliases {
        if ctx.alias_count > max_a {
            reasons.push(VerifyDenialReason {
                code: "MAX_ALIASES_EXCEEDED",
                message: format!(
                    "Query alias count {} exceeds maximum allowed alias budget {max_a}.",
                    ctx.alias_count
                ),
            });
        }
    }

    Some(QueryMetrics {
        operation_name: target_op.name.clone(),
        operation_kind: target_op.kind.as_str().to_string(),
        depth,
        complexity,
        field_count: ctx.field_count,
        alias_count: ctx.alias_count,
        fragment_spread_count: ctx.fragment_spread_count,
        directive_count: ctx.directive_count,
    })
}

struct EvalContext<'a> {
    fragments: &'a BTreeMap<&'a str, &'a FragmentDefinition>,
    schema: Option<&'a Schema>,
    options: &'a VerifyQueryOptions,
    steps_remaining: usize,
    budget_exhausted: bool,
    field_count: usize,
    alias_count: usize,
    fragment_spread_count: usize,
    directive_count: usize,
}

fn eval_selection_set<'a>(
    set: &'a SelectionSet,
    parent_type: Option<&str>,
    current_depth: usize,
    active_frags: &mut BTreeSet<&'a str>,
    ctx: &mut EvalContext<'a>,
) -> (usize, usize) {
    let mut max_depth = current_depth;
    let mut total_complexity: usize = 0;

    for sel in &set.selections {
        if ctx.steps_remaining == 0 {
            ctx.budget_exhausted = true;
            break;
        }
        ctx.steps_remaining -= 1;

        match sel {
            Selection::Field(field) => {
                ctx.field_count = ctx.field_count.saturating_add(1);
                if field.alias.is_some() {
                    ctx.alias_count = ctx.alias_count.saturating_add(1);
                }
                ctx.directive_count = ctx.directive_count.saturating_add(field.directives.len());

                let next_depth = current_depth.saturating_add(1);
                let field_def =
                    parent_type.and_then(|pt| ctx.schema.and_then(|s| s.field(pt, &field.name)));
                let next_parent = field_def.map(|fd| fd.ty.named());

                let (child_depth, child_complexity) = if let Some(sub) = &field.selection_set {
                    eval_selection_set(sub, next_parent, next_depth, active_frags, ctx)
                } else {
                    (next_depth, 0)
                };

                if child_depth > max_depth {
                    max_depth = child_depth;
                }

                let base_cost = lookup_field_base_cost(parent_type, field, ctx.options);
                let multiplier =
                    compute_list_multiplier(field, field_def.map(|fd| &fd.ty), ctx.options);
                let field_complexity =
                    base_cost.saturating_add(multiplier.saturating_mul(child_complexity));
                total_complexity = total_complexity.saturating_add(field_complexity);
            }
            Selection::InlineFragment(inl) => {
                ctx.directive_count = ctx.directive_count.saturating_add(inl.directives.len());
                let target = inl.type_condition.as_deref().or(parent_type);
                let (d, c) = eval_selection_set(
                    &inl.selection_set,
                    target,
                    current_depth,
                    active_frags,
                    ctx,
                );
                if d > max_depth {
                    max_depth = d;
                }
                total_complexity = total_complexity.saturating_add(c);
            }
            Selection::FragmentSpread(spread) => {
                ctx.fragment_spread_count = ctx.fragment_spread_count.saturating_add(1);
                ctx.directive_count = ctx.directive_count.saturating_add(spread.directives.len());
                if let Some(frag) = ctx.fragments.get(spread.name.as_str()).copied() {
                    if active_frags.insert(spread.name.as_str()) {
                        ctx.directive_count =
                            ctx.directive_count.saturating_add(frag.directives.len());
                        let (d, c) = eval_selection_set(
                            &frag.selection_set,
                            Some(frag.type_condition.as_str()),
                            current_depth,
                            active_frags,
                            ctx,
                        );
                        active_frags.remove(spread.name.as_str());
                        if d > max_depth {
                            max_depth = d;
                        }
                        total_complexity = total_complexity.saturating_add(c);
                    }
                }
            }
        }
    }

    (max_depth, total_complexity)
}

fn lookup_field_base_cost(
    parent_type: Option<&str>,
    field: &Field,
    options: &VerifyQueryOptions,
) -> usize {
    if let Some(pt) = parent_type {
        let qualified = format!("{pt}.{}", field.name);
        if let Some(&cost) = options.field_costs.get(&qualified) {
            return cost;
        }
    }
    if let Some(&cost) = options.field_costs.get(&field.name) {
        return cost;
    }
    if field.selection_set.is_some() {
        options.object_cost
    } else {
        options.scalar_cost
    }
}

fn is_list_type(ty: &Type) -> bool {
    match ty {
        Type::List(_) => true,
        Type::NonNull(inner) => is_list_type(inner),
        Type::Named(_) => false,
    }
}

fn compute_list_multiplier(
    field: &Field,
    field_ty: Option<&Type>,
    options: &VerifyQueryOptions,
) -> usize {
    let clamp_max = options.max_list_multiplier.max(1);

    // Explicit integer pagination arguments take precedence (`first`, `last`, `limit`, `take`, ...)
    for arg in &field.arguments {
        if PAGINATION_ARG_NAMES.contains(&arg.name.as_str()) {
            if let Value::Int(raw) = &arg.value {
                if let Ok(parsed) = raw.parse::<i64>() {
                    if parsed <= 1 {
                        return 1;
                    }
                    let uval = usize::try_from(parsed).unwrap_or(clamp_max);
                    return uval.min(clamp_max);
                }
            }
        }
    }

    // Schema-aware list multiplier when no explicit pagination literal is provided
    if field_ty.is_some_and(is_list_type) {
        return options.default_list_multiplier.max(1).min(clamp_max);
    }

    1
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{build_schema, generate_persisted_query_manifest, CodegenConfig, Source};

    #[test]
    fn allows_canonicalized_query_and_hash_from_generated_manifest() {
        let schema_src = Source::new(
            "schema.graphql",
            r#"
type Post {
  id: ID!
  title: String!
}
type User {
  id: ID!
  name: String!
  posts(limit: Int = 5): [Post!]!
}
type Query {
  user(id: ID!): User
}
"#,
        );
        let doc_src = Source::new(
            "ops.graphql",
            r#"
query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    posts(limit: 5) {
      id
      title
    }
  }
}
"#,
        );
        let schema = build_schema(&[schema_src]).expect("schema");
        let manifest_map = generate_persisted_query_manifest(
            Some(&schema),
            &[doc_src],
            &CodegenConfig::default(),
            "sha256",
            false,
        )
        .expect("manifest");
        let manifest_json = serde_json::to_string_pretty(&manifest_map).expect("json");
        let allowlist = PersistedAllowlist::from_json(&manifest_json).expect("allowlist");

        // 1. Incoming query with extra comments, blank lines, and messy indentation must ALLOW!
        let messy_query = r#"
            # Incoming client query with comments and extra spacing
            query   GetUser( $id : ID! ) {
              user( id: $id ) {
                # user fields
                id,
                name,
                posts(limit: 5) { id, title }
              }
            }
        "#;
        let opts = VerifyQueryOptions::default();
        let report = verify_query(
            &allowlist,
            &VerifyQueryRequest {
                query: Some(messy_query),
                hash: None,
                operation_name: None,
            },
            Some(&schema),
            &opts,
        );
        assert!(report.allowed, "expected ALLOW, got {:?}", report.reasons);
        assert_eq!(report.verdict, "ALLOW");
        assert!(report.in_allowlist);
        let metrics = report.metrics.as_ref().expect("metrics");
        assert_eq!(metrics.depth, 3);
        // user(1) + id(1) + name(1) + posts(1 + 5 * (id(1) + title(1)) = 11) = 14
        assert_eq!(metrics.complexity, 14);

        // 2. Hash-only lookup (both `sha256:...` and bare hex) must ALLOW!
        let persisted_key = manifest_map.keys().next().expect("key");
        let hash_report = verify_query(
            &allowlist,
            &VerifyQueryRequest {
                query: None,
                hash: Some(persisted_key),
                operation_name: None,
            },
            Some(&schema),
            &opts,
        );
        assert!(hash_report.allowed);
        assert_eq!(hash_report.metrics.as_ref().map(|m| m.depth), Some(3));
        assert_eq!(hash_report.metrics.as_ref().map(|m| m.complexity), Some(14));

        // 3. Budget violation (max_depth = 2, max_complexity = 10) must DENY even if allowlisted!
        let tight_opts = VerifyQueryOptions {
            max_depth: Some(2),
            max_complexity: Some(10),
            ..VerifyQueryOptions::default()
        };
        let denied = verify_query(
            &allowlist,
            &VerifyQueryRequest {
                query: Some(messy_query),
                hash: Some(persisted_key),
                operation_name: None,
            },
            Some(&schema),
            &tight_opts,
        );
        assert!(!denied.allowed);
        assert_eq!(denied.verdict, "DENY");
        assert!(denied.in_allowlist);
        assert!(denied
            .reasons
            .iter()
            .any(|r| r.code == "MAX_DEPTH_EXCEEDED"));
        assert!(denied
            .reasons
            .iter()
            .any(|r| r.code == "MAX_COMPLEXITY_EXCEEDED"));
    }

    #[test]
    fn denies_unlisted_query_and_tampered_hash_pair() {
        let mut map = BTreeMap::new();
        map.insert(
            "sha256:0000000000000000000000000000000000000000000000000000000000000001".to_string(),
            "query Allowed { viewer { id } }".to_string(),
        );
        let allowlist = PersistedAllowlist::from_map(&map);

        let unlisted = verify_query(
            &allowlist,
            &VerifyQueryRequest {
                query: Some("query Evil { users(first: 500) { id email } }"),
                hash: None,
                operation_name: None,
            },
            None,
            &VerifyQueryOptions {
                max_complexity: Some(100),
                ..VerifyQueryOptions::default()
            },
        );
        assert!(!unlisted.allowed);
        assert!(!unlisted.in_allowlist);
        assert!(unlisted
            .reasons
            .iter()
            .any(|r| r.code == "QUERY_NOT_IN_ALLOWLIST"));
        assert!(unlisted
            .reasons
            .iter()
            .any(|r| r.code == "MAX_COMPLEXITY_EXCEEDED"));

        // Tampered hash paired with an allowlisted query must DENY with HASH_QUERY_MISMATCH!
        let tampered = verify_query(
            &allowlist,
            &VerifyQueryRequest {
                query: Some("query Allowed { viewer { id } }"),
                hash: Some("ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff"),
                operation_name: None,
            },
            None,
            &VerifyQueryOptions::default(),
        );
        assert!(!tampered.allowed);
        assert!(tampered
            .reasons
            .iter()
            .any(|r| r.code == "HASH_QUERY_MISMATCH"));
    }
}
