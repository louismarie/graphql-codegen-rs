#![forbid(unsafe_code)]
//! `graphql_codegen-core`: a clean-room Rust implementation of GraphQL Code Generator's
//! `typescript` and `typescript-operations` plugins.
//!
//! Pipeline: [`parser`] (spec-compliant lexer + recursive-descent parser) -> [`schema`]
//! (merged + `lexicographicSortSchema`-sorted semantic schema) -> [`validate`] (document
//! validation) -> [`typescript`] / [`operations`] emitters -> [`assemble`] (the
//! `@graphql-codegen/core` output assembly: sorted `prepend` values, then plugin contents).
//!
//! The library never panics on any input: every failure is a typed [`CodegenError`], all
//! recursion is depth-bounded and selection-set resolution is work-bounded.

pub mod apollo_client_helpers;
pub mod ast;
pub mod audit;
pub mod cache;
pub mod client_preset;
pub mod compose;
pub mod config;
pub mod cost;
pub mod diff;
pub mod doctor;
pub mod document_nodes;
pub mod emit;
pub mod extract;
pub mod format;
pub mod fragment_matcher;
pub mod generic_sdk;
pub mod graphql_request;
pub mod introspection;
pub mod lexer;
pub mod mappers;
pub mod migrate_plan;
pub mod named_operations_object;
pub mod naming;
pub mod near_operation_file;
pub mod operations;
pub mod optimize;
pub mod parser;
pub mod react_apollo;
pub mod resolvers;
pub mod sarif;
pub mod schema;
pub mod schema_ast;
pub mod typed_document_node;
pub mod typescript;
pub mod validate;
pub mod verify_query;
pub mod vue_apollo;
pub mod watch_graph;

pub use audit::{
    audit_project, audit_schema_and_documents, AuditFinding, AuditOptions, AuditReport,
    AuditSeverity, AuditSummary, DEFAULT_MAX_SELECTION_DEPTH,
};
pub use cache::{sha1_hex, sha256_bytes, sha256_hex, write_if_changed, WriteOutcome, WriteStats};
pub use client_preset::{
    generate_client_preset, generate_document_hash, generate_persisted_query_manifest,
    normalize_and_print_document_node, ClientPresetConfig, ClientPresetOutput,
    PersistedDocumentsConfig, PersistedDocumentsMode,
};
pub use compose::{
    compose_subgraphs, ComposeOptions, ComposedEntitySummary, CompositionDiagnostic,
    CompositionReport, CompositionSeverity, CompositionSummary, SubgraphInput,
};
pub use config::{
    AddPlacement, AddPluginConfig, AvoidOptionals, AvoidOptionalsObject, CodegenConfig,
    DeclarationKind, DeclarationKindObject, DocumentMode, EnumValueScalar, EnumValuesConfig,
    EnumValuesEntry, InlineFragmentTypes, NamingConvention, NamingConventionMap, OrderedStringMap,
    ResolversNonOptionalTypename, ResolversNonOptionalTypenameObject, ScalarMapping,
    SkipDocumentsValidation, SkipDocumentsValidationObject,
};
pub use cost::{
    analyze_cost, analyze_project_cost, CostBudgets, CostHotspot, CostOptions, CostReport,
    CostSummary, CostViolation, OperationCostReport, DEFAULT_COST_LIST_SIZE,
    DEFAULT_COST_MAX_DEPTH, DEFAULT_MAX_ALIASES, DEFAULT_MAX_COST, MAX_COST_LIST_MULTIPLIER,
};
pub use diff::{
    diff_schemas, is_input_type_change_breaking, is_output_type_change_breaking, ChangeType,
    Criticality, SchemaChange, SchemaDiffReport,
};
pub use doctor::{
    diagnose_workspace, strip_jsonc, DoctorFinding, DoctorReport, DoctorSeverity, DoctorSummary,
    DoctorTargetInput, DoctorWorkspaceInput, TsConfigOptions,
};
pub use extract::{
    extract_documents, extract_from_js_ts, extract_from_vue, is_extractable_code_file, is_vue_file,
    ExtractedDocument, ExtractionResult, ExtractionWarning,
};
pub use format::{format_document, format_graphql};
pub use introspection::{
    fetch_introspection_json, fetch_introspection_schema, introspection_plugin, is_http_url,
    is_introspection_json, parse_introspection_json, schema_from_introspection_json,
    INTROSPECTION_QUERY,
};
pub use migrate_plan::{
    plan_project_migration, plan_schema_migration, ChangeImpact, MigrationPhase,
    MigrationPlanReport, MigrationPlanSummary, MigrationStep, OperationImpact, PhaseGroup,
};
pub use near_operation_file::{
    generate_near_operation_files, NearOperationFileConfig, NearOperationFileOutput,
};
pub use sarif::{
    audit_report_to_sarif, compose_report_to_sarif, cost_report_to_sarif, diff_report_to_sarif,
    diff_report_to_sarif_with_sources, migration_plan_to_sarif, normalize_sarif_uri,
    SarifArtifactLocation, SarifDriver, SarifLocation, SarifLog, SarifLogicalLocation,
    SarifMessage, SarifPhysicalLocation, SarifRegion, SarifReportingConfiguration, SarifResult,
    SarifRule, SarifRun, SarifTool, SARIF_SCHEMA_URI, SARIF_TOOL_INFORMATION_URI, SARIF_TOOL_NAME,
    SARIF_VERSION,
};
pub use schema::Schema;
pub use validate::{
    validate_documents, validate_documents_with_options, validate_project, validate_schema_sources,
    validate_sourced_documents, DiagnosticLocation, DiagnosticSeverity, SourcedDocument,
    ValidationDiagnostic, ValidationOptions, ValidationReport,
};
pub use verify_query::{
    verify_query, AllowlistEntry, PersistedAllowlist, QueryBudgets, QueryMetrics,
    VerifyDenialReason, VerifyQueryOptions, VerifyQueryReport, VerifyQueryRequest,
    DEFAULT_LIST_MULTIPLIER, DEFAULT_MAX_LIST_MULTIPLIER, DEFAULT_VERIFY_MAX_COMPLEXITY,
    DEFAULT_VERIFY_MAX_DEPTH,
};
pub use watch_graph::{IncrementalGraph, InvalidationResult};

use serde::{Deserialize, Serialize};
use std::collections::BTreeSet;
use thiserror::Error;

#[derive(Debug, Error, Clone, PartialEq, Eq)]
pub enum CodegenError {
    #[error("Syntax Error ({line}:{column}): {message}")]
    Syntax {
        line: usize,
        column: usize,
        message: String,
    },
    #[error("schema error: {0}")]
    Schema(String),
    #[error("GraphQL document validation failed: {0}")]
    Validation(String),
    #[error("invalid configuration: {0}")]
    Config(String),
    #[error("unsupported: {0}")]
    Unsupported(String),
    #[error("limit exceeded: {0}")]
    Limit(String),
    #[error("{source_name}: {error}")]
    InSource {
        source_name: String,
        error: Box<CodegenError>,
    },
}

/// A named GraphQL source (file path or virtual name) and its text.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Source {
    pub name: String,
    pub body: String,
}

impl Source {
    pub fn new(name: impl Into<String>, body: impl Into<String>) -> Self {
        Source {
            name: name.into(),
            body: body.into(),
        }
    }
}

/// Supported upstream plugins.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
pub enum Plugin {
    /// `@graphql-codegen/typescript`
    #[serde(rename = "typescript")]
    Typescript,
    /// `@graphql-codegen/typescript-operations`
    #[serde(rename = "typescript-operations")]
    TypescriptOperations,
    /// `@graphql-codegen/typed-document-node`
    #[serde(rename = "typed-document-node")]
    TypedDocumentNode,
    /// `@graphql-codegen/typescript-vue-apollo` (Vue 3 `@vue/apollo-composable` composables)
    #[serde(rename = "typescript-vue-apollo")]
    TypescriptVueApollo,
    /// `@graphql-codegen/typescript-react-apollo` (Apollo Client React hooks)
    #[serde(rename = "typescript-react-apollo")]
    TypescriptReactApollo,
    /// `@graphql-codegen/typescript-generic-sdk` (transport-agnostic typed GraphQL SDK)
    #[serde(rename = "typescript-generic-sdk")]
    TypescriptGenericSdk,
    /// `@graphql-codegen/typescript-graphql-request` (`graphql-request` typed GraphQL SDK)
    #[serde(rename = "typescript-graphql-request")]
    TypescriptGraphqlRequest,
    /// `@graphql-codegen/typescript-resolvers` (backend GraphQL server resolvers)
    #[serde(rename = "typescript-resolvers")]
    TypescriptResolvers,
    /// `@graphql-codegen/fragment-matcher` (Apollo Client `possibleTypes` map)
    #[serde(rename = "fragment-matcher")]
    FragmentMatcher,
    /// `@graphql-codegen/schema-ast` (merged GraphQL SDL printer)
    #[serde(rename = "schema-ast")]
    SchemaAst,
    /// `@graphql-codegen/introspection` (GraphQL Introspection JSON emitter)
    #[serde(rename = "introspection")]
    Introspection,
    /// `@graphql-codegen/named-operations-object` (typed map of named operations & fragments)
    #[serde(rename = "named-operations-object")]
    NamedOperationsObject,
    /// `@graphql-codegen/typescript-apollo-client-helpers` (Apollo Client 3+ `TypedTypePolicies`)
    #[serde(rename = "typescript-apollo-client-helpers")]
    TypescriptApolloClientHelpers,
    /// `@graphql-codegen/typescript-document-nodes` (`gql`-tagged `DocumentNode` constants)
    #[serde(rename = "typescript-document-nodes")]
    TypescriptDocumentNodes,
    /// `@graphql-codegen/add`
    #[serde(rename = "add")]
    Add(AddPluginConfig),
}

impl Plugin {
    pub fn from_name(name: &str) -> Result<Plugin, CodegenError> {
        match name {
            "typescript" | "@graphql-codegen/typescript" => Ok(Plugin::Typescript),
            "typescript-operations" | "@graphql-codegen/typescript-operations" => {
                Ok(Plugin::TypescriptOperations)
            }
            "typed-document-node" | "@graphql-codegen/typed-document-node" => {
                Ok(Plugin::TypedDocumentNode)
            }
            "typescript-vue-apollo" | "@graphql-codegen/typescript-vue-apollo" => {
                Ok(Plugin::TypescriptVueApollo)
            }
            "typescript-react-apollo" | "@graphql-codegen/typescript-react-apollo" => {
                Ok(Plugin::TypescriptReactApollo)
            }
            "typescript-generic-sdk" | "@graphql-codegen/typescript-generic-sdk" => {
                Ok(Plugin::TypescriptGenericSdk)
            }
            "typescript-graphql-request" | "@graphql-codegen/typescript-graphql-request" => {
                Ok(Plugin::TypescriptGraphqlRequest)
            }
            "typescript-resolvers" | "@graphql-codegen/typescript-resolvers" => {
                Ok(Plugin::TypescriptResolvers)
            }
            "fragment-matcher" | "@graphql-codegen/fragment-matcher" => Ok(Plugin::FragmentMatcher),
            "schema-ast" | "@graphql-codegen/schema-ast" => Ok(Plugin::SchemaAst),
            "introspection" | "@graphql-codegen/introspection" => Ok(Plugin::Introspection),
            "named-operations-object" | "@graphql-codegen/named-operations-object" => {
                Ok(Plugin::NamedOperationsObject)
            }
            "typescript-apollo-client-helpers"
            | "@graphql-codegen/typescript-apollo-client-helpers" => {
                Ok(Plugin::TypescriptApolloClientHelpers)
            }
            "typescript-document-nodes" | "@graphql-codegen/typescript-document-nodes" => {
                Ok(Plugin::TypescriptDocumentNodes)
            }
            "add" | "@graphql-codegen/add" => Err(CodegenError::Config(
                "plugin \"add\" requires configuration with `content` (e.g. `{ add: { content: \"/* eslint-disable */\" } }`)"
                    .into(),
            )),
            other => Err(CodegenError::Unsupported(format!(
                "plugin \"{other}\" (supported: typescript, typescript-operations, typed-document-node, typescript-generic-sdk, typescript-graphql-request, typescript-resolvers, fragment-matcher, schema-ast, introspection, named-operations-object, typescript-apollo-client-helpers, typescript-document-nodes, typescript-vue-apollo, typescript-react-apollo, add)"
            ))),
        }
    }

    pub fn from_name_with_config(
        name: &str,
        config: &serde_json::Value,
    ) -> Result<Plugin, CodegenError> {
        match name {
            "add" | "@graphql-codegen/add" => Ok(Plugin::Add(AddPluginConfig::from_value(config)?)),
            other => Plugin::from_name(other),
        }
    }

    pub fn name(&self) -> &'static str {
        match self {
            Plugin::Typescript => "typescript",
            Plugin::TypescriptOperations => "typescript-operations",
            Plugin::TypedDocumentNode => "typed-document-node",
            Plugin::TypescriptVueApollo => "typescript-vue-apollo",
            Plugin::TypescriptReactApollo => "typescript-react-apollo",
            Plugin::TypescriptGenericSdk => "typescript-generic-sdk",
            Plugin::TypescriptGraphqlRequest => "typescript-graphql-request",
            Plugin::TypescriptResolvers => "typescript-resolvers",
            Plugin::FragmentMatcher => "fragment-matcher",
            Plugin::SchemaAst => "schema-ast",
            Plugin::Introspection => "introspection",
            Plugin::NamedOperationsObject => "named-operations-object",
            Plugin::TypescriptApolloClientHelpers => "typescript-apollo-client-helpers",
            Plugin::TypescriptDocumentNodes => "typescript-document-nodes",
            Plugin::Add(_) => "add",
        }
    }
}

/// Output of a single plugin (`prepend` lines are hoisted and sorted by [`assemble`]; `append`
/// lines are emitted after all plugin `content` blocks).
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct PluginOutput {
    pub prepend: Vec<String>,
    pub content: String,
    pub append: Vec<String>,
}

/// Everything needed to produce one generated file.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct CodegenRequest {
    pub schema: Vec<Source>,
    pub documents: Vec<Source>,
    pub plugins: Vec<Plugin>,
    pub config: CodegenConfig,
}

fn in_source(name: &str, error: CodegenError) -> CodegenError {
    CodegenError::InSource {
        source_name: name.to_string(),
        error: Box::new(error),
    }
}

pub(crate) fn is_blank(body: &str) -> bool {
    let mut lexer = lexer::Lexer::new(body);
    matches!(
        lexer.next_token(),
        Ok(lexer::Token {
            kind: lexer::TokenKind::Eof,
            ..
        })
    )
}

/// Parses and builds the schema from SDL and/or Introspection JSON sources.
pub fn build_schema(sources: &[Source]) -> Result<Schema, CodegenError> {
    let mut docs = Vec::with_capacity(sources.len());
    for s in sources {
        if introspection::is_introspection_json(&s.name, &s.body) {
            docs.push(
                introspection::parse_introspection_json(&s.body)
                    .map_err(|e| in_source(&s.name, e))?,
            );
            continue;
        }
        if is_blank(&s.body) {
            continue;
        }
        docs.push(parser::parse_document(&s.body).map_err(|e| in_source(&s.name, e))?);
    }
    if docs.is_empty() {
        return Err(CodegenError::Schema(
            "no type definitions found in schema sources".into(),
        ));
    }
    Schema::build(&docs)
}

pub(crate) struct ParsedSourceItem {
    pub source_name: String,
    pub docs: Vec<(String, ast::Document)>,
    pub warnings: Vec<ExtractionWarning>,
}

pub(crate) fn extract_and_parse_one(s: &Source) -> Result<ParsedSourceItem, CodegenError> {
    let mut docs = Vec::new();
    let mut warnings = Vec::new();
    if extract::is_extractable_code_file(&s.name) {
        let mut extracted = extract::extract_documents(&s.name, &s.body);
        warnings.append(&mut extracted.warnings);
        for item in extracted.documents {
            if is_blank(&item.body) {
                continue;
            }
            let parsed = parser::parse_document_with_offset(&item.body, item.line, item.column)
                .map_err(|e| in_source(&item.source_name, e))?;
            docs.push((item.raw_sdl, parsed));
        }
    } else if !is_blank(&s.body) {
        let parsed = parser::parse_document(&s.body).map_err(|e| in_source(&s.name, e))?;
        // `@graphql-tools/graphql-file-loader` sources carry no `rawSDL`; `@graphql-tools/load`
        // fills it with the printed document (comments and formatting are not preserved).
        docs.push((ast::print_executable_document(&parsed), parsed));
    }
    Ok(ParsedSourceItem {
        source_name: s.name.clone(),
        docs,
        warnings,
    })
}

/// Extracts and parses a pre-sorted slice of sources, automatically parallelizing across CPU
/// cores using `std::thread::scope` for larger monorepo batches while preserving exact
/// deterministic input order.
pub(crate) fn extract_and_parse_sources_parallel(
    sorted: &[&Source],
) -> Result<Vec<ParsedSourceItem>, CodegenError> {
    const PARALLEL_THRESHOLD: usize = 16;
    let threads = std::thread::available_parallelism()
        .map(|n| n.get())
        .unwrap_or(1)
        .min(sorted.len());

    if sorted.len() < PARALLEL_THRESHOLD || threads <= 1 {
        let mut out = Vec::with_capacity(sorted.len());
        for s in sorted {
            out.push(extract_and_parse_one(s)?);
        }
        return Ok(out);
    }

    let chunk_size = sorted.len().div_ceil(threads);
    let chunk_results: Vec<Result<Vec<ParsedSourceItem>, CodegenError>> =
        std::thread::scope(|scope| {
            let handles: Vec<_> = sorted
                .chunks(chunk_size)
                .map(|chunk| {
                    scope.spawn(move || {
                        let mut local = Vec::with_capacity(chunk.len());
                        for s in chunk {
                            local.push(extract_and_parse_one(s)?);
                        }
                        Ok(local)
                    })
                })
                .collect();
            handles
                .into_iter()
                .map(|h| match h.join() {
                    Ok(res) => res,
                    Err(_) => Err(CodegenError::Limit(
                        "parallel document extraction worker terminated unexpectedly".into(),
                    )),
                })
                .collect()
        });

    let mut out = Vec::with_capacity(sorted.len());
    for chunk_res in chunk_results {
        out.extend(chunk_res?);
    }
    Ok(out)
}

/// Parses executable documents. Sources are processed sorted by name (upstream sorts loaded
/// document files by location); blank files are ignored. Code files (`.ts`, `.tsx`, `.js`,
/// `.jsx`, `.vue`) are automatically scanned for embedded GraphQL template literals in parallel.
pub fn parse_documents(sources: &[Source]) -> Result<Vec<ast::Document>, CodegenError> {
    let (docs, _warnings) = parse_documents_with_warnings(sources)?;
    Ok(docs)
}

/// Same as [`parse_documents`], also returning any non-fatal extraction warnings (such as
/// skipped dynamic `${...}` template interpolations in `.ts`/`.tsx`/`.vue` files).
pub fn parse_documents_with_warnings(
    sources: &[Source],
) -> Result<(Vec<ast::Document>, Vec<ExtractionWarning>), CodegenError> {
    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));
    let items = extract_and_parse_sources_parallel(&sorted)?;
    let mut docs = Vec::with_capacity(items.len());
    let mut warnings = Vec::new();
    for item in items {
        warnings.extend(item.warnings);
        for (_, doc) in item.docs {
            docs.push(doc);
        }
    }
    Ok((docs, warnings))
}

/// Owned `(source_name, parsed_document)` pairs plus any non-fatal extraction warnings.
pub type ParsedSourcedDocuments = (Vec<(String, ast::Document)>, Vec<ExtractionWarning>);

/// Same as [`parse_documents_with_warnings`], retaining each document's source file path
/// for accurate `file:line:col` validation diagnostics.
pub fn parse_sourced_documents_with_warnings(
    sources: &[Source],
) -> Result<ParsedSourcedDocuments, CodegenError> {
    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));
    let items = extract_and_parse_sources_parallel(&sorted)?;
    let mut docs = Vec::with_capacity(items.len());
    let mut warnings = Vec::new();
    for item in items {
        warnings.extend(item.warnings);
        for (_, doc) in item.docs {
            docs.push((item.source_name.clone(), doc));
        }
    }
    Ok((docs, warnings))
}

/// `@graphql-codegen/core` output assembly: unique `prepend` values (comments first, then
/// `package`, then `import`, then everything else; stable), followed by plugin contents,
/// followed by unique `append` values.
pub fn assemble(outputs: &[PluginOutput]) -> String {
    fn rank(value: &str) -> u8 {
        if value.starts_with("/*")
            || value.starts_with("//")
            || value.starts_with(" *")
            || value.starts_with("*/")
        {
            0
        } else if value.starts_with("package") {
            1
        } else if value.starts_with("import") {
            2
        } else {
            3
        }
    }
    let mut prepend: Vec<&str> = Vec::new();
    for o in outputs {
        for p in &o.prepend {
            if !p.is_empty() && !prepend.contains(&p.as_str()) {
                prepend.push(p);
            }
        }
    }
    prepend.sort_by_key(|p| rank(p));
    let mut parts: Vec<&str> = prepend;
    for o in outputs {
        if !o.content.is_empty() {
            parts.push(&o.content);
        }
    }
    let mut append: Vec<&str> = Vec::new();
    for o in outputs {
        for a in &o.append {
            if !a.is_empty() && !append.contains(&a.as_str()) {
                append.push(a);
            }
        }
    }
    parts.extend(append);
    parts.join("\n")
}

pub(crate) fn add_plugin(add_cfg: &AddPluginConfig) -> Result<PluginOutput, CodegenError> {
    if add_cfg.content.is_empty() {
        return Err(CodegenError::Config(
            "Configuration provided for 'add' plugin is invalid: \"content\" is missing!".into(),
        ));
    }
    Ok(match add_cfg.placement {
        AddPlacement::Prepend => PluginOutput {
            prepend: add_cfg.content.clone(),
            content: String::new(),
            append: Vec::new(),
        },
        AddPlacement::Content => PluginOutput {
            prepend: Vec::new(),
            content: add_cfg.content.join("\n"),
            append: Vec::new(),
        },
        AddPlacement::Append => PluginOutput {
            prepend: Vec::new(),
            content: String::new(),
            append: add_cfg.content.clone(),
        },
    })
}

/// Runs the given plugins against an already-built schema and parsed documents.
pub fn generate_with(
    schema: &Schema,
    documents: &[ast::Document],
    plugins: &[Plugin],
    config: &CodegenConfig,
) -> Result<String, CodegenError> {
    generate_with_output_path(schema, documents, plugins, config, None)
}

/// Runs the given plugins with an optional target output file path (used by extension-sensitive
/// plugins such as `fragment-matcher` for `.json` / `.ts` / `.js`).
pub fn generate_with_output_path(
    schema: &Schema,
    documents: &[ast::Document],
    plugins: &[Plugin],
    config: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<String, CodegenError> {
    config.validate()?;
    let injected_schema;
    let effective_schema = if config.federation
        && !config.disable_federation_directive_and_scalar_injection
        && !schema.has_federation_spec()
    {
        injected_schema = schema.with_federation_spec()?;
        &injected_schema
    } else {
        schema
    };
    if !documents.is_empty() {
        let val_opts =
            validate::ValidationOptions::for_codegen(config.skip_documents_validation.as_ref());
        validate::validate_documents_with_options(effective_schema, documents, &val_opts)?;
    }
    let has_tdn = plugins.contains(&Plugin::TypedDocumentNode);
    let mut outputs = Vec::with_capacity(plugins.len());
    for plugin in plugins {
        outputs.push(match plugin {
            Plugin::Typescript => {
                typescript::typescript_plugin_with_documents(effective_schema, documents, config)?
            }
            Plugin::TypescriptOperations => {
                operations::operations_plugin(effective_schema, documents, config)?
            }
            Plugin::TypedDocumentNode => typed_document_node::typed_document_node_plugin(
                effective_schema,
                documents,
                config,
            )?,
            Plugin::TypescriptVueApollo => {
                vue_apollo::vue_apollo_plugin(effective_schema, documents, config, !has_tdn)?
            }
            Plugin::TypescriptReactApollo => {
                react_apollo::react_apollo_plugin(effective_schema, documents, config, !has_tdn)?
            }
            Plugin::TypescriptGenericSdk => {
                generic_sdk::generic_sdk_plugin(effective_schema, documents, config, output_path)?
            }
            Plugin::TypescriptGraphqlRequest => graphql_request::graphql_request_plugin(
                effective_schema,
                documents,
                config,
                output_path,
            )?,
            Plugin::TypescriptResolvers => resolvers::resolvers_plugin(effective_schema, config)?,
            Plugin::FragmentMatcher => {
                fragment_matcher::fragment_matcher_plugin(effective_schema, config, output_path)?
            }
            Plugin::SchemaAst => schema_ast::schema_ast_plugin(
                effective_schema,
                config,
                output_path,
                plugins.len() == 1,
            )?,
            Plugin::Introspection => {
                introspection::introspection_plugin(effective_schema, config, output_path)?
            }
            Plugin::NamedOperationsObject => {
                named_operations_object::named_operations_object_plugin(documents, config)?
            }
            Plugin::TypescriptApolloClientHelpers => {
                apollo_client_helpers::apollo_client_helpers_plugin(
                    effective_schema,
                    config,
                    output_path,
                )?
            }
            Plugin::TypescriptDocumentNodes => document_nodes::document_nodes_plugin(
                effective_schema,
                documents,
                config,
                output_path,
            )?,
            Plugin::Add(add_cfg) => add_plugin(add_cfg)?,
        });
    }
    Ok(assemble(&outputs))
}

/// One-shot generation: parse schema + documents and run the plugins.
pub fn generate(request: &CodegenRequest) -> Result<String, CodegenError> {
    let schema = build_schema(&request.schema)?;
    let documents = parse_documents(&request.documents)?;
    generate_with(&schema, &documents, &request.plugins, &request.config)
}

/// Top-level TypeScript declaration names (exported or local) found in generated code.
/// Used for structural symbol-set comparisons between implementations.
pub fn declared_symbols(ts: &str) -> BTreeSet<String> {
    let mut out = BTreeSet::new();
    for line in ts.lines() {
        let rest = line
            .strip_prefix("export ")
            .unwrap_or(line)
            .trim_start_matches("declare ");
        let rest = rest
            .strip_prefix("type ")
            .or_else(|| rest.strip_prefix("enum "))
            .or_else(|| rest.strip_prefix("const enum "))
            .or_else(|| rest.strip_prefix("const "))
            .or_else(|| rest.strip_prefix("interface "));
        if let Some(rest) = rest {
            let name: String = rest
                .chars()
                .take_while(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '$')
                .collect();
            if !name.is_empty() {
                out.insert(name);
            }
        }
    }
    out
}
