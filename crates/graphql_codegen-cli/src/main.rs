#![forbid(unsafe_code)]

mod glob;
mod init;
mod ts_config;
mod yaml;

use clap::{Args, Parser, Subcommand};
use graphql_codegen_core::{
    analyze_project_cost, audit_project, audit_report_to_sarif, build_schema,
    compose_report_to_sarif, compose_subgraphs, cost_report_to_sarif, diagnose_workspace,
    diff_report_to_sarif_with_sources, diff_schemas, fetch_introspection_json, format_graphql,
    generate_client_preset, generate_near_operation_files, generate_persisted_query_manifest,
    generate_with_output_path, is_http_url, migration_plan_to_sarif,
    parse_sourced_documents_with_warnings, plan_project_migration, validate_project,
    validate_sourced_documents, verify_query, write_if_changed, AddPluginConfig, AuditOptions,
    AuditReport, AvoidOptionals, ClientPresetConfig, CodegenConfig, ComposeOptions, CostOptions,
    DoctorTargetInput, DoctorWorkspaceInput, DocumentMode, IncrementalGraph, NamingConvention,
    NearOperationFileConfig, PersistedAllowlist, PersistedDocumentsConfig, PersistedDocumentsMode,
    Plugin, ScalarMapping, SchemaDiffReport, SkipDocumentsValidation, Source, SourcedDocument,
    SubgraphInput, TsConfigOptions, ValidationOptions, ValidationReport, VerifyQueryOptions,
    VerifyQueryRequest, WriteOutcome, WriteStats, DEFAULT_COST_LIST_SIZE, DEFAULT_COST_MAX_DEPTH,
    DEFAULT_LIST_MULTIPLIER, DEFAULT_MAX_ALIASES, DEFAULT_MAX_COST, DEFAULT_MAX_SELECTION_DEPTH,
    DEFAULT_VERIFY_MAX_COMPLEXITY, DEFAULT_VERIFY_MAX_DEPTH,
};
use serde_json::Value;
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::{Component, Path, PathBuf};
use std::process::{Command as ProcessCommand, ExitCode};
use std::thread;
use std::time::{Duration, Instant, UNIX_EPOCH};

#[derive(Debug, Parser)]
#[command(
    name = "graphql-codegen-rs",
    version,
    about = "Drop-in Rust reimplementation of GraphQL Code Generator for TypeScript, Vue, and React monorepos."
)]
struct Cli {
    /// Print target upstream compatibility info
    #[arg(long)]
    info: bool,

    #[command(subcommand)]
    command: Option<Command>,

    #[command(flatten)]
    direct: GenerateArgs,
}

#[derive(Debug, Subcommand)]
enum Command {
    /// Generate TypeScript types/operations/presets from GraphQL schema and documents
    Generate(Box<GenerateArgs>),
    /// Validate GraphQL schemas and documents against the GraphQL spec with file:line:col diagnostics
    Validate(ValidateArgs),
    /// Detect BREAKING, DANGEROUS, and SAFE changes between two GraphQL schemas (SDL or introspection JSON)
    Diff(DiffArgs),
    /// Auto-discover GraphQL schemas and operations and scaffold a codegen.yml or codegen.ts config
    Init(InitArgs),
    /// Generate a deterministic Apollo/Relay-compatible Automatic Persisted Queries (APQ) JSON manifest
    Manifest(ManifestArgs),
    /// Canonically format GraphQL SDL and executable documents (`--check` exits non-zero on drift)
    Fmt(FmtArgs),
    /// Audit GraphQL schemas & operations for unused fragments, deprecated usages, deep selections, and unmapped scalars
    Audit(AuditArgs),
    /// Inspect codegen.ts/codegen.yml, tsconfig.json, and schema/document globs for migration and production pitfalls
    Doctor(DoctorArgs),
    /// Compose multiple Apollo Federation v2 subgraph SDLs into a unified deterministic supergraph/API schema with conflict validation
    Compose(ComposeArgs),
    /// Verify an incoming GraphQL operation or SHA-256 hash against a persisted-operations manifest allowlist with depth & complexity budgets
    #[command(name = "verify-query")]
    VerifyQuery(VerifyQueryArgs),
    /// Compute deterministic worst-case static query cost/@listSize complexity & alias-bombing budgets across workspace operations
    Cost(CostArgs),
    /// Map breaking/dangerous schema changes to exact client operations (file:line:col) and emit a phased Expand -> Dual-Support -> Deprecate -> Contract migration plan
    #[command(name = "migrate-plan")]
    MigratePlan(MigratePlanArgs),
}

#[derive(Debug, Clone, Args)]
struct CostArgs {
    /// Optional path to a codegen.yml / codegen.yaml / codegen.json / codegen.ts / codegen.js configuration file
    config: Option<PathBuf>,

    /// Optional `--config` alias for the configuration file path
    #[arg(short, long = "config", conflicts_with = "config")]
    config_flag: Option<PathBuf>,

    /// GraphQL schema file path(s), glob pattern(s), introspection JSON, or HTTP/HTTPS endpoint URL(s)
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// GraphQL documents file path(s) or glob pattern(s) (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// Maximum allowed worst-case static operation cost (`0` disables cost cap)
    #[arg(long, default_value_t = DEFAULT_MAX_COST)]
    max_cost: u64,

    /// Maximum allowed selection nesting depth (`0` disables depth cap)
    #[arg(long, default_value_t = DEFAULT_COST_MAX_DEPTH)]
    max_depth: usize,

    /// Maximum allowed field alias count to block alias-bombing DoS (`0` disables alias cap)
    #[arg(long, default_value_t = DEFAULT_MAX_ALIASES)]
    max_aliases: usize,

    /// Default base cost for scalar/enum leaf fields without `@cost`
    #[arg(long, default_value_t = 1)]
    scalar_cost: u64,

    /// Default base cost for composite/object fields without `@cost`
    #[arg(long, default_value_t = 1)]
    object_cost: u64,

    /// Default assumed list size for unsized list fields without `@listSize`
    #[arg(long, default_value_t = DEFAULT_COST_LIST_SIZE)]
    default_list_size: u64,

    /// Custom per-field base cost override (`Type.field=COST` or `field=COST`, repeatable)
    #[arg(long = "field-cost", value_name = "FIELD=COST")]
    field_costs: Vec<String>,

    /// Optional output path for the report (`-` or omitted writes to stdout)
    #[arg(short, long)]
    output: Option<PathBuf>,

    /// Emit machine-readable JSON cost report to stdout (shorthand for `--format json`)
    #[arg(long)]
    json: bool,

    /// Output format (`text`, `json`, or `sarif` for OASIS SARIF 2.1.0 CI code-scanning)
    #[arg(long, default_value = "text")]
    format: String,

    /// Allow schema/document/output paths outside the current working directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress human-readable output (exit code and JSON/SARIF stdout still apply)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Args)]
struct MigratePlanArgs {
    /// Old/baseline GraphQL schema (SDL file, glob pattern, introspection JSON, or HTTP/HTTPS URL)
    old_schema: String,

    /// New/candidate GraphQL schema (SDL file, glob pattern, introspection JSON, or HTTP/HTTPS URL)
    new_schema: String,

    /// GraphQL documents file path(s) or glob pattern(s) (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// Optional codegen.yml / codegen.ts config file from which to auto-discover workspace document globs
    #[arg(short, long = "config")]
    config: Option<PathBuf>,

    /// Optional output path for the migration plan (`-` or omitted writes to stdout)
    #[arg(short, long)]
    output: Option<PathBuf>,

    /// Emit machine-readable JSON migration plan (shorthand for `--format json`)
    #[arg(long)]
    json: bool,

    /// Output format (`text`, `markdown`, `json`, or `sarif` for OASIS SARIF 2.1.0 PR annotations)
    #[arg(long, default_value = "text")]
    format: String,

    /// Exit with code 1 if any breaking or dangerous change impacts at least one workspace operation
    #[arg(long)]
    fail_on_impact: bool,

    /// Exit with code 1 if any breaking schema change is detected (even with 0 scanned callers)
    #[arg(long)]
    fail_on_breaking: bool,

    /// Exit with code 1 if any dangerous schema change is detected
    #[arg(long)]
    fail_on_dangerous: bool,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// Allow schema/document/output paths outside the current working directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress human-readable output (exit code and JSON/SARIF/Markdown stdout still apply)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Args)]
struct ComposeArgs {
    /// Subgraph SDL file path(s), glob pattern(s), or `name=path` mappings (e.g. `users=subgraphs/users.graphql`)
    #[arg(required = true)]
    subgraphs: Vec<String>,

    /// Optional output path for the composed SDL (`-` writes to stdout; defaults to stdout for `--format sdl`)
    #[arg(short, long)]
    output: Option<PathBuf>,

    /// Emit machine-readable JSON composition report to stdout (shorthand for `--format json`)
    #[arg(long)]
    json: bool,

    /// Output format (`sdl`, `json`, or `sarif` for OASIS SARIF 2.1.0 CI code-scanning)
    #[arg(long, default_value = "sdl")]
    format: String,

    /// Emit Federation supergraph SDL with `@join__graph`/`@join__type`/`@join__field` directives instead of stripped public API SDL
    #[arg(long)]
    supergraph: bool,

    /// Retain `@inaccessible` types, fields, arguments, input fields, and enum values in the composed SDL
    #[arg(long)]
    keep_inaccessible: bool,

    /// Retain Federation v2 internal directives (`@key`, `@shareable`, etc.) in the composed public API SDL
    #[arg(long)]
    keep_federation_directives: bool,

    /// Exit with non-zero status on composition warnings as well as errors
    #[arg(long)]
    strict: bool,

    /// Allow subgraph or output paths outside the current working directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress human-readable status messages (exit code and stdout output still apply)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Args)]
struct VerifyQueryArgs {
    /// Path to a persisted-operations / APQ JSON manifest (`manifest.json` or `persisted-documents.json`)
    #[arg(short, long)]
    manifest: PathBuf,

    /// Incoming GraphQL operation document string
    #[arg(short, long, conflicts_with_all = ["query_file", "stdin"])]
    query: Option<String>,

    /// Path to a GraphQL file containing the incoming operation document
    #[arg(short = 'f', long = "query-file", conflicts_with_all = ["query", "stdin"])]
    query_file: Option<PathBuf>,

    /// Read incoming GraphQL operation document from stdin
    #[arg(long, conflicts_with_all = ["query", "query_file"])]
    stdin: bool,

    /// Incoming SHA-256 (or SHA-1) persisted query hash (`sha256:<hex>` or bare hex digest)
    #[arg(long)]
    hash: Option<String>,

    /// Target operation name when the GraphQL document contains multiple operations
    #[arg(long)]
    operation_name: Option<String>,

    /// Optional GraphQL schema file path(s) or glob pattern(s) for schema-aware list complexity & validation
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// Also validate the incoming operation against `--schema`
    #[arg(long)]
    validate: bool,

    /// Maximum allowed selection nesting depth (`0` disables depth cap)
    #[arg(long, default_value_t = DEFAULT_VERIFY_MAX_DEPTH)]
    max_depth: usize,

    /// Maximum allowed query complexity budget (`0` disables complexity cap)
    #[arg(long, default_value_t = DEFAULT_VERIFY_MAX_COMPLEXITY)]
    max_complexity: usize,

    /// Optional maximum allowed field alias count budget
    #[arg(long)]
    max_aliases: Option<usize>,

    /// Base complexity cost per scalar/leaf field
    #[arg(long, default_value_t = 1)]
    scalar_cost: usize,

    /// Base complexity cost per composite/object field
    #[arg(long, default_value_t = 1)]
    object_cost: usize,

    /// Default multiplier applied to schema list fields without an explicit pagination argument
    #[arg(long, default_value_t = DEFAULT_LIST_MULTIPLIER)]
    default_list_multiplier: usize,

    /// Custom per-field base cost override (`Type.field=COST` or `field=COST`, repeatable)
    #[arg(long = "field-cost", value_name = "FIELD=COST")]
    field_costs: Vec<String>,

    /// Emit machine-readable JSON verdict (`VerifyQueryReport`) to stdout
    #[arg(long)]
    json: bool,

    /// Allow manifest, query, or schema paths outside the current working directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress human-readable output (exit code and `--json` stdout still apply)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Default, Args)]
struct DoctorArgs {
    /// Optional path to a codegen.ts / codegen.yml / codegen.yaml / codegen.json / codegen.js configuration file
    config: Option<PathBuf>,

    /// Optional `--config` alias for the configuration file path
    #[arg(short, long = "config", conflicts_with = "config")]
    config_flag: Option<PathBuf>,

    /// Workspace root directory used to auto-discover codegen config and `tsconfig.json` (default: `.`)
    #[arg(long, default_value = ".")]
    dir: PathBuf,

    /// Explicit path to `tsconfig.json` (auto-discovered near config / workspace root when omitted)
    #[arg(long)]
    tsconfig: Option<PathBuf>,

    /// Emit machine-readable JSON diagnostics report to stdout
    #[arg(long)]
    json: bool,

    /// Exit with non-zero status if any finding (including warnings) is detected (default: non-zero on errors only)
    #[arg(long)]
    strict: bool,

    /// Allow schema/document paths outside the project root directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress human-readable CLI output (exit code and `--json` stdout still apply)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Default, Args)]
struct FmtArgs {
    /// GraphQL file path(s) or glob pattern(s) to format (defaults to `**/*.graphql` and `**/*.gql`)
    paths: Vec<String>,

    /// Check if files are canonically formatted without modifying them (exits non-zero on drift)
    #[arg(long)]
    check: bool,

    /// Read GraphQL source from stdin and write formatted output to stdout
    #[arg(long)]
    stdin: bool,

    /// Allow formatting paths outside the current working directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress all non-error CLI output
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Args)]
struct AuditArgs {
    /// Optional path to a codegen.yml / codegen.yaml / codegen.json / codegen.ts / codegen.js configuration file
    config: Option<PathBuf>,

    /// Optional `--config` alias for the configuration file path
    #[arg(short, long = "config", conflicts_with = "config")]
    config_flag: Option<PathBuf>,

    /// GraphQL schema file path(s), glob pattern(s), introspection JSON, or HTTP/HTTPS endpoint URL(s)
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// GraphQL documents file path(s) or glob pattern(s) (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// Mapped custom scalar(s) (`Name=Type` or `Name`, repeatable) treated as mapped when auditing without a config file
    #[arg(long = "scalar", value_name = "NAME=TYPE")]
    scalars: Vec<String>,

    /// Maximum allowed selection depth before flagging `ExcessiveSelectionDepth`
    #[arg(long, default_value_t = DEFAULT_MAX_SELECTION_DEPTH)]
    max_depth: usize,

    /// Emit machine-readable JSON audit report to stdout (shorthand for `--format json`)
    #[arg(long)]
    json: bool,

    /// Output format (`text`, `json`, or `sarif` for OASIS SARIF 2.1.0 CI code-scanning)
    #[arg(long, default_value = "text")]
    format: String,

    /// Exit with non-zero status if any hygiene finding is detected (useful for CI gates)
    #[arg(long, alias = "fail-on-findings")]
    strict: bool,

    /// Allow schema/document paths outside the project root directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress human-readable CLI output (exit code and `--json` stdout still apply)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Args)]
struct InitArgs {
    /// Workspace directory to scan and write the generated config file into (default: `.`)
    #[arg(long, default_value = ".")]
    dir: PathBuf,

    /// Output config format (`yml` or `ts`)
    #[arg(long, default_value = "yml")]
    format: String,

    /// Target codegen preset/profile (`client`, `near-operation-file`, or `resolvers`)
    #[arg(long, default_value = "client")]
    preset: String,

    /// Optional custom output filename relative to `--dir` (default: `codegen.yml` or `codegen.ts`)
    #[arg(short, long)]
    output: Option<PathBuf>,

    /// Overwrite an existing config file if present
    #[arg(long)]
    force: bool,

    /// Allow writing the scaffolded config outside `--dir`
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress all CLI output
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Args)]
struct ManifestArgs {
    /// Path to a codegen.yml / codegen.yaml / codegen.json / codegen.ts / codegen.js configuration file
    config: Option<PathBuf>,

    /// Optional `--config` alias for the configuration file path
    #[arg(short, long = "config", conflicts_with = "config")]
    config_flag: Option<PathBuf>,

    /// Output path for the persisted query JSON manifest (use `-` for stdout)
    #[arg(short, long)]
    output: PathBuf,

    /// Hash algorithm for persisted document IDs (`sha256` or `sha1`)
    #[arg(long, default_value = "sha256")]
    alg: String,

    /// Emit raw hex digest without `sha256:` prefix (for servers expecting bare Apollo APQ hex hashes)
    #[arg(long)]
    raw_hash: bool,

    /// Optional GraphQL schema file path(s), glob(s), or URL(s) (used when no config file is provided)
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// Optional GraphQL document path(s) or glob(s) (used when no config file is provided)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// Allow config/document/output paths outside the project root directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress all non-error CLI output
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Default, Args)]
struct DiffArgs {
    /// Old/baseline GraphQL schema (SDL file, glob pattern, introspection JSON, or HTTP/HTTPS URL)
    old_schema: String,

    /// New/candidate GraphQL schema (SDL file, glob pattern, introspection JSON, or HTTP/HTTPS URL)
    new_schema: String,

    /// Emit machine-readable JSON diff report to stdout (shorthand for `--format json`)
    #[arg(long)]
    json: bool,

    /// Output format (`text`, `json`, or `sarif` for OASIS SARIF 2.1.0 CI code-scanning)
    #[arg(long, default_value = "text")]
    format: String,

    /// Also exit with code 1 when DANGEROUS changes are detected
    #[arg(long)]
    fail_on_dangerous: bool,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// Allow schema paths/globs outside the current working directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress all CLI output (exit code still reflects breaking-change gate)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Default, Args)]
struct ValidateArgs {
    /// Path to a codegen.yml / codegen.yaml / codegen.json / codegen.ts / codegen.js configuration file
    #[arg(short, long)]
    config: Option<PathBuf>,

    /// GraphQL schema file path(s), glob pattern(s), introspection JSON, or HTTP/HTTPS endpoint URL(s)
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// GraphQL documents file path(s) or glob pattern(s) (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// Do not fail on unused fragments (`NoUnusedFragments`)
    #[arg(long)]
    allow_unused_fragments: bool,

    /// Do not fail on unused variables (`NoUnusedVariables`)
    #[arg(long)]
    allow_unused_variables: bool,

    /// Output format (`text` or `json`)
    #[arg(long, default_value = "text")]
    format: String,

    /// Allow config paths and glob patterns outside the project root directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Suppress all CLI output (exit code still reflects success/failure)
    #[arg(long)]
    silent: bool,
}

#[derive(Debug, Clone, Default, Args)]
struct GenerateArgs {
    /// Path to a codegen.yml / codegen.yaml / codegen.json / codegen.ts / codegen.js configuration file
    #[arg(short, long)]
    config: Option<PathBuf>,

    /// GraphQL schema file path(s), glob pattern(s), introspection JSON, or HTTP/HTTPS endpoint URL(s)
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// HTTP header(s) sent when introspecting a live HTTP/HTTPS schema URL (`Name: Value`, repeatable)
    #[arg(short = 'H', long = "header", value_name = "NAME: VALUE")]
    headers: Vec<String>,

    /// GraphQL documents file path(s) or glob pattern(s) (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// Output TypeScript file or preset directory path (use `-` for stdout)
    #[arg(short, long)]
    output: Option<PathBuf>,

    /// Plugin(s) to run (`typescript`, `typescript-operations`, `typed-document-node`, `typescript-generic-sdk`, `typescript-graphql-request`, `typescript-resolvers`, `named-operations-object`, `typescript-apollo-client-helpers`, `typescript-document-nodes`, `fragment-matcher`, `schema-ast`, `introspection`, `typescript-vue-apollo`, `typescript-react-apollo`).
    /// Defaults to `typescript-operations` when `--documents` is provided, else `typescript`.
    #[arg(short, long = "plugin")]
    plugins: Vec<String>,

    /// Prepend banner content via the `add` plugin (e.g. `--add "/* eslint-disable */"`, repeatable)
    #[arg(long = "add", value_name = "CONTENT")]
    add_banners: Vec<String>,

    /// Preset to run (`client` or `near-operation-file`)
    #[arg(long)]
    preset: Option<String>,

    /// Base schema types path for `near-operation-file` preset (e.g. `types.ts`)
    #[arg(long)]
    base_types_path: Option<String>,

    /// Generated file suffix for `near-operation-file` preset (default: `.generated.ts`)
    #[arg(long)]
    extension: Option<String>,

    /// Emit GraphQL enums as TypeScript string-literal union types
    #[arg(long)]
    enums_as_types: bool,

    /// Emit GraphQL enums as TypeScript `const enum`
    #[arg(long)]
    const_enums: bool,

    /// Emit GraphQL enums as `as const` objects with matching type alias
    #[arg(long)]
    enums_as_const: bool,

    /// Allow string template literal types alongside enum types (`Enum | `${Enum}``)
    #[arg(long)]
    allow_enum_string_types: bool,

    /// Only emit GraphQL enum definitions (omit scalars, wrappers, objects, interfaces, unions, inputs)
    #[arg(long)]
    only_enums: bool,

    /// Insert an underscore between type name and field name in generated `*Args` types
    #[arg(long)]
    add_underscore_to_args_type: bool,

    /// Wrap output field named types with `FieldWrapper<T>`
    #[arg(long)]
    wrap_field_definitions: bool,

    /// Custom TypeScript definition for `FieldWrapper<T>` (default: `T`)
    #[arg(long)]
    field_wrapper_value: Option<String>,

    /// Wrap entire output field definitions (including nullability/lists) with `EntireFieldWrapper<T>`
    #[arg(long)]
    wrap_entire_field_definitions: bool,

    /// Custom TypeScript definition for `EntireFieldWrapper<T>` (default: `T`)
    #[arg(long)]
    entire_field_wrapper_value: Option<String>,

    /// Skip GraphQL document validation before generation
    #[arg(long)]
    skip_documents_validation: bool,

    /// Omit `__typename` from generated object types
    #[arg(long)]
    skip_typename: bool,

    /// Make `__typename` non-optional on object and operation result types
    #[arg(long)]
    non_optional_typename: bool,

    /// Omit `__typename` on root Query/Mutation/Subscription operation types unless explicitly selected
    #[arg(long)]
    skip_type_name_for_root: bool,

    /// Disable array input coercion (`Array<T>` instead of `Array<T> | T`) for operation variables
    #[arg(long)]
    no_array_input_coercion: bool,

    /// Append `'%future added value'` to enums for forward compatibility
    #[arg(long)]
    future_proof_enums: bool,

    /// Append `{ __typename?: "%other" }` to unions for forward compatibility
    #[arg(long)]
    future_proof_unions: bool,

    /// Collapse union/interface selection branches with identical field sets
    #[arg(long)]
    merge_fragment_types: bool,

    /// Replace interface references with a union of implementing concrete types
    #[arg(long)]
    use_implementing_types: bool,

    /// Avoid `?` optional property modifiers on fields, inputs, and variables
    #[arg(long)]
    avoid_optionals: bool,

    /// Emit `readonly` properties and `ReadonlyArray<T>` lists
    #[arg(long)]
    immutable_types: bool,

    /// Emit `import type` statements in generated preset files
    #[arg(long)]
    use_type_imports: bool,

    /// Fail if any custom scalar in the schema is not mapped via `--scalar` / `scalars`
    #[arg(long)]
    strict_scalars: bool,

    /// Default TypeScript type for unmapped custom scalars (default: `unknown`)
    #[arg(long)]
    default_scalar_type: Option<String>,

    /// Deduplicate identical fragment definitions across documents
    #[arg(long)]
    dedupe_fragments: bool,

    /// Only emit Scalars, Enums, and InputObjects from the `typescript` plugin
    #[arg(long)]
    only_operation_types: bool,

    /// Prefix prepended to generated type names
    #[arg(long)]
    types_prefix: Option<String>,

    /// Suffix appended to generated type names
    #[arg(long)]
    types_suffix: Option<String>,

    /// Naming convention (`keep`, `change-case-all#pascalCase`, `change-case-all#camelCase`, etc.)
    #[arg(long)]
    naming_convention: Option<String>,

    /// Document representation for `client` preset (`document-node` or `string`)
    #[arg(long)]
    document_mode: Option<String>,

    /// Custom scalar mapping in `GraphQLScalar=TsType` format (repeatable)
    #[arg(long = "scalar", value_name = "K=V")]
    scalars: Vec<String>,

    /// Verify generated output matches existing files on disk without writing (exits non-zero on drift)
    #[arg(long)]
    check: bool,

    /// Suppress all non-error status output (only print errors)
    #[arg(long)]
    errors_only: bool,

    /// Suppress all CLI output (exit code still reflects success/failure)
    #[arg(long)]
    silent: bool,

    /// Print per-phase timing breakdown (load schema, scan documents, validate, generate, write)
    #[arg(long)]
    profile: bool,

    /// Disable execution of `hooks.afterOneFileWrite` and `hooks.afterAllFileWrite` (safe for untrusted repos)
    #[arg(long)]
    no_hooks: bool,

    /// Allow config output paths and glob patterns outside the project root directory
    #[arg(long, alias = "allow-outside-root")]
    allow_unsafe_paths: bool,

    /// Skip overwriting output files whose SHA-256 content hash is unchanged (reports written vs unchanged)
    #[arg(long)]
    cache: bool,

    /// Watch schema, documents, and config files and regenerate automatically on changes
    #[arg(short, long)]
    watch: bool,

    /// Polling interval in milliseconds for `--watch` mode (default: 300)
    #[arg(long, default_value_t = 300)]
    watch_interval: u64,
}

#[derive(Debug, Clone)]
enum SchemaEntry {
    Pattern(String),
    Http {
        url: String,
        headers: Vec<(String, String)>,
    },
}

#[derive(Debug, Clone)]
enum TargetKind {
    Plugins(Vec<Plugin>),
    ClientPreset(ClientPresetConfig),
    NearOperationFile(NearOperationFileConfig),
}

#[derive(Debug, Clone, Default)]
struct HooksConfig {
    after_one_file_write: Vec<String>,
    after_all_file_write: Vec<String>,
}

#[derive(Debug)]
struct OutputTarget {
    output_path: PathBuf,
    schema_entries: Vec<SchemaEntry>,
    document_patterns: Vec<String>,
    kind: TargetKind,
    config: CodegenConfig,
    overwrite: bool,
    hooks: HooksConfig,
}

#[derive(Debug, Default)]
struct ResolvedRun {
    base_dir: PathBuf,
    confine_to_root: bool,
    targets: Vec<OutputTarget>,
    global_hooks: HooksConfig,
}

#[derive(Debug, Clone, Copy, Default)]
struct ProfileTimings {
    load_schema: Duration,
    scan_documents: Duration,
    validate: Duration,
    generate: Duration,
    write: Duration,
    hooks: Duration,
}

#[derive(Debug, Clone, Copy)]
struct LogConfig {
    silent: bool,
    errors_only: bool,
}

impl LogConfig {
    fn from_args(args: &GenerateArgs) -> Self {
        Self {
            silent: args.silent,
            errors_only: args.errors_only,
        }
    }

    fn info(&self, msg: &str) {
        if !self.silent && !self.errors_only {
            eprintln!("{msg}");
        }
    }

    fn warn(&self, msg: &str) {
        if !self.silent && !self.errors_only {
            eprintln!("{msg}");
        }
    }
}

fn normalize_lexical(path: &Path) -> PathBuf {
    let mut out = PathBuf::new();
    for comp in path.components() {
        match comp {
            Component::Prefix(p) => out.push(p.as_os_str()),
            Component::RootDir => out.push(comp.as_os_str()),
            Component::CurDir => {}
            Component::ParentDir => {
                if !out.pop() {
                    out.push(comp.as_os_str());
                }
            }
            Component::Normal(s) => out.push(s),
        }
    }
    out
}

fn canonicalize_with_nonexistent_tail(path: &Path) -> Result<PathBuf, String> {
    let abs = if path.is_absolute() {
        path.to_path_buf()
    } else {
        std::env::current_dir()
            .map_err(|e| format!("failed to resolve current directory: {e}"))?
            .join(path)
    };
    let lex = normalize_lexical(&abs);
    let mut existing = lex.clone();
    let mut tail: Vec<std::ffi::OsString> = Vec::new();
    while !existing.exists() {
        let Some(name) = existing.file_name() else {
            break;
        };
        tail.push(name.to_os_string());
        if !existing.pop() {
            break;
        }
    }
    let mut resolved = if existing.exists() {
        fs::canonicalize(&existing)
            .map_err(|e| format!("failed to canonicalize {}: {e}", existing.display()))?
    } else {
        existing
    };
    for part in tail.into_iter().rev() {
        resolved.push(part);
    }
    Ok(resolved)
}

fn ensure_within_root(
    root: &Path,
    candidate: &Path,
    kind: &str,
    allow_unsafe: bool,
) -> Result<(), String> {
    if allow_unsafe {
        return Ok(());
    }
    let canon_root = canonicalize_with_nonexistent_tail(root)?;
    let canon_candidate = canonicalize_with_nonexistent_tail(candidate)?;
    if !canon_candidate.starts_with(&canon_root) {
        return Err(format!(
            "path confinement error: {kind} \"{}\" resolves outside project root \"{}\" (pass `--allow-unsafe-paths` to override)",
            candidate.display(),
            canon_root.display()
        ));
    }
    Ok(())
}

fn check_pattern_confinement(
    root: &Path,
    pattern: &str,
    kind: &str,
    allow_unsafe: bool,
) -> Result<(), String> {
    if allow_unsafe {
        return Ok(());
    }
    let raw = pattern.strip_prefix('!').unwrap_or(pattern);
    let normalized = raw.replace('\\', "/");
    let p = Path::new(&normalized);
    // Reject absolute patterns or patterns whose static prefix escapes root via `..`.
    let mut prefix = if p.is_absolute() {
        PathBuf::from("/")
    } else {
        root.to_path_buf()
    };
    for comp in p.components() {
        match comp {
            Component::RootDir | Component::CurDir => {}
            Component::Prefix(pr) => prefix.push(pr.as_os_str()),
            Component::ParentDir => prefix.push(".."),
            Component::Normal(s) => {
                let s_str = s.to_string_lossy();
                if s_str.contains('*') || s_str.contains('?') {
                    break;
                }
                prefix.push(s);
            }
        }
    }
    ensure_within_root(root, &prefix, kind, false)
}

fn parse_hooks_value(val: &Value) -> Result<HooksConfig, String> {
    let obj = val
        .as_object()
        .ok_or_else(|| "config `hooks` must be an object".to_string())?;
    let mut out = HooksConfig::default();
    if let Some(v) = obj.get("afterOneFileWrite") {
        out.after_one_file_write = value_to_string_list(v, "hooks.afterOneFileWrite")?;
    }
    if let Some(v) = obj.get("afterAllFileWrite") {
        out.after_all_file_write = value_to_string_list(v, "hooks.afterAllFileWrite")?;
    }
    Ok(out)
}

/// Splits a hook command string into `(program, args)` honoring single and double quotes
/// without invoking a shell (prevents shell injection via generated file paths).
fn split_hook_command(cmd: &str) -> Result<(String, Vec<String>), String> {
    let mut tokens: Vec<String> = Vec::new();
    let mut current = String::new();
    let mut in_single = false;
    let mut in_double = false;
    let mut escaped = false;
    let mut has_token = false;

    for ch in cmd.chars() {
        if escaped {
            current.push(ch);
            escaped = false;
            has_token = true;
            continue;
        }
        match ch {
            '\\' if !in_single => {
                escaped = true;
                has_token = true;
            }
            '\'' if !in_double => {
                in_single = !in_single;
                has_token = true;
            }
            '"' if !in_single => {
                in_double = !in_double;
                has_token = true;
            }
            c if c.is_whitespace() && !in_single && !in_double => {
                if has_token {
                    tokens.push(std::mem::take(&mut current));
                    has_token = false;
                }
            }
            c => {
                current.push(c);
                has_token = true;
            }
        }
    }
    if in_single || in_double {
        return Err(format!("unterminated quote in hook command: \"{cmd}\""));
    }
    if has_token {
        tokens.push(current);
    }
    let Some((prog, rest)) = tokens.split_first() else {
        return Err("hook command must not be empty".to_string());
    };
    Ok((prog.clone(), rest.to_vec()))
}

fn execute_hook_command(
    base_dir: &Path,
    cmd: &str,
    file_paths: &[PathBuf],
    log: LogConfig,
) -> Result<(), String> {
    let (program, cmd_args) = split_hook_command(cmd)?;
    log.info(&format!(
        "Running hook `{cmd}` on {} file(s)...",
        file_paths.len()
    ));
    let output = ProcessCommand::new(&program)
        .args(&cmd_args)
        .args(file_paths)
        .current_dir(base_dir)
        .output()
        .map_err(|e| format!("failed to execute hook `{cmd}`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let detail = stderr.trim();
        return Err(format!(
            "hook `{cmd}` exited with status {}{}",
            output.status,
            if detail.is_empty() {
                String::new()
            } else {
                format!(": {detail}")
            }
        ));
    }
    Ok(())
}

fn drift_summary(path: &Path, existing: &str, rendered: &str) -> String {
    let exp_norm = existing.replace("\r\n", "\n");
    let act_norm = rendered.replace("\r\n", "\n");
    let exp_lines: Vec<&str> = exp_norm.lines().collect();
    let act_lines: Vec<&str> = act_norm.lines().collect();
    let max_len = exp_lines.len().max(act_lines.len());
    for i in 0..max_len {
        let e = exp_lines.get(i).copied();
        let a = act_lines.get(i).copied();
        if e != a {
            return format!(
                "{} (out of date: disk {} bytes vs generated {} bytes; first diff at line {}: disk={:?}, generated={:?})",
                path.display(),
                existing.len(),
                rendered.len(),
                i + 1,
                e.unwrap_or("<EOF>"),
                a.unwrap_or("<EOF>"),
            );
        }
    }
    format!(
        "{} (out of date: disk {} bytes vs generated {} bytes; trailing newline differs)",
        path.display(),
        existing.len(),
        rendered.len(),
    )
}

fn parse_header_arg(raw: &str) -> Result<(String, String), String> {
    let Some((k, v)) = raw.split_once(':') else {
        return Err(format!(
            "invalid --header value \"{raw}\": expected `Header-Name: value`"
        ));
    };
    let name = k.trim();
    let val = v.trim();
    if name.is_empty() {
        return Err(format!(
            "invalid --header value \"{raw}\": header name must not be empty"
        ));
    }
    Ok((name.to_string(), val.to_string()))
}

fn schema_entries_from_cli(
    schemas: &[String],
    cli_headers: &[(String, String)],
) -> Vec<SchemaEntry> {
    schemas
        .iter()
        .map(|s| {
            if is_http_url(s) {
                SchemaEntry::Http {
                    url: s.clone(),
                    headers: cli_headers.to_vec(),
                }
            } else {
                SchemaEntry::Pattern(s.clone())
            }
        })
        .collect()
}

fn value_to_schema_entries(
    val: &Value,
    cli_headers: &[(String, String)],
) -> Result<Vec<SchemaEntry>, String> {
    let parse_one = |item: &Value| -> Result<SchemaEntry, String> {
        match item {
            Value::String(s) => {
                if is_http_url(s) {
                    Ok(SchemaEntry::Http {
                        url: s.clone(),
                        headers: cli_headers.to_vec(),
                    })
                } else {
                    Ok(SchemaEntry::Pattern(s.clone()))
                }
            }
            Value::Object(map) if map.len() == 1 => {
                let Some((url, opts)) = map.iter().next() else {
                    return Err("empty schema entry object".to_string());
                };
                if !is_http_url(url) {
                    return Ok(SchemaEntry::Pattern(url.clone()));
                }
                let mut headers = Vec::new();
                if let Some(hdrs) = opts.get("headers").and_then(|h| h.as_object()) {
                    for (hk, hv) in hdrs {
                        let hs = hv.as_str().ok_or_else(|| {
                            format!("schema header `{hk}` for `{url}` must be a string")
                        })?;
                        headers.push((hk.clone(), hs.to_string()));
                    }
                }
                for (ck, cv) in cli_headers {
                    headers.push((ck.clone(), cv.clone()));
                }
                Ok(SchemaEntry::Http {
                    url: url.clone(),
                    headers,
                })
            }
            _ => Err(
                "config `schema` entries must be strings or `{ \"http://...\": { headers: { ... } } }` objects"
                    .to_string(),
            ),
        }
    };

    match val {
        Value::String(_) | Value::Object(_) => Ok(vec![parse_one(val)?]),
        Value::Array(arr) => arr.iter().map(parse_one).collect(),
        Value::Null => Ok(Vec::new()),
        _ => Err("config `schema` must be a string, object, or array".to_string()),
    }
}

fn parse_scalar_arg(raw: &str) -> Result<(String, ScalarMapping), String> {
    let Some((k, v)) = raw.split_once('=') else {
        return Err(format!(
            "invalid --scalar value \"{raw}\": expected `ScalarName=TypeScriptType`"
        ));
    };
    let key = k.trim();
    let val = v.trim();
    if key.is_empty() || val.is_empty() {
        return Err(format!(
            "invalid --scalar value \"{raw}\": both scalar name and TypeScript type must be non-empty"
        ));
    }
    Ok((key.to_string(), ScalarMapping::Single(val.to_string())))
}

fn parse_document_mode(raw: &str) -> Result<DocumentMode, String> {
    match raw {
        "graphQLTag" | "graphql-tag" => Ok(DocumentMode::GraphQLTag),
        "documentNodeImportFragments" => Ok(DocumentMode::DocumentNodeImportFragments),
        "documentNode" | "document-node" => Ok(DocumentMode::DocumentNode),
        "string" => Ok(DocumentMode::String),
        "plainString" | "plain-string" => Ok(DocumentMode::PlainString),
        "external" => Ok(DocumentMode::External),
        other => Err(format!(
            "unsupported documentMode \"{other}\" (expected `graphQLTag`, `documentNodeImportFragments`, `documentNode`, `string`, `plainString`, or `external`)"
        )),
    }
}

fn apply_cli_overrides(cfg: &mut CodegenConfig, args: &GenerateArgs) -> Result<(), String> {
    if args.enums_as_types {
        cfg.enums_as_types = true;
    }
    if args.const_enums {
        cfg.const_enums = true;
    }
    if args.enums_as_const {
        cfg.enums_as_const = true;
    }
    if args.allow_enum_string_types {
        cfg.allow_enum_string_types = true;
    }
    if args.only_enums {
        cfg.only_enums = true;
    }
    if args.add_underscore_to_args_type {
        cfg.add_underscore_to_args_type = true;
    }
    if args.wrap_field_definitions {
        cfg.wrap_field_definitions = true;
    }
    if let Some(fw) = &args.field_wrapper_value {
        cfg.field_wrapper_value = Some(fw.clone());
    }
    if args.wrap_entire_field_definitions {
        cfg.wrap_entire_field_definitions = true;
    }
    if let Some(efw) = &args.entire_field_wrapper_value {
        cfg.entire_field_wrapper_value = Some(efw.clone());
    }
    if args.skip_documents_validation {
        cfg.skip_documents_validation = Some(SkipDocumentsValidation::Bool(true));
    }
    if args.skip_typename {
        cfg.skip_typename = true;
    }
    if args.non_optional_typename {
        cfg.non_optional_typename = true;
    }
    if args.skip_type_name_for_root {
        cfg.skip_type_name_for_root = true;
    }
    if args.no_array_input_coercion {
        cfg.array_input_coercion = Some(false);
    }
    if args.future_proof_enums {
        cfg.future_proof_enums = true;
    }
    if args.future_proof_unions {
        cfg.future_proof_unions = true;
    }
    if args.merge_fragment_types {
        cfg.merge_fragment_types = true;
    }
    if args.use_implementing_types {
        cfg.use_implementing_types = true;
    }
    if args.avoid_optionals {
        cfg.avoid_optionals = AvoidOptionals::Bool(true);
    }
    if args.immutable_types {
        cfg.immutable_types = true;
    }
    if args.use_type_imports {
        cfg.use_type_imports = true;
    }
    if args.strict_scalars {
        cfg.strict_scalars = true;
    }
    if let Some(ds) = &args.default_scalar_type {
        cfg.default_scalar_type = Some(ds.clone());
    }
    if args.dedupe_fragments {
        cfg.dedupe_fragments = true;
    }
    if args.only_operation_types {
        cfg.only_operation_types = true;
    }
    if let Some(prefix) = &args.types_prefix {
        cfg.types_prefix = prefix.clone();
    }
    if let Some(suffix) = &args.types_suffix {
        cfg.types_suffix = suffix.clone();
    }
    if let Some(nc) = &args.naming_convention {
        cfg.naming_convention = Some(NamingConvention::Single(nc.clone()));
    }
    if let Some(dm) = &args.document_mode {
        cfg.document_mode = Some(parse_document_mode(dm)?);
    }
    for raw in &args.scalars {
        let (k, v) = parse_scalar_arg(raw)?;
        cfg.scalars.insert(k, v);
    }
    cfg.validate().map_err(|e| e.to_string())?;
    Ok(())
}

fn value_to_string_list(val: &Value, field: &str) -> Result<Vec<String>, String> {
    match val {
        Value::String(s) => Ok(vec![s.clone()]),
        Value::Array(arr) => {
            let mut out = Vec::with_capacity(arr.len());
            for item in arr {
                let s = item
                    .as_str()
                    .ok_or_else(|| format!("config `{field}` array elements must be strings"))?;
                out.push(s.to_string());
            }
            Ok(out)
        }
        Value::Null => Ok(Vec::new()),
        _ => Err(format!(
            "config `{field}` must be a string or an array of strings"
        )),
    }
}

fn merge_config_value(base: &CodegenConfig, overlay: &Value) -> Result<CodegenConfig, String> {
    let mut base_val = serde_json::to_value(base).map_err(|e| e.to_string())?;
    if let (Some(base_obj), Some(over_obj)) = (base_val.as_object_mut(), overlay.as_object()) {
        for (k, v) in over_obj {
            if k == "scalars" || k == "mappers" {
                if let Some(new_map) = v.as_object() {
                    let entry = base_obj
                        .entry(k.clone())
                        .or_insert_with(|| Value::Object(serde_json::Map::new()));
                    if let Some(existing) = entry.as_object_mut() {
                        for (sk, sv) in new_map {
                            existing.insert(sk.clone(), sv.clone());
                        }
                    }
                    continue;
                }
            }
            base_obj.insert(k.clone(), v.clone());
        }
    }
    let merged: CodegenConfig =
        serde_json::from_value(base_val).map_err(|e| format!("invalid plugin config: {e}"))?;
    merged.validate().map_err(|e| e.to_string())?;
    Ok(merged)
}

fn parse_plugins_from_value(
    val: &Value,
    target_cfg: &mut CodegenConfig,
) -> Result<Vec<Plugin>, String> {
    let arr = val
        .as_array()
        .ok_or_else(|| "target `plugins` must be a list".to_string())?;
    let mut plugins = Vec::with_capacity(arr.len());
    for item in arr {
        match item {
            Value::String(name) => {
                plugins.push(Plugin::from_name(name).map_err(|e| e.to_string())?);
            }
            Value::Object(map) if map.len() == 1 => {
                if let Some((name, plugin_cfg)) = map.iter().next() {
                    if matches!(name.as_str(), "add" | "@graphql-codegen/add") {
                        plugins.push(
                            Plugin::from_name_with_config(name, plugin_cfg)
                                .map_err(|e| e.to_string())?,
                        );
                    } else {
                        plugins.push(Plugin::from_name(name).map_err(|e| e.to_string())?);
                        if plugin_cfg.is_object() {
                            *target_cfg = merge_config_value(target_cfg, plugin_cfg)?;
                        }
                    }
                }
            }
            _ => {
                return Err(format!("unsupported plugin entry in config: {item}"));
            }
        }
    }
    if plugins.is_empty() {
        return Err("target `plugins` list must not be empty".to_string());
    }
    Ok(plugins)
}

fn parse_client_preset_config(preset_cfg: Option<&Value>) -> Result<ClientPresetConfig, String> {
    let mut out = ClientPresetConfig::default();
    let Some(obj) = preset_cfg.and_then(|v| v.as_object()) else {
        return Ok(out);
    };
    if let Some(tag) = obj.get("gqlTagName").and_then(|v| v.as_str()) {
        out.gql_tag_name = tag.to_string();
    }
    if let Some(skip) = obj.get("skipIndexFile").and_then(|v| v.as_bool()) {
        out.skip_index_file = skip;
    }
    if let Some(ext) = obj.get("importExtension").and_then(|v| v.as_str()) {
        out.import_extension = ext.to_string();
    }
    if let Some(fm) = obj.get("fragmentMasking") {
        match fm {
            Value::Bool(b) => out.fragment_masking = *b,
            Value::Object(fm_obj) => {
                out.fragment_masking = true;
                if let Some(fn_name) = fm_obj.get("unmaskFunctionName").and_then(|v| v.as_str()) {
                    out.unmask_function_name = fn_name.to_string();
                }
            }
            _ => {}
        }
    }
    if let Some(pd) = obj.get("persistedDocuments") {
        match pd {
            Value::Bool(true) => {
                out.persisted_documents = Some(PersistedDocumentsConfig::default());
            }
            Value::Bool(false) | Value::Null => {
                out.persisted_documents = None;
            }
            Value::Object(pd_obj) => {
                let mut cfg = PersistedDocumentsConfig::default();
                if let Some(prop) = pd_obj.get("hashPropertyName").and_then(|v| v.as_str()) {
                    if !prop.is_empty() {
                        cfg.hash_property_name = prop.to_string();
                    }
                }
                if let Some(mode) = pd_obj.get("mode").and_then(|v| v.as_str()) {
                    cfg.mode = match mode {
                        "replaceDocumentWithHash" => {
                            PersistedDocumentsMode::ReplaceDocumentWithHash
                        }
                        "embedHashInDocument" | "" => PersistedDocumentsMode::EmbedHashInDocument,
                        other => {
                            return Err(format!(
                                "unsupported persistedDocuments.mode \"{other}\" (expected `embedHashInDocument` or `replaceDocumentWithHash`)"
                            ));
                        }
                    };
                }
                if let Some(alg) = pd_obj.get("hashAlgorithm").and_then(|v| v.as_str()) {
                    if !alg.is_empty() {
                        cfg.hash_algorithm = alg.to_string();
                    }
                }
                out.persisted_documents = Some(cfg);
            }
            _ => {}
        }
    }
    Ok(out)
}

fn parse_near_op_config(
    preset_cfg: Option<&Value>,
    args: &GenerateArgs,
) -> Result<NearOperationFileConfig, String> {
    let mut out = NearOperationFileConfig::default();
    if let Some(obj) = preset_cfg.and_then(|v| v.as_object()) {
        if let Some(ext) = obj.get("extension").and_then(|v| v.as_str()) {
            out.extension = ext.to_string();
        }
        if let Some(btp) = obj.get("baseTypesPath").and_then(|v| v.as_str()) {
            out.base_types_path = btp.to_string();
        }
        if let Some(folder) = obj.get("folder").and_then(|v| v.as_str()) {
            out.folder = folder.to_string();
        }
        if let Some(file_name) = obj.get("fileName").and_then(|v| v.as_str()) {
            out.file_name = file_name.to_string();
        }
        if let Some(fpo) = obj.get("filePerOperation").and_then(|v| v.as_bool()) {
            out.file_per_operation = fpo;
        }
        if let Some(ns) = obj.get("importTypesNamespace").and_then(|v| v.as_str()) {
            out.import_types_namespace = Some(ns.to_string());
        }
        if let Some(iaf) = obj.get("importAllFragmentsFrom").and_then(|v| v.as_str()) {
            out.import_all_fragments_from = Some(iaf.to_string());
        }
    }
    if let Some(btp) = &args.base_types_path {
        out.base_types_path = btp.clone();
    }
    if let Some(ext) = &args.extension {
        out.extension = ext.clone();
    }
    Ok(out)
}

fn parse_preset_name(
    name: &str,
    preset_cfg: Option<&Value>,
    args: &GenerateArgs,
) -> Result<TargetKind, String> {
    match name {
        "client" | "client-preset" | "@graphql-codegen/client-preset" => Ok(
            TargetKind::ClientPreset(parse_client_preset_config(preset_cfg)?),
        ),
        "near-operation-file"
        | "near-operation-file-preset"
        | "@graphql-codegen/near-operation-file-preset" => Ok(TargetKind::NearOperationFile(
            parse_near_op_config(preset_cfg, args)?,
        )),
        other => Err(format!(
            "unsupported preset \"{other}\" (supported: client, near-operation-file)"
        )),
    }
}

fn load_targets_from_config(
    config_path: &Path,
    args: &GenerateArgs,
    cli_headers: &[(String, String)],
) -> Result<ResolvedRun, String> {
    let raw = fs::read_to_string(config_path)
        .map_err(|e| format!("failed to read config {}: {e}", config_path.display()))?;
    let root = if ts_config::is_ts_or_js_config(config_path) {
        ts_config::load_ts_or_js_config(config_path, &raw)?
    } else {
        yaml::parse_yaml_or_json(&raw)
            .map_err(|e| format!("failed to parse config {}: {e}", config_path.display()))?
    };
    let obj = root.as_object().ok_or_else(|| {
        format!(
            "config {} must be a YAML/JSON/JS/TS object",
            config_path.display()
        )
    })?;

    let base_dir = config_path
        .parent()
        .filter(|p| !p.as_os_str().is_empty())
        .unwrap_or_else(|| Path::new("."))
        .to_path_buf();

    let global_overwrite = match obj.get("overwrite") {
        None | Some(Value::Null) => true,
        Some(Value::Bool(b)) => *b,
        Some(_) => return Err("config `overwrite` must be a boolean".to_string()),
    };

    let global_hooks = match obj.get("hooks") {
        None | Some(Value::Null) => HooksConfig::default(),
        Some(v) => parse_hooks_value(v)?,
    };

    let global_schema = if !args.schema.is_empty() {
        schema_entries_from_cli(&args.schema, cli_headers)
    } else if let Some(s) = obj.get("schema") {
        value_to_schema_entries(s, cli_headers)?
    } else {
        Vec::new()
    };

    let global_docs = if !args.documents.is_empty() {
        args.documents.clone()
    } else if let Some(d) = obj.get("documents") {
        value_to_string_list(d, "documents")?
    } else {
        Vec::new()
    };

    let mut global_cfg = CodegenConfig::default();
    if let Some(cfg_val) = obj.get("config") {
        global_cfg = merge_config_value(&global_cfg, cfg_val)?;
    }
    if let Some(skip_val) = obj.get("skipDocumentsValidation") {
        let parsed: SkipDocumentsValidation = serde_json::from_value(skip_val.clone())
            .map_err(|e| format!("invalid root `skipDocumentsValidation`: {e}"))?;
        global_cfg.skip_documents_validation = Some(parsed);
    }

    let Some(generates_val) = obj.get("generates") else {
        return Err(format!(
            "config {} is missing required `generates` section",
            config_path.display()
        ));
    };
    let generates = generates_val
        .as_object()
        .ok_or_else(|| "config `generates` must be a mapping of output paths".to_string())?;

    // Sort output targets deterministically by output path
    let sorted: BTreeMap<&String, &Value> = generates.iter().collect();
    let mut targets = Vec::with_capacity(sorted.len());

    for (out_key, spec) in sorted {
        let spec_obj = spec
            .as_object()
            .ok_or_else(|| format!("generates target `{out_key}` must be an object"))?;
        let mut target_cfg = global_cfg.clone();
        if let Some(tc) = spec_obj.get("config") {
            target_cfg = merge_config_value(&target_cfg, tc)?;
        }
        if let Some(skip_val) = spec_obj.get("skipDocumentsValidation") {
            let parsed: SkipDocumentsValidation = serde_json::from_value(skip_val.clone())
                .map_err(|e| {
                    format!("generates target `{out_key}` invalid `skipDocumentsValidation`: {e}")
                })?;
            target_cfg.skip_documents_validation = Some(parsed);
        }

        let target_overwrite = match spec_obj.get("overwrite") {
            None | Some(Value::Null) => global_overwrite,
            Some(Value::Bool(b)) => *b,
            Some(_) => {
                return Err(format!(
                    "generates target `{out_key}` `overwrite` must be a boolean"
                ));
            }
        };

        let target_hooks = match spec_obj.get("hooks") {
            None | Some(Value::Null) => HooksConfig::default(),
            Some(v) => parse_hooks_value(v)?,
        };

        let mut kind = if let Some(preset_val) = spec_obj.get("preset") {
            let preset_name = preset_val
                .as_str()
                .ok_or_else(|| format!("generates target `{out_key}` `preset` must be a string"))?;
            let mut preset_kind =
                parse_preset_name(preset_name, spec_obj.get("presetConfig"), args)?;
            if let TargetKind::NearOperationFile(ref mut near_cfg) = preset_kind {
                if !args.plugins.is_empty() {
                    near_cfg.plugins = args
                        .plugins
                        .iter()
                        .map(|p| Plugin::from_name(p).map_err(|e| e.to_string()))
                        .collect::<Result<Vec<_>, _>>()?;
                } else if let Some(p_val) = spec_obj.get("plugins") {
                    near_cfg.plugins = parse_plugins_from_value(p_val, &mut target_cfg)?;
                }
            }
            preset_kind
        } else if !args.plugins.is_empty() {
            TargetKind::Plugins(
                args.plugins
                    .iter()
                    .map(|p| Plugin::from_name(p).map_err(|e| e.to_string()))
                    .collect::<Result<Vec<_>, _>>()?,
            )
        } else if let Some(p_val) = spec_obj.get("plugins") {
            TargetKind::Plugins(parse_plugins_from_value(p_val, &mut target_cfg)?)
        } else {
            return Err(format!(
                "generates target `{out_key}` must specify `plugins` or `preset`"
            ));
        };

        if !args.add_banners.is_empty() {
            if let TargetKind::Plugins(ref mut plugins) = kind {
                for banner in args.add_banners.iter().rev() {
                    plugins.insert(0, Plugin::Add(AddPluginConfig::prepend(banner.clone())));
                }
            }
        }

        apply_cli_overrides(&mut target_cfg, args)?;

        let schema_entries = if let Some(s) = spec_obj.get("schema") {
            value_to_schema_entries(s, cli_headers)?
        } else {
            global_schema.clone()
        };
        if schema_entries.is_empty() {
            return Err(format!(
                "generates target `{out_key}` has no `schema` configured"
            ));
        }

        let document_patterns = if let Some(d) = spec_obj.get("documents") {
            value_to_string_list(d, "documents")?
        } else {
            global_docs.clone()
        };

        let out_path = if Path::new(out_key).is_absolute() {
            PathBuf::from(out_key)
        } else {
            base_dir.join(out_key)
        };
        if out_path != Path::new("-") {
            ensure_within_root(
                &base_dir,
                &out_path,
                &format!("output path `{out_key}`"),
                args.allow_unsafe_paths,
            )?;
        }

        targets.push(OutputTarget {
            output_path: out_path,
            schema_entries,
            document_patterns,
            kind,
            config: target_cfg,
            overwrite: target_overwrite,
            hooks: target_hooks,
        });
    }

    if targets.is_empty() {
        return Err("config `generates` has no output targets".to_string());
    }

    Ok(ResolvedRun {
        base_dir,
        confine_to_root: true,
        targets,
        global_hooks,
    })
}

fn load_schema_sources(
    base_dir: &Path,
    entries: &[SchemaEntry],
    confine: bool,
    allow_unsafe: bool,
) -> Result<Vec<Source>, String> {
    let mut sources = Vec::new();
    let mut file_patterns = Vec::new();
    for entry in entries {
        match entry {
            SchemaEntry::Pattern(pat) => file_patterns.push(pat.clone()),
            SchemaEntry::Http { url, headers } => {
                if !file_patterns.is_empty() {
                    sources.extend(load_sources(
                        base_dir,
                        &file_patterns,
                        confine,
                        allow_unsafe,
                        "schema pattern",
                    )?);
                    file_patterns.clear();
                }
                let json = fetch_introspection_json(url, headers).map_err(|e| e.to_string())?;
                sources.push(Source::new(format!("{url}.json"), json));
            }
        }
    }
    if !file_patterns.is_empty() {
        sources.extend(load_sources(
            base_dir,
            &file_patterns,
            confine,
            allow_unsafe,
            "schema pattern",
        )?);
    }
    Ok(sources)
}

fn load_sources(
    base_dir: &Path,
    patterns: &[String],
    confine: bool,
    allow_unsafe: bool,
    kind: &str,
) -> Result<Vec<Source>, String> {
    if patterns.is_empty() {
        return Ok(Vec::new());
    }
    if confine {
        for pat in patterns {
            check_pattern_confinement(base_dir, pat, kind, allow_unsafe)?;
        }
    }
    let paths = glob::expand_patterns(base_dir, patterns)?;
    let mut sources = Vec::with_capacity(paths.len());
    for p in paths {
        if confine {
            ensure_within_root(base_dir, &p, kind, allow_unsafe)?;
        }
        let body =
            fs::read_to_string(&p).map_err(|e| format!("failed to read {}: {e}", p.display()))?;
        let name = p.to_string_lossy().to_string();
        sources.push(Source::new(name, body));
    }
    Ok(sources)
}

#[allow(clippy::too_many_arguments)]
fn write_or_check_file(
    base_dir: &Path,
    path: &Path,
    rendered: &str,
    check: bool,
    cache: bool,
    overwrite: bool,
    confine: bool,
    allow_unsafe: bool,
    log: LogConfig,
    stats: &mut WriteStats,
    drift_files: &mut Vec<String>,
    written_files: &mut Vec<PathBuf>,
) -> Result<(), String> {
    if confine {
        ensure_within_root(base_dir, path, "output file", allow_unsafe)?;
    }
    if !overwrite && path.exists() {
        if check {
            log.info(&format!("OK (overwrite: false, kept): {}", path.display()));
        } else {
            log.info(&format!("Skipped (overwrite: false): {}", path.display()));
        }
        return Ok(());
    }
    if check {
        match fs::read_to_string(path) {
            Ok(existing) if existing.replace("\r\n", "\n") == rendered.replace("\r\n", "\n") => {
                log.info(&format!("OK (up-to-date): {}", path.display()));
            }
            Ok(existing) => {
                drift_files.push(drift_summary(path, &existing, rendered));
            }
            Err(_) => {
                drift_files.push(format!("{} (missing)", path.display()));
            }
        }
    } else {
        let outcome = write_if_changed(path, rendered, cache)
            .map_err(|e| format!("failed to write {}: {e}", path.display()))?;
        stats.record(&outcome);
        match outcome {
            WriteOutcome::Written { bytes, sha256 } => {
                written_files.push(path.to_path_buf());
                if cache {
                    let short = &sha256[..12.min(sha256.len())];
                    log.info(&format!(
                        "Written {} ({bytes} bytes, sha256:{short})",
                        path.display()
                    ));
                } else {
                    log.info(&format!("Generated {} ({bytes} bytes)", path.display()));
                }
            }
            WriteOutcome::Unchanged { bytes, sha256 } => {
                let short = &sha256[..12.min(sha256.len())];
                log.info(&format!(
                    "Unchanged {} ({bytes} bytes, sha256:{short})",
                    path.display()
                ));
            }
        }
    }
    Ok(())
}

fn resolve_targets(args: &GenerateArgs) -> Result<ResolvedRun, String> {
    let cli_headers: Vec<(String, String)> = args
        .headers
        .iter()
        .map(|h| parse_header_arg(h))
        .collect::<Result<Vec<_>, _>>()?;

    if let Some(config_path) = &args.config {
        load_targets_from_config(config_path, args, &cli_headers)
    } else {
        if args.schema.is_empty() {
            return Err(
                "missing `--schema <PATH|URL>` (or `--config <codegen.yml|codegen.ts>`). Run with `--help` for usage."
                    .to_string(),
            );
        }
        let mut cfg = CodegenConfig::default();
        apply_cli_overrides(&mut cfg, args)?;

        let mut kind = if let Some(preset_name) = &args.preset {
            parse_preset_name(preset_name, None, args)?
        } else if !args.plugins.is_empty() {
            TargetKind::Plugins(
                args.plugins
                    .iter()
                    .map(|p| Plugin::from_name(p).map_err(|e| e.to_string()))
                    .collect::<Result<Vec<_>, _>>()?,
            )
        } else if !args.documents.is_empty() {
            TargetKind::Plugins(vec![Plugin::TypescriptOperations])
        } else {
            TargetKind::Plugins(vec![Plugin::Typescript])
        };

        if !args.add_banners.is_empty() {
            if let TargetKind::Plugins(ref mut plugins) = kind {
                for banner in args.add_banners.iter().rev() {
                    plugins.insert(0, Plugin::Add(AddPluginConfig::prepend(banner.clone())));
                }
            }
        }

        let output_path = args.output.clone().unwrap_or_else(|| PathBuf::from("-"));

        Ok(ResolvedRun {
            base_dir: PathBuf::from("."),
            confine_to_root: false,
            targets: vec![OutputTarget {
                output_path,
                schema_entries: schema_entries_from_cli(&args.schema, &cli_headers),
                document_patterns: args.documents.clone(),
                kind,
                config: cfg,
                overwrite: true,
                hooks: HooksConfig::default(),
            }],
            global_hooks: HooksConfig::default(),
        })
    }
}

fn run_generate_once(
    args: &GenerateArgs,
) -> Result<(PathBuf, Vec<OutputTarget>, WriteStats), String> {
    let total_start = Instant::now();
    let log = LogConfig::from_args(args);
    let resolved = resolve_targets(args)?;
    let base_dir = resolved.base_dir;
    let confine = resolved.confine_to_root;
    let targets = resolved.targets;
    let global_hooks = resolved.global_hooks;

    let mut drift_files: Vec<String> = Vec::new();
    let mut stats = WriteStats::default();
    let mut all_written_files: Vec<PathBuf> = Vec::new();
    let mut timings = ProfileTimings::default();

    for target in &targets {
        let mut target_written_files: Vec<PathBuf> = Vec::new();

        let t_schema = Instant::now();
        let schema_sources = load_schema_sources(
            &base_dir,
            &target.schema_entries,
            confine,
            args.allow_unsafe_paths,
        )?;
        let schema = build_schema(&schema_sources).map_err(|e| e.to_string())?;
        timings.load_schema += t_schema.elapsed();

        let t_docs = Instant::now();
        let doc_sources = load_sources(
            &base_dir,
            &target.document_patterns,
            confine,
            args.allow_unsafe_paths,
            "documents pattern",
        )?;

        match &target.kind {
            TargetKind::Plugins(plugins) => {
                let (sourced_docs, warnings) = parse_sourced_documents_with_warnings(&doc_sources)
                    .map_err(|e| e.to_string())?;
                timings.scan_documents += t_docs.elapsed();
                for w in &warnings {
                    log.warn(&format!(
                        "warning: {}:{}: {}",
                        w.source_name, w.line, w.message
                    ));
                }

                let t_val = Instant::now();
                if !sourced_docs.is_empty() {
                    let sourced: Vec<SourcedDocument<'_>> = sourced_docs
                        .iter()
                        .map(|(name, document)| SourcedDocument {
                            source_name: name.as_str(),
                            document,
                        })
                        .collect();
                    let val_opts = ValidationOptions::for_codegen(
                        target.config.skip_documents_validation.as_ref(),
                    );
                    validate_sourced_documents(&schema, &sourced, &val_opts)
                        .into_codegen_result()
                        .map_err(|e| e.to_string())?;
                }
                timings.validate += t_val.elapsed();
                let documents: Vec<_> = sourced_docs.into_iter().map(|(_, d)| d).collect();

                let t_gen = Instant::now();
                let out_path_str = if target.output_path == Path::new("-") {
                    None
                } else {
                    target.output_path.to_str()
                };
                let rendered = generate_with_output_path(
                    &schema,
                    &documents,
                    plugins,
                    &target.config,
                    out_path_str,
                )
                .map_err(|e| e.to_string())?;
                timings.generate += t_gen.elapsed();

                let t_write = Instant::now();
                if target.output_path == Path::new("-") {
                    if args.check {
                        return Err(
                            "`--check` requires a file `--output` path (not stdout)".to_string()
                        );
                    }
                    print!("{rendered}");
                    timings.write += t_write.elapsed();
                    continue;
                }
                write_or_check_file(
                    &base_dir,
                    &target.output_path,
                    &rendered,
                    args.check,
                    args.cache,
                    target.overwrite,
                    confine,
                    args.allow_unsafe_paths,
                    log,
                    &mut stats,
                    &mut drift_files,
                    &mut target_written_files,
                )?;
                timings.write += t_write.elapsed();
            }
            TargetKind::ClientPreset(preset_cfg) => {
                timings.scan_documents += t_docs.elapsed();
                if target.output_path == Path::new("-") {
                    return Err("`client` preset requires a directory `--output` path".to_string());
                }
                let t_gen = Instant::now();
                let out = generate_client_preset(&schema, &doc_sources, &target.config, preset_cfg)
                    .map_err(|e| e.to_string())?;
                timings.generate += t_gen.elapsed();
                for w in &out.warnings {
                    log.warn(&format!(
                        "warning: {}:{}: {}",
                        w.source_name, w.line, w.message
                    ));
                }
                let t_write = Instant::now();
                for (rel_name, content) in &out.files {
                    let full_path = target.output_path.join(rel_name);
                    write_or_check_file(
                        &base_dir,
                        &full_path,
                        content,
                        args.check,
                        args.cache,
                        target.overwrite,
                        confine,
                        args.allow_unsafe_paths,
                        log,
                        &mut stats,
                        &mut drift_files,
                        &mut target_written_files,
                    )?;
                }
                timings.write += t_write.elapsed();
            }
            TargetKind::NearOperationFile(preset_cfg) => {
                timings.scan_documents += t_docs.elapsed();
                let t_gen = Instant::now();
                let base_out_str = target.output_path.to_string_lossy().to_string();
                let out = generate_near_operation_files(
                    &schema,
                    &doc_sources,
                    &base_out_str,
                    &target.config,
                    preset_cfg,
                )
                .map_err(|e| e.to_string())?;
                timings.generate += t_gen.elapsed();
                for w in &out.warnings {
                    log.warn(&format!(
                        "warning: {}:{}: {}",
                        w.source_name, w.line, w.message
                    ));
                }
                let t_write = Instant::now();
                for (out_path, content) in &out.files {
                    write_or_check_file(
                        &base_dir,
                        Path::new(out_path),
                        content,
                        args.check,
                        args.cache,
                        target.overwrite,
                        confine,
                        args.allow_unsafe_paths,
                        log,
                        &mut stats,
                        &mut drift_files,
                        &mut target_written_files,
                    )?;
                }
                timings.write += t_write.elapsed();
            }
        }

        if !args.check && !args.no_hooks && !target_written_files.is_empty() {
            let t_hooks = Instant::now();
            for written_file in &target_written_files {
                for cmd in global_hooks
                    .after_one_file_write
                    .iter()
                    .chain(target.hooks.after_one_file_write.iter())
                {
                    execute_hook_command(&base_dir, cmd, std::slice::from_ref(written_file), log)?;
                }
            }
            for cmd in &target.hooks.after_all_file_write {
                execute_hook_command(&base_dir, cmd, &target_written_files, log)?;
            }
            timings.hooks += t_hooks.elapsed();
        }
        all_written_files.extend(target_written_files);
    }

    if !args.check && !args.no_hooks && !all_written_files.is_empty() {
        let t_hooks = Instant::now();
        for cmd in &global_hooks.after_all_file_write {
            execute_hook_command(&base_dir, cmd, &all_written_files, log)?;
        }
        timings.hooks += t_hooks.elapsed();
    }

    if !drift_files.is_empty() {
        return Err(format!(
            "check failed; generated output differs from disk:\n  - {}",
            drift_files.join("\n  - ")
        ));
    }
    if args.cache && !args.check {
        log.info(&format!(
            "Cache summary: {} written, {} unchanged",
            stats.written, stats.unchanged
        ));
    }
    if args.profile && !args.silent {
        let total = total_start.elapsed();
        eprintln!(
            "Profile breakdown: load_schema={:.2}ms scan_documents={:.2}ms validate={:.2}ms generate={:.2}ms write={:.2}ms hooks={:.2}ms total={:.2}ms",
            timings.load_schema.as_secs_f64() * 1000.0,
            timings.scan_documents.as_secs_f64() * 1000.0,
            timings.validate.as_secs_f64() * 1000.0,
            timings.generate.as_secs_f64() * 1000.0,
            timings.write.as_secs_f64() * 1000.0,
            timings.hooks.as_secs_f64() * 1000.0,
            total.as_secs_f64() * 1000.0,
        );
    }
    Ok((base_dir, targets, stats))
}

/// File modification fingerprint map (`path -> (byte_len, mtime_nanos)`) used by `--watch`.
type WatchSnapshot = BTreeMap<PathBuf, (u64, u128)>;

fn file_stamp(path: &Path) -> Option<(u64, u128)> {
    let meta = fs::metadata(path).ok()?;
    let nanos = meta
        .modified()
        .ok()
        .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
        .map(|d| d.as_nanos())
        .unwrap_or(0);
    Some((meta.len(), nanos))
}

fn collect_watch_snapshot(
    args: &GenerateArgs,
    base_dir: &Path,
    targets: &[OutputTarget],
) -> WatchSnapshot {
    let mut snap = WatchSnapshot::new();
    if let Some(cfg) = &args.config {
        if let Some(stamp) = file_stamp(cfg) {
            snap.insert(cfg.clone(), stamp);
        }
    }
    for target in targets {
        let local_schemas: Vec<String> = target
            .schema_entries
            .iter()
            .filter_map(|e| match e {
                SchemaEntry::Pattern(p) => Some(p.clone()),
                SchemaEntry::Http { .. } => None,
            })
            .collect();
        if let Ok(paths) = glob::expand_patterns(base_dir, &local_schemas) {
            for p in paths {
                if let Some(stamp) = file_stamp(&p) {
                    snap.insert(p, stamp);
                }
            }
        }
        if !target.document_patterns.is_empty() {
            if let Ok(paths) = glob::expand_patterns(base_dir, &target.document_patterns) {
                for p in paths {
                    if let Some(stamp) = file_stamp(&p) {
                        snap.insert(p, stamp);
                    }
                }
            }
        }
    }
    snap
}

fn plugins_depend_on_documents(plugins: &[Plugin]) -> bool {
    plugins.iter().any(|p| {
        matches!(
            p,
            Plugin::TypescriptOperations
                | Plugin::TypedDocumentNode
                | Plugin::TypescriptGenericSdk
                | Plugin::TypescriptGraphqlRequest
                | Plugin::TypescriptVueApollo
                | Plugin::TypescriptReactApollo
        )
    })
}

struct WatchTargetState {
    target: OutputTarget,
    schema_paths: BTreeSet<PathBuf>,
    doc_paths: BTreeSet<PathBuf>,
    graph: IncrementalGraph,
}

#[derive(Debug, Default, Clone, Copy, PartialEq, Eq)]
struct WatchRebuildStats {
    targets_rebuilt: usize,
    targets_skipped: usize,
    files_written: usize,
    files_unchanged: usize,
    affected_doc_files: usize,
}

struct IncrementalWatchEngine {
    base_dir: PathBuf,
    confine_to_root: bool,
    global_hooks: HooksConfig,
    states: Vec<WatchTargetState>,
}

impl IncrementalWatchEngine {
    fn init(args: &GenerateArgs) -> Result<(Self, WriteStats), String> {
        let log = LogConfig::from_args(args);
        let resolved = resolve_targets(args)?;
        let mut states = Vec::with_capacity(resolved.targets.len());
        let mut stats = WriteStats::default();
        let mut drift_files = Vec::new();
        let mut all_written = Vec::new();

        for target in resolved.targets {
            let schema_sources = load_schema_sources(
                &resolved.base_dir,
                &target.schema_entries,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
            )?;
            let doc_sources = load_sources(
                &resolved.base_dir,
                &target.document_patterns,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
                "documents pattern",
            )?;
            let schema_paths: BTreeSet<PathBuf> = target
                .schema_entries
                .iter()
                .filter_map(|e| match e {
                    SchemaEntry::Pattern(p) => Some(p.clone()),
                    SchemaEntry::Http { .. } => None,
                })
                .collect::<Vec<_>>()
                .pipe(|pats| {
                    if pats.is_empty() {
                        BTreeSet::new()
                    } else {
                        glob::expand_patterns(&resolved.base_dir, &pats)
                            .unwrap_or_default()
                            .into_iter()
                            .collect()
                    }
                });
            let doc_paths: BTreeSet<PathBuf> =
                doc_sources.iter().map(|s| PathBuf::from(&s.name)).collect();

            let graph = IncrementalGraph::build(&schema_sources, &doc_sources)
                .map_err(|e| e.to_string())?;

            let mut target_written = Vec::new();
            emit_full_target_from_graph(
                &resolved.base_dir,
                resolved.confine_to_root,
                args,
                &target,
                &graph,
                log,
                &mut stats,
                &mut drift_files,
                &mut target_written,
            )?;
            all_written.extend(target_written);

            states.push(WatchTargetState {
                target,
                schema_paths,
                doc_paths,
                graph,
            });
        }

        Ok((
            IncrementalWatchEngine {
                base_dir: resolved.base_dir,
                confine_to_root: resolved.confine_to_root,
                global_hooks: resolved.global_hooks,
                states,
            },
            stats,
        ))
    }

    fn collect_snapshot(&self, args: &GenerateArgs) -> WatchSnapshot {
        let targets: Vec<&OutputTarget> = self.states.iter().map(|s| &s.target).collect();
        let mut snap = WatchSnapshot::new();
        if let Some(cfg) = &args.config {
            if let Some(stamp) = file_stamp(cfg) {
                snap.insert(cfg.clone(), stamp);
            }
        }
        for target in targets {
            let local_schemas: Vec<String> = target
                .schema_entries
                .iter()
                .filter_map(|e| match e {
                    SchemaEntry::Pattern(p) => Some(p.clone()),
                    SchemaEntry::Http { .. } => None,
                })
                .collect();
            if let Ok(paths) = glob::expand_patterns(&self.base_dir, &local_schemas) {
                for p in paths {
                    if let Some(stamp) = file_stamp(&p) {
                        snap.insert(p, stamp);
                    }
                }
            }
            if !target.document_patterns.is_empty() {
                if let Ok(paths) = glob::expand_patterns(&self.base_dir, &target.document_patterns)
                {
                    for p in paths {
                        if let Some(stamp) = file_stamp(&p) {
                            snap.insert(p, stamp);
                        }
                    }
                }
            }
        }
        snap
    }

    fn apply_changes(
        &mut self,
        args: &GenerateArgs,
        changed_paths: &[PathBuf],
        removed_paths: &[PathBuf],
    ) -> Result<WatchRebuildStats, String> {
        let log = LogConfig::from_args(args);
        if let Some(cfg) = &args.config {
            if changed_paths.iter().any(|p| p == cfg) || removed_paths.iter().any(|p| p == cfg) {
                let (fresh, write_stats) = IncrementalWatchEngine::init(args)?;
                let n = fresh.states.len();
                *self = fresh;
                return Ok(WatchRebuildStats {
                    targets_rebuilt: n,
                    targets_skipped: 0,
                    files_written: write_stats.written,
                    files_unchanged: write_stats.unchanged,
                    affected_doc_files: 0,
                });
            }
        }

        let changed_set: BTreeSet<PathBuf> = changed_paths.iter().cloned().collect();
        let removed_set: BTreeSet<PathBuf> = removed_paths.iter().cloned().collect();
        let mut rebuild = WatchRebuildStats::default();
        let mut all_written: Vec<PathBuf> = Vec::new();

        for state in &mut self.states {
            let mut schema_changed = false;
            let mut affected_docs: BTreeSet<String> = BTreeSet::new();

            // Check schema changes (existing or newly added schema files matching patterns).
            let local_schema_pats: Vec<String> = state
                .target
                .schema_entries
                .iter()
                .filter_map(|e| match e {
                    SchemaEntry::Pattern(p) => Some(p.clone()),
                    SchemaEntry::Http { .. } => None,
                })
                .collect();
            let current_schema_paths: BTreeSet<PathBuf> = if local_schema_pats.is_empty() {
                BTreeSet::new()
            } else {
                glob::expand_patterns(&self.base_dir, &local_schema_pats)
                    .unwrap_or_default()
                    .into_iter()
                    .collect()
            };
            for p in &removed_set {
                if state.schema_paths.contains(p) {
                    let name = p.to_string_lossy().to_string();
                    if state
                        .graph
                        .remove_schema_file(&name)
                        .map_err(|e| e.to_string())?
                    {
                        schema_changed = true;
                    }
                }
            }
            for p in &changed_set {
                if current_schema_paths.contains(p) {
                    let body = fs::read_to_string(p)
                        .map_err(|e| format!("failed to read {}: {e}", p.display()))?;
                    let src = Source::new(p.to_string_lossy().to_string(), body);
                    if state
                        .graph
                        .update_schema_file(&src)
                        .map_err(|e| e.to_string())?
                    {
                        schema_changed = true;
                    }
                }
            }
            state.schema_paths = current_schema_paths;

            // Check document changes (only if this target consumes documents).
            if !state.target.document_patterns.is_empty() {
                let mut touched_docs: Vec<PathBuf> = Vec::new();
                for p in &changed_set {
                    if state.doc_paths.contains(p) {
                        touched_docs.push(p.clone());
                    }
                }
                // Only re-expand globs if there is a changed path we haven't seen yet.
                let has_unknown_change = changed_set
                    .iter()
                    .any(|p| !state.doc_paths.contains(p) && !state.schema_paths.contains(p));
                if has_unknown_change {
                    if let Ok(expanded) =
                        glob::expand_patterns(&self.base_dir, &state.target.document_patterns)
                    {
                        for p in expanded {
                            if changed_set.contains(&p) && !state.doc_paths.contains(&p) {
                                state.doc_paths.insert(p.clone());
                                touched_docs.push(p);
                            }
                        }
                    }
                }

                for p in &removed_set {
                    if state.doc_paths.remove(p) {
                        let inv = state.graph.remove_document_file(&p.to_string_lossy());
                        affected_docs.extend(inv.affected_doc_files);
                    }
                }

                for p in touched_docs {
                    let body = fs::read_to_string(&p)
                        .map_err(|e| format!("failed to read {}: {e}", p.display()))?;
                    let src = Source::new(p.to_string_lossy().to_string(), body);
                    let inv = state
                        .graph
                        .update_document_file(&src)
                        .map_err(|e| e.to_string())?;
                    for w in &inv.warnings {
                        log.warn(&format!(
                            "warning: {}:{}: {}",
                            w.source_name, w.line, w.message
                        ));
                    }
                    affected_docs.extend(inv.affected_doc_files);
                }
            }

            if !schema_changed && affected_docs.is_empty() {
                rebuild.targets_skipped += 1;
                continue;
            }

            // Skip pure-schema targets (e.g. `types.ts` with `typescript` plugin) when only
            // document files changed!
            if !schema_changed {
                if let TargetKind::Plugins(plugins) = &state.target.kind {
                    if !plugins_depend_on_documents(plugins) {
                        rebuild.targets_skipped += 1;
                        continue;
                    }
                }
            }

            rebuild.targets_rebuilt += 1;
            rebuild.affected_doc_files += affected_docs.len();
            let mut target_stats = WriteStats::default();
            let mut drift_files = Vec::new();
            let mut target_written = Vec::new();

            if schema_changed {
                emit_full_target_from_graph(
                    &self.base_dir,
                    self.confine_to_root,
                    args,
                    &state.target,
                    &state.graph,
                    log,
                    &mut target_stats,
                    &mut drift_files,
                    &mut target_written,
                )?;
            } else {
                match &state.target.kind {
                    TargetKind::NearOperationFile(preset_cfg) => {
                        let base_out_str = state.target.output_path.to_string_lossy().to_string();
                        let out_files = state
                            .graph
                            .regenerate_near_operation_files(
                                &affected_docs,
                                &base_out_str,
                                &state.target.config,
                                preset_cfg,
                            )
                            .map_err(|e| e.to_string())?;
                        for (out_path, content) in &out_files {
                            write_or_check_file(
                                &self.base_dir,
                                Path::new(out_path),
                                content,
                                false,
                                true,
                                state.target.overwrite,
                                self.confine_to_root,
                                args.allow_unsafe_paths,
                                log,
                                &mut target_stats,
                                &mut drift_files,
                                &mut target_written,
                            )?;
                        }
                    }
                    TargetKind::ClientPreset(preset_cfg) => {
                        let out = state
                            .graph
                            .regenerate_client_preset(&state.target.config, preset_cfg)
                            .map_err(|e| e.to_string())?;
                        for (rel_name, content) in &out.files {
                            let full_path = state.target.output_path.join(rel_name);
                            write_or_check_file(
                                &self.base_dir,
                                &full_path,
                                content,
                                false,
                                true,
                                state.target.overwrite,
                                self.confine_to_root,
                                args.allow_unsafe_paths,
                                log,
                                &mut target_stats,
                                &mut drift_files,
                                &mut target_written,
                            )?;
                        }
                    }
                    TargetKind::Plugins(plugins) => {
                        let out_path_str = if state.target.output_path == Path::new("-") {
                            None
                        } else {
                            state.target.output_path.to_str()
                        };
                        let rendered = state
                            .graph
                            .regenerate_plugins(plugins, &state.target.config, out_path_str)
                            .map_err(|e| e.to_string())?;
                        if state.target.output_path == Path::new("-") {
                            print!("{rendered}");
                        } else {
                            write_or_check_file(
                                &self.base_dir,
                                &state.target.output_path,
                                &rendered,
                                false,
                                true,
                                state.target.overwrite,
                                self.confine_to_root,
                                args.allow_unsafe_paths,
                                log,
                                &mut target_stats,
                                &mut drift_files,
                                &mut target_written,
                            )?;
                        }
                    }
                }
            }

            if !args.no_hooks && !target_written.is_empty() {
                for written_file in &target_written {
                    for cmd in self
                        .global_hooks
                        .after_one_file_write
                        .iter()
                        .chain(state.target.hooks.after_one_file_write.iter())
                    {
                        execute_hook_command(
                            &self.base_dir,
                            cmd,
                            std::slice::from_ref(written_file),
                            log,
                        )?;
                    }
                }
                for cmd in &state.target.hooks.after_all_file_write {
                    execute_hook_command(&self.base_dir, cmd, &target_written, log)?;
                }
            }

            rebuild.files_written += target_stats.written;
            rebuild.files_unchanged += target_stats.unchanged;
            all_written.extend(target_written);
        }

        if !args.no_hooks && !all_written.is_empty() {
            for cmd in &self.global_hooks.after_all_file_write {
                execute_hook_command(&self.base_dir, cmd, &all_written, log)?;
            }
        }

        Ok(rebuild)
    }
}

trait PipeExt: Sized {
    fn pipe<R>(self, f: impl FnOnce(Self) -> R) -> R {
        f(self)
    }
}

impl<T> PipeExt for T {}

#[allow(clippy::too_many_arguments)]
fn emit_full_target_from_graph(
    base_dir: &Path,
    confine: bool,
    args: &GenerateArgs,
    target: &OutputTarget,
    graph: &IncrementalGraph,
    log: LogConfig,
    stats: &mut WriteStats,
    drift_files: &mut Vec<String>,
    target_written: &mut Vec<PathBuf>,
) -> Result<(), String> {
    match &target.kind {
        TargetKind::Plugins(plugins) => {
            let out_path_str = if target.output_path == Path::new("-") {
                None
            } else {
                target.output_path.to_str()
            };
            let rendered = graph
                .regenerate_plugins(plugins, &target.config, out_path_str)
                .map_err(|e| e.to_string())?;
            if target.output_path == Path::new("-") {
                print!("{rendered}");
            } else {
                write_or_check_file(
                    base_dir,
                    &target.output_path,
                    &rendered,
                    false,
                    true,
                    target.overwrite,
                    confine,
                    args.allow_unsafe_paths,
                    log,
                    stats,
                    drift_files,
                    target_written,
                )?;
            }
        }
        TargetKind::ClientPreset(preset_cfg) => {
            let out = graph
                .regenerate_client_preset(&target.config, preset_cfg)
                .map_err(|e| e.to_string())?;
            for (rel_name, content) in &out.files {
                let full_path = target.output_path.join(rel_name);
                write_or_check_file(
                    base_dir,
                    &full_path,
                    content,
                    false,
                    true,
                    target.overwrite,
                    confine,
                    args.allow_unsafe_paths,
                    log,
                    stats,
                    drift_files,
                    target_written,
                )?;
            }
        }
        TargetKind::NearOperationFile(preset_cfg) => {
            let all_files = graph.doc_file_names();
            let base_out_str = target.output_path.to_string_lossy().to_string();
            let out_files = graph
                .regenerate_near_operation_files(
                    &all_files,
                    &base_out_str,
                    &target.config,
                    preset_cfg,
                )
                .map_err(|e| e.to_string())?;
            for (out_path, content) in &out_files {
                write_or_check_file(
                    base_dir,
                    Path::new(out_path),
                    content,
                    false,
                    true,
                    target.overwrite,
                    confine,
                    args.allow_unsafe_paths,
                    log,
                    stats,
                    drift_files,
                    target_written,
                )?;
            }
        }
    }
    Ok(())
}

fn run_watch(args: &GenerateArgs) -> Result<(), String> {
    if args.check {
        return Err("`--watch` cannot be combined with `--check`".to_string());
    }
    let interval = Duration::from_millis(args.watch_interval.max(50));

    let t0 = Instant::now();
    let mut engine = match IncrementalWatchEngine::init(args) {
        Ok((eng, stats)) => {
            eprintln!(
                "[watch] Initial generation complete in {:.2} ms ({} written, {} unchanged)",
                t0.elapsed().as_secs_f64() * 1000.0,
                stats.written,
                stats.unchanged,
            );
            Some(eng)
        }
        Err(err) => {
            if !args.silent {
                eprintln!("[watch] Initial generation error: {err}");
            }
            None
        }
    };

    let mut prev = if let Some(eng) = &engine {
        eng.collect_snapshot(args)
    } else {
        let resolved = resolve_targets(args)?;
        collect_watch_snapshot(args, &resolved.base_dir, &resolved.targets)
    };
    eprintln!(
        "[watch] Watching {} file(s) with incremental dependency graph (poll interval {} ms). Press Ctrl+C to stop.",
        prev.len(),
        interval.as_millis()
    );

    loop {
        thread::sleep(interval);
        let current = if let Some(eng) = &engine {
            eng.collect_snapshot(args)
        } else {
            let resolved = resolve_targets(args)?;
            collect_watch_snapshot(args, &resolved.base_dir, &resolved.targets)
        };
        if current != prev {
            let changed_paths: Vec<PathBuf> = current
                .iter()
                .filter(|(k, v)| prev.get(*k) != Some(*v))
                .map(|(k, _)| k.clone())
                .collect();
            let removed_paths: Vec<PathBuf> = prev
                .keys()
                .filter(|k| !current.contains_key(*k))
                .cloned()
                .collect();
            let labels: Vec<String> = changed_paths
                .iter()
                .map(|p| p.display().to_string())
                .chain(
                    removed_paths
                        .iter()
                        .map(|p| format!("{} (removed)", p.display())),
                )
                .collect();
            eprintln!(
                "[watch] Change detected ({}) — regenerating incrementally...",
                labels.join(", ")
            );
            let start = Instant::now();
            match &mut engine {
                Some(eng) => match eng.apply_changes(args, &changed_paths, &removed_paths) {
                    Ok(stats) => {
                        eprintln!(
                            "[watch] Incrementally rebuilt {} target(s) ({} skipped, {} written, {} unchanged) in {:.2} ms",
                            stats.targets_rebuilt,
                            stats.targets_skipped,
                            stats.files_written,
                            stats.files_unchanged,
                            start.elapsed().as_secs_f64() * 1000.0
                        );
                    }
                    Err(err) => {
                        eprintln!(
                            "[watch] Incremental rebuild failed ({:.2} ms): {err}",
                            start.elapsed().as_secs_f64() * 1000.0
                        );
                    }
                },
                None => match IncrementalWatchEngine::init(args) {
                    Ok((eng, stats)) => {
                        engine = Some(eng);
                        eprintln!(
                            "[watch] Recovered and generated in {:.2} ms ({} written)",
                            start.elapsed().as_secs_f64() * 1000.0,
                            stats.written,
                        );
                    }
                    Err(err) => {
                        eprintln!(
                            "[watch] Generation failed ({:.2} ms): {err}",
                            start.elapsed().as_secs_f64() * 1000.0
                        );
                    }
                },
            }
            prev = if let Some(eng) = &engine {
                eng.collect_snapshot(args)
            } else {
                current
            };
        }
    }
}

fn run_generate(args: &GenerateArgs) -> Result<(), String> {
    if args.watch {
        run_watch(args)
    } else {
        run_generate_once(args).map(|_| ())
    }
}

fn run_validate(args: &ValidateArgs) -> Result<(), String> {
    let report = run_validate_report(args)?;
    let is_json = match args.format.as_str() {
        "text" | "" => false,
        "json" => true,
        other => {
            return Err(format!(
                "unsupported --format \"{other}\" (expected `text` or `json`)"
            ));
        }
    };

    if !args.silent {
        if is_json {
            let rendered = serde_json::to_string_pretty(&report)
                .map_err(|e| format!("failed to serialize validation report: {e}"))?;
            println!("{rendered}");
        } else if report.diagnostics.is_empty() {
            eprintln!("Validation passed (0 errors, 0 warnings).");
        } else {
            for d in &report.diagnostics {
                eprintln!("{d}");
            }
            eprintln!(
                "Validation finished: {} error(s), {} warning(s).",
                report.error_count(),
                report.warning_count()
            );
        }
    }

    if report.has_errors() {
        return Err(format!(
            "GraphQL validation failed with {} error(s)",
            report.error_count()
        ));
    }
    Ok(())
}

fn run_validate_report(args: &ValidateArgs) -> Result<ValidationReport, String> {
    let options = ValidationOptions {
        check_unused_fragments: !args.allow_unused_fragments,
        check_unused_variables: !args.allow_unused_variables,
        check_arguments: true,
        check_possible_fragment_spreads: true,
        allow_identical_duplicate_fragments: false,
        skip_duplicate_validation: false,
        skip_validation_against_schema: false,
        ignore_rules: Vec::new(),
    };

    if let Some(config_path) = &args.config {
        let gen_args = GenerateArgs {
            config: Some(config_path.clone()),
            schema: args.schema.clone(),
            headers: args.headers.clone(),
            documents: args.documents.clone(),
            allow_unsafe_paths: args.allow_unsafe_paths,
            silent: args.silent,
            ..GenerateArgs::default()
        };
        let resolved = resolve_targets(&gen_args)?;
        let mut combined = ValidationReport::default();
        let mut seen_target_keys: std::collections::BTreeSet<String> =
            std::collections::BTreeSet::new();
        for target in &resolved.targets {
            let key = format!("{:?}|{:?}", target.schema_entries, target.document_patterns);
            if !seen_target_keys.insert(key) {
                continue;
            }
            let schema_sources = load_schema_sources(
                &resolved.base_dir,
                &target.schema_entries,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
            )?;
            let doc_sources = load_sources(
                &resolved.base_dir,
                &target.document_patterns,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
                "documents pattern",
            )?;
            let sub = validate_project(&schema_sources, &doc_sources, &options);
            combined.diagnostics.extend(sub.diagnostics);
        }
        return Ok(combined);
    }

    if args.schema.is_empty() {
        return Err(
            "missing `--schema <PATH|URL>` (or `--config <codegen.yml|codegen.ts>`) for `validate`."
                .to_string(),
        );
    }
    let cli_headers: Vec<(String, String)> = args
        .headers
        .iter()
        .map(|h| parse_header_arg(h))
        .collect::<Result<Vec<_>, _>>()?;
    let schema_entries = schema_entries_from_cli(&args.schema, &cli_headers);
    let schema_sources = load_schema_sources(
        Path::new("."),
        &schema_entries,
        false,
        args.allow_unsafe_paths,
    )?;
    let doc_sources = load_sources(
        Path::new("."),
        &args.documents,
        false,
        args.allow_unsafe_paths,
        "documents pattern",
    )?;
    Ok(validate_project(&schema_sources, &doc_sources, &options))
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum ReportFormat {
    Text,
    Json,
    Sarif,
}

fn resolve_report_format(json_flag: bool, format: &str) -> Result<ReportFormat, String> {
    match format.trim().to_ascii_lowercase().as_str() {
        "" | "text" => Ok(if json_flag {
            ReportFormat::Json
        } else {
            ReportFormat::Text
        }),
        "json" => Ok(ReportFormat::Json),
        "sarif" => {
            if json_flag {
                Err("cannot combine `--json` with `--format sarif`".to_string())
            } else {
                Ok(ReportFormat::Sarif)
            }
        }
        other => Err(format!(
            "unsupported --format \"{other}\" (supported: text, json, sarif)"
        )),
    }
}

fn run_diff_report_with_sources(
    args: &DiffArgs,
) -> Result<(SchemaDiffReport, Vec<Source>), String> {
    let cli_headers: Vec<(String, String)> = args
        .headers
        .iter()
        .map(|h| parse_header_arg(h))
        .collect::<Result<Vec<_>, _>>()?;
    let old_entries = schema_entries_from_cli(std::slice::from_ref(&args.old_schema), &cli_headers);
    let new_entries = schema_entries_from_cli(std::slice::from_ref(&args.new_schema), &cli_headers);

    let old_sources =
        load_schema_sources(Path::new("."), &old_entries, false, args.allow_unsafe_paths)?;
    let new_sources =
        load_schema_sources(Path::new("."), &new_entries, false, args.allow_unsafe_paths)?;

    let old_schema =
        build_schema(&old_sources).map_err(|e| format!("old schema ({}): {e}", args.old_schema))?;
    let new_schema =
        build_schema(&new_sources).map_err(|e| format!("new schema ({}): {e}", args.new_schema))?;

    Ok((diff_schemas(&old_schema, &new_schema), new_sources))
}

#[cfg(test)]
fn run_diff_report(args: &DiffArgs) -> Result<SchemaDiffReport, String> {
    Ok(run_diff_report_with_sources(args)?.0)
}

fn run_diff(args: &DiffArgs) -> Result<ExitCode, String> {
    let fmt = resolve_report_format(args.json, &args.format)?;
    let (report, new_sources) = run_diff_report_with_sources(args)?;
    if !args.silent {
        match fmt {
            ReportFormat::Json => {
                let rendered = serde_json::to_string_pretty(&report)
                    .map_err(|e| format!("failed to serialize diff report: {e}"))?;
                println!("{rendered}");
            }
            ReportFormat::Sarif => {
                let fallback_uri = new_sources
                    .first()
                    .map(|s| s.name.as_str())
                    .unwrap_or(&args.new_schema);
                let sarif = diff_report_to_sarif_with_sources(&report, &new_sources, fallback_uri);
                let rendered = sarif
                    .to_json_pretty()
                    .map_err(|e| format!("failed to serialize SARIF diff report: {e}"))?;
                println!("{rendered}");
            }
            ReportFormat::Text => {
                print!("{}", report.format_human());
            }
        }
    }
    if report.has_breaking_changes || (args.fail_on_dangerous && report.dangerous_count > 0) {
        Ok(ExitCode::FAILURE)
    } else {
        Ok(ExitCode::SUCCESS)
    }
}

fn run_init(args: &InitArgs) -> Result<(), String> {
    let format = init::InitFormat::parse(&args.format)?;
    let preset = init::InitPreset::parse(&args.preset)?;
    let root_dir = &args.dir;
    let discovered = init::discover_workspace(root_dir)?;

    let out_path = match &args.output {
        Some(p) if p.is_absolute() => p.clone(),
        Some(p) => root_dir.join(p),
        None => root_dir.join(format.default_filename()),
    };
    ensure_within_root(root_dir, &out_path, "init output", args.allow_unsafe_paths)?;

    if out_path.exists() && !args.force {
        return Err(format!(
            "config file {} already exists (pass `--force` to overwrite)",
            out_path.display()
        ));
    }

    let content = init::render_config(&discovered, format, preset);
    if let Some(parent) = out_path.parent().filter(|p| !p.as_os_str().is_empty()) {
        fs::create_dir_all(parent)
            .map_err(|e| format!("failed to create directory {}: {e}", parent.display()))?;
    }
    fs::write(&out_path, &content)
        .map_err(|e| format!("failed to write {}: {e}", out_path.display()))?;

    if !args.silent {
        eprintln!(
            "Created {} (discovered {} schema file(s), {} document file(s)).",
            out_path.display(),
            discovered.schema_files.len() + discovered.introspection_files.len(),
            discovered.document_files.len()
        );
    }
    Ok(())
}

fn run_manifest(args: &ManifestArgs) -> Result<(), String> {
    if !matches!(args.alg.as_str(), "sha256" | "sha1") {
        return Err(format!(
            "unsupported --alg \"{}\" (expected `sha256` or `sha1`)",
            args.alg
        ));
    }

    let config_path = args.config.as_ref().or(args.config_flag.as_ref());
    let (base_dir, confine, schema_sources, doc_sources, merged_cfg) =
        if let Some(cfg_path) = config_path {
            let gen_args = GenerateArgs {
                config: Some(cfg_path.clone()),
                schema: args.schema.clone(),
                headers: args.headers.clone(),
                documents: args.documents.clone(),
                allow_unsafe_paths: args.allow_unsafe_paths,
                silent: args.silent,
                ..GenerateArgs::default()
            };
            let resolved = resolve_targets(&gen_args)?;
            let mut all_schema_sources = Vec::new();
            let mut seen_schema_names = BTreeSet::new();
            let mut all_doc_sources = Vec::new();
            let mut seen_doc_names = BTreeSet::new();
            let mut merged_cfg = CodegenConfig::default();

            for target in &resolved.targets {
                if target.config.add_typename_to_selection_sets {
                    merged_cfg.add_typename_to_selection_sets = true;
                }
                if target.config.skip_documents_validation.is_some()
                    && merged_cfg.skip_documents_validation.is_none()
                {
                    merged_cfg.skip_documents_validation =
                        target.config.skip_documents_validation.clone();
                }
                for s in load_schema_sources(
                    &resolved.base_dir,
                    &target.schema_entries,
                    resolved.confine_to_root,
                    args.allow_unsafe_paths,
                )? {
                    if seen_schema_names.insert(s.name.clone()) {
                        all_schema_sources.push(s);
                    }
                }
                for d in load_sources(
                    &resolved.base_dir,
                    &target.document_patterns,
                    resolved.confine_to_root,
                    args.allow_unsafe_paths,
                    "documents pattern",
                )? {
                    if seen_doc_names.insert(d.name.clone()) {
                        all_doc_sources.push(d);
                    }
                }
            }
            (
                resolved.base_dir,
                resolved.confine_to_root,
                all_schema_sources,
                all_doc_sources,
                merged_cfg,
            )
        } else {
            if args.documents.is_empty() {
                return Err(
                    "missing `<config>` (or `--documents <PATTERN>`) for `manifest`.".to_string(),
                );
            }
            let cli_headers: Vec<(String, String)> = args
                .headers
                .iter()
                .map(|h| parse_header_arg(h))
                .collect::<Result<Vec<_>, _>>()?;
            let schema_entries = schema_entries_from_cli(&args.schema, &cli_headers);
            let schema_sources = if schema_entries.is_empty() {
                Vec::new()
            } else {
                load_schema_sources(
                    Path::new("."),
                    &schema_entries,
                    false,
                    args.allow_unsafe_paths,
                )?
            };
            let doc_sources = load_sources(
                Path::new("."),
                &args.documents,
                false,
                args.allow_unsafe_paths,
                "documents pattern",
            )?;
            (
                PathBuf::from("."),
                false,
                schema_sources,
                doc_sources,
                CodegenConfig::default(),
            )
        };

    let schema = if schema_sources.is_empty() {
        None
    } else {
        Some(build_schema(&schema_sources).map_err(|e| e.to_string())?)
    };

    let manifest = generate_persisted_query_manifest(
        schema.as_ref(),
        &doc_sources,
        &merged_cfg,
        &args.alg,
        args.raw_hash,
    )
    .map_err(|e| e.to_string())?;

    let mut rendered = serde_json::to_string_pretty(&manifest)
        .map_err(|e| format!("failed to serialize persisted query manifest: {e}"))?;
    rendered.push('\n');

    if args.output == Path::new("-") {
        print!("{rendered}");
        return Ok(());
    }

    let out_path = args.output.clone();
    let confinement_root = if confine {
        base_dir.as_path()
    } else {
        Path::new(".")
    };
    ensure_within_root(
        confinement_root,
        &out_path,
        "manifest output",
        args.allow_unsafe_paths,
    )?;

    if let Some(parent) = out_path.parent().filter(|p| !p.as_os_str().is_empty()) {
        fs::create_dir_all(parent)
            .map_err(|e| format!("failed to create directory {}: {e}", parent.display()))?;
    }
    fs::write(&out_path, &rendered)
        .map_err(|e| format!("failed to write {}: {e}", out_path.display()))?;

    if !args.silent {
        eprintln!(
            "Wrote {} persisted operation(s) ({}) to {}.",
            manifest.len(),
            args.alg,
            out_path.display()
        );
    }
    Ok(())
}

fn run_fmt(args: &FmtArgs) -> Result<ExitCode, String> {
    if args.stdin {
        use std::io::Read;
        let mut buf = String::new();
        std::io::stdin()
            .read_to_string(&mut buf)
            .map_err(|e| format!("failed to read stdin: {e}"))?;
        let formatted = format_graphql(&buf).map_err(|e| e.to_string())?;
        if args.check {
            if formatted != buf {
                if !args.silent {
                    eprintln!("fmt check failed: <stdin> is not canonically formatted");
                }
                return Ok(ExitCode::FAILURE);
            }
            return Ok(ExitCode::SUCCESS);
        }
        print!("{formatted}");
        return Ok(ExitCode::SUCCESS);
    }

    let is_default_patterns = args.paths.is_empty();
    let patterns: Vec<String> = if is_default_patterns {
        vec!["**/*.graphql".to_string(), "**/*.gql".to_string()]
    } else {
        args.paths.clone()
    };

    let base_dir = Path::new(".");
    let mut matched: BTreeSet<PathBuf> = BTreeSet::new();
    for pat in &patterns {
        let p = Path::new(pat);
        if p.is_file() {
            ensure_within_root(base_dir, p, "fmt input", args.allow_unsafe_paths)?;
            matched.insert(p.to_path_buf());
        } else {
            match glob::expand_patterns(base_dir, std::slice::from_ref(pat)) {
                Ok(expanded) => {
                    for path in expanded {
                        ensure_within_root(base_dir, &path, "fmt input", args.allow_unsafe_paths)?;
                        matched.insert(path);
                    }
                }
                Err(_) if is_default_patterns => {}
                Err(e) => return Err(e),
            }
        }
    }

    if matched.is_empty() {
        return Err(format!(
            "no GraphQL files matched patterns: {}",
            patterns.join(", ")
        ));
    }

    let mut drifted: Vec<String> = Vec::new();
    let mut formatted_count = 0usize;
    let mut unchanged_count = 0usize;

    for path in matched {
        let raw = fs::read_to_string(&path)
            .map_err(|e| format!("failed to read {}: {e}", path.display()))?;
        let formatted = format_graphql(&raw).map_err(|e| format!("{}: {e}", path.display()))?;
        if raw == formatted {
            unchanged_count += 1;
        } else if args.check {
            drifted.push(path.display().to_string());
        } else {
            match write_if_changed(&path, &formatted, true)
                .map_err(|e| format!("failed to write {}: {e}", path.display()))?
            {
                WriteOutcome::Written { .. } => formatted_count += 1,
                WriteOutcome::Unchanged { .. } => unchanged_count += 1,
            }
        }
    }

    if args.check {
        if !drifted.is_empty() {
            if !args.silent {
                eprintln!(
                    "fmt check failed; {} file(s) need formatting:\n  - {}",
                    drifted.len(),
                    drifted.join("\n  - ")
                );
            }
            return Ok(ExitCode::FAILURE);
        }
        if !args.silent {
            println!("All {unchanged_count} GraphQL file(s) are canonically formatted.");
        }
        return Ok(ExitCode::SUCCESS);
    }

    if !args.silent {
        println!(
            "Formatted {formatted_count} GraphQL file(s) ({unchanged_count} already canonical)."
        );
    }
    Ok(ExitCode::SUCCESS)
}

fn run_audit_report_with_schema_uri(args: &AuditArgs) -> Result<(AuditReport, String), String> {
    let config_path = args.config.as_ref().or(args.config_flag.as_ref());
    let mut mapped_scalars: BTreeSet<String> = BTreeSet::new();
    for raw in &args.scalars {
        let name = raw
            .split_once('=')
            .map(|(k, _)| k.trim())
            .unwrap_or(raw.trim());
        if !name.is_empty() {
            mapped_scalars.insert(name.to_string());
        }
    }

    let (schema_sources, doc_sources) = if let Some(cfg_path) = config_path {
        let gen_args = GenerateArgs {
            config: Some(cfg_path.clone()),
            schema: args.schema.clone(),
            headers: args.headers.clone(),
            documents: args.documents.clone(),
            allow_unsafe_paths: args.allow_unsafe_paths,
            silent: args.silent,
            ..GenerateArgs::default()
        };
        let resolved = resolve_targets(&gen_args)?;
        let mut all_schema: Vec<Source> = Vec::new();
        let mut all_docs: Vec<Source> = Vec::new();
        let mut seen_schema: BTreeSet<String> = BTreeSet::new();
        let mut seen_docs: BTreeSet<String> = BTreeSet::new();
        for target in &resolved.targets {
            for scalar_name in target.config.scalars.keys() {
                mapped_scalars.insert(scalar_name.clone());
            }
            let s_sources = load_schema_sources(
                &resolved.base_dir,
                &target.schema_entries,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
            )?;
            for s in s_sources {
                if seen_schema.insert(s.name.clone()) {
                    all_schema.push(s);
                }
            }
            let d_sources = load_sources(
                &resolved.base_dir,
                &target.document_patterns,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
                "documents pattern",
            )?;
            for d in d_sources {
                if seen_docs.insert(d.name.clone()) {
                    all_docs.push(d);
                }
            }
        }
        (all_schema, all_docs)
    } else {
        if args.schema.is_empty() {
            return Err(
                "missing `--schema <PATH|URL>` (or `<codegen.yml|codegen.ts>`) for `audit`."
                    .to_string(),
            );
        }
        let cli_headers: Vec<(String, String)> = args
            .headers
            .iter()
            .map(|h| parse_header_arg(h))
            .collect::<Result<Vec<_>, _>>()?;
        let schema_entries = schema_entries_from_cli(&args.schema, &cli_headers);
        let schema_sources = load_schema_sources(
            Path::new("."),
            &schema_entries,
            false,
            args.allow_unsafe_paths,
        )?;
        let doc_sources = load_sources(
            Path::new("."),
            &args.documents,
            false,
            args.allow_unsafe_paths,
            "documents pattern",
        )?;
        (schema_sources, doc_sources)
    };

    let default_schema_uri = schema_sources
        .first()
        .map(|s| s.name.clone())
        .unwrap_or_else(|| "schema.graphql".to_string());
    let options = AuditOptions {
        max_depth: args.max_depth,
        mapped_scalars,
    };
    let report =
        audit_project(&schema_sources, &doc_sources, &options).map_err(|e| e.to_string())?;
    Ok((report, default_schema_uri))
}

fn run_audit(args: &AuditArgs) -> Result<ExitCode, String> {
    let fmt = resolve_report_format(args.json, &args.format)?;
    let (report, default_schema_uri) = run_audit_report_with_schema_uri(args)?;
    match fmt {
        ReportFormat::Json => {
            let json = serde_json::to_string_pretty(&report).map_err(|e| e.to_string())?;
            println!("{json}");
        }
        ReportFormat::Sarif => {
            let sarif = audit_report_to_sarif(&report, &default_schema_uri);
            let json = sarif
                .to_json_pretty()
                .map_err(|e| format!("failed to serialize SARIF audit report: {e}"))?;
            println!("{json}");
        }
        ReportFormat::Text if !args.silent => {
            if report.is_clean() {
                println!("GraphQL audit clean: 0 findings.");
            } else {
                for finding in &report.findings {
                    println!("{finding}");
                }
                println!(
                    "Audit summary: {} total ({} unused fragments, {} deprecated usages, {} excessive depth, {} unmapped scalars).",
                    report.summary.total,
                    report.summary.unused_fragments,
                    report.summary.deprecated_usages,
                    report.summary.excessive_depth,
                    report.summary.unmapped_scalars
                );
            }
        }
        ReportFormat::Text => {}
    }
    if args.strict && !report.is_clean() {
        Ok(ExitCode::FAILURE)
    } else {
        Ok(ExitCode::SUCCESS)
    }
}

fn discover_codegen_config(dir: &Path) -> Option<PathBuf> {
    const CANDIDATES: [&str; 9] = [
        "codegen.ts",
        "codegen.mts",
        "codegen.cts",
        "codegen.js",
        "codegen.mjs",
        "codegen.cjs",
        "codegen.yml",
        "codegen.yaml",
        "codegen.json",
    ];
    for name in CANDIDATES {
        let candidate = dir.join(name);
        if candidate.is_file() {
            return Some(candidate);
        }
    }
    None
}

fn discover_tsconfig(base_dir: &Path, workspace_dir: &Path) -> Option<PathBuf> {
    let primary = base_dir.join("tsconfig.json");
    if primary.is_file() {
        return Some(primary);
    }
    let secondary = workspace_dir.join("tsconfig.json");
    if secondary.is_file() {
        return Some(secondary);
    }
    let mut current = base_dir.parent();
    for _ in 0..3 {
        let Some(dir) = current else {
            break;
        };
        let candidate = dir.join("tsconfig.json");
        if candidate.is_file() {
            return Some(candidate);
        }
        if dir.join(".git").exists() {
            break;
        }
        current = dir.parent();
    }
    None
}

fn load_tsconfig_with_extends(path: &Path, depth: usize) -> Result<TsConfigOptions, String> {
    if depth > 8 {
        return Err(format!(
            "tsconfig `extends` nesting depth exceeded while loading {}",
            path.display()
        ));
    }
    let raw = fs::read_to_string(path)
        .map_err(|e| format!("failed to read tsconfig {}: {e}", path.display()))?;
    let (mut opts, extends) =
        TsConfigOptions::parse_jsonc(&raw, Some(path.to_string_lossy().replace('\\', "/")))?;
    if let Some(ext_spec) = extends {
        if ext_spec.starts_with('.') {
            let parent = path.parent().unwrap_or_else(|| Path::new("."));
            let mut target = parent.join(&ext_spec);
            if !target.is_file() && !ext_spec.ends_with(".json") {
                let with_json = parent.join(format!("{ext_spec}.json"));
                if with_json.is_file() {
                    target = with_json;
                }
            }
            if target.is_file() {
                if let Ok(base_opts) = load_tsconfig_with_extends(&target, depth + 1) {
                    opts.merge_base(&base_opts);
                }
            }
        }
    }
    Ok(opts)
}

fn relative_display(base_dir: &Path, path: &Path) -> String {
    path.strip_prefix(base_dir)
        .unwrap_or(path)
        .to_string_lossy()
        .replace('\\', "/")
}

fn load_sources_lenient(
    base_dir: &Path,
    patterns: &[String],
    allow_unsafe: bool,
    kind: &str,
) -> Result<Vec<Source>, String> {
    if patterns.is_empty() {
        return Ok(Vec::new());
    }
    for pat in patterns {
        check_pattern_confinement(base_dir, pat, kind, allow_unsafe)?;
    }
    let paths = glob::expand_patterns_lenient(base_dir, patterns);
    let mut sources = Vec::with_capacity(paths.len());
    for p in paths {
        ensure_within_root(base_dir, &p, kind, allow_unsafe)?;
        if let Ok(body) = fs::read_to_string(&p) {
            sources.push(Source::new(relative_display(base_dir, &p), body));
        }
    }
    Ok(sources)
}

fn run_doctor(args: &DoctorArgs) -> Result<ExitCode, String> {
    let explicit_cfg = args.config.as_ref().or(args.config_flag.as_ref());
    let config_path = if let Some(p) = explicit_cfg {
        p.clone()
    } else {
        discover_codegen_config(&args.dir).ok_or_else(|| {
            format!(
                "no codegen configuration file (`codegen.ts`/`codegen.yml`/`codegen.json`) found in {}; pass a path or run `graphql-codegen-rs init`",
                args.dir.display()
            )
        })?
    };

    let raw = fs::read_to_string(&config_path)
        .map_err(|e| format!("failed to read config {}: {e}", config_path.display()))?;
    let root = if ts_config::is_ts_or_js_config(&config_path) {
        ts_config::load_ts_or_js_config(&config_path, &raw)?
    } else {
        yaml::parse_yaml_or_json(&raw)
            .map_err(|e| format!("failed to parse config {}: {e}", config_path.display()))?
    };
    let obj = root.as_object().ok_or_else(|| {
        format!(
            "config {} must be a YAML/JSON/JS/TS object",
            config_path.display()
        )
    })?;

    let base_dir = config_path
        .parent()
        .filter(|p| !p.as_os_str().is_empty())
        .unwrap_or_else(|| Path::new("."))
        .to_path_buf();

    let tsconfig = if let Some(explicit_ts) = &args.tsconfig {
        Some(load_tsconfig_with_extends(explicit_ts, 0)?)
    } else if let Some(found_ts) = discover_tsconfig(&base_dir, &args.dir) {
        Some(load_tsconfig_with_extends(&found_ts, 0)?)
    } else {
        None
    };

    let global_schema_patterns = if let Some(s) = obj.get("schema") {
        value_to_schema_entries(s, &[])?
            .into_iter()
            .filter_map(|e| match e {
                SchemaEntry::Pattern(p) => Some(p),
                SchemaEntry::Http { .. } => None,
            })
            .collect::<Vec<_>>()
    } else {
        Vec::new()
    };
    let global_doc_patterns = if let Some(d) = obj.get("documents") {
        value_to_string_list(d, "documents")?
    } else {
        Vec::new()
    };
    let mut global_cfg = CodegenConfig::default();
    if let Some(cfg_val) = obj.get("config") {
        global_cfg = merge_config_value(&global_cfg, cfg_val)?;
    }

    let empty_gen_args = GenerateArgs::default();
    let mut targets: Vec<DoctorTargetInput> = Vec::new();
    let mut declared_output_paths: BTreeSet<String> = BTreeSet::new();

    if let Some(generates) = obj.get("generates").and_then(|v| v.as_object()) {
        for out_key in generates.keys() {
            declared_output_paths.insert(
                out_key
                    .replace('\\', "/")
                    .trim_start_matches("./")
                    .to_string(),
            );
        }
        let sorted: BTreeMap<&String, &Value> = generates.iter().collect();
        for (out_key, spec) in sorted {
            let Some(spec_obj) = spec.as_object() else {
                continue;
            };
            let mut target_cfg = global_cfg.clone();
            if let Some(tc) = spec_obj.get("config") {
                target_cfg = merge_config_value(&target_cfg, tc)?;
            }

            let mut preset_name: Option<String> = None;
            let mut near_op_config: Option<NearOperationFileConfig> = None;
            let mut client_preset_import_extension: Option<String> = None;
            let mut plugins: Vec<Plugin> = Vec::new();

            if let Some(p_val) = spec_obj.get("preset").and_then(|v| v.as_str()) {
                let kind = parse_preset_name(p_val, spec_obj.get("presetConfig"), &empty_gen_args)?;
                match kind {
                    TargetKind::ClientPreset(cp) => {
                        preset_name = Some("client".to_string());
                        if !cp.import_extension.is_empty() {
                            client_preset_import_extension = Some(cp.import_extension);
                        }
                    }
                    TargetKind::NearOperationFile(mut nof) => {
                        preset_name = Some("near-operation-file".to_string());
                        if let Some(pl_val) = spec_obj.get("plugins") {
                            if let Ok(parsed) = parse_plugins_from_value(pl_val, &mut target_cfg) {
                                nof.plugins = parsed.clone();
                                plugins = parsed;
                            }
                        }
                        near_op_config = Some(nof);
                    }
                    TargetKind::Plugins(_) => {}
                }
            } else if let Some(pl_val) = spec_obj.get("plugins") {
                if let Ok(parsed) = parse_plugins_from_value(pl_val, &mut target_cfg) {
                    plugins = parsed;
                }
            }

            let schema_patterns = if let Some(s) = spec_obj.get("schema") {
                value_to_schema_entries(s, &[])?
                    .into_iter()
                    .filter_map(|e| match e {
                        SchemaEntry::Pattern(p) => Some(p),
                        SchemaEntry::Http { .. } => None,
                    })
                    .collect::<Vec<_>>()
            } else {
                global_schema_patterns.clone()
            };
            let document_patterns = if let Some(d) = spec_obj.get("documents") {
                value_to_string_list(d, "documents")?
            } else {
                global_doc_patterns.clone()
            };

            let schema_sources = load_sources_lenient(
                &base_dir,
                &schema_patterns,
                args.allow_unsafe_paths,
                "schema pattern",
            )?;
            let document_sources = load_sources_lenient(
                &base_dir,
                &document_patterns,
                args.allow_unsafe_paths,
                "documents pattern",
            )?;

            let base_types_exists = if let Some(ref nof) = near_op_config {
                if nof.base_types_path.is_empty() || nof.base_types_path.starts_with('~') {
                    true
                } else {
                    let base_out = out_key.trim_end_matches('/');
                    let joined = if base_out.is_empty() || base_out == "." {
                        nof.base_types_path.clone()
                    } else {
                        format!("{base_out}/{}", nof.base_types_path)
                    };
                    let norm_joined = joined
                        .replace('\\', "/")
                        .trim_start_matches("./")
                        .to_string();
                    let norm_raw = nof
                        .base_types_path
                        .replace('\\', "/")
                        .trim_start_matches("./")
                        .to_string();
                    declared_output_paths.contains(&norm_joined)
                        || declared_output_paths.contains(&norm_raw)
                        || base_dir.join(&joined).exists()
                        || base_dir.join(&nof.base_types_path).exists()
                }
            } else {
                true
            };

            targets.push(DoctorTargetInput {
                output_path: out_key.replace('\\', "/"),
                preset: preset_name,
                plugins,
                config: target_cfg,
                near_op_config,
                client_preset_import_extension,
                schema_patterns,
                document_patterns,
                schema_sources,
                document_sources,
                base_types_exists,
            });
        }
    }

    let workspace = DoctorWorkspaceInput {
        config_path: Some(relative_display(&args.dir, &config_path)),
        tsconfig: tsconfig.map(|mut ts| {
            if let Some(p) = ts.path {
                ts.path = Some(relative_display(&args.dir, Path::new(&p)));
            }
            ts
        }),
        targets,
    };

    let report = diagnose_workspace(&workspace);
    if args.json {
        let json = serde_json::to_string_pretty(&report).map_err(|e| e.to_string())?;
        println!("{json}");
    } else if !args.silent {
        if report.is_clean() {
            println!(
                "Workspace doctor passed: 0 issues ({} target(s), {} schema(s), {} document(s) checked).",
                report.targets_checked, report.schemas_checked, report.documents_checked
            );
        } else {
            for finding in &report.findings {
                println!("{finding}");
            }
            println!(
                "Doctor summary: {} total ({} error(s), {} warning(s), {} info).",
                report.summary.total,
                report.summary.errors,
                report.summary.warnings,
                report.summary.info
            );
        }
    }

    if report.has_errors() || (args.strict && !report.is_clean()) {
        Ok(ExitCode::FAILURE)
    } else {
        Ok(ExitCode::SUCCESS)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum ComposeOutputFormat {
    Sdl,
    Json,
    Sarif,
}

fn resolve_compose_format(json_flag: bool, format: &str) -> Result<ComposeOutputFormat, String> {
    match format.trim().to_ascii_lowercase().as_str() {
        "" | "sdl" => Ok(if json_flag {
            ComposeOutputFormat::Json
        } else {
            ComposeOutputFormat::Sdl
        }),
        "json" => Ok(ComposeOutputFormat::Json),
        "sarif" => {
            if json_flag {
                Err("cannot combine `--json` with `--format sarif`".to_string())
            } else {
                Ok(ComposeOutputFormat::Sarif)
            }
        }
        other => Err(format!(
            "unsupported --format \"{other}\" (supported: sdl, json, sarif)"
        )),
    }
}

fn derive_subgraph_name(path: &Path) -> String {
    path.file_stem()
        .and_then(|s| s.to_str())
        .map(ToString::to_string)
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| "subgraph".to_string())
}

fn parse_subgraph_spec(raw: &str) -> (Option<String>, &str) {
    if let Some((lhs, rhs)) = raw.split_once('=') {
        let name = lhs.trim();
        let target = rhs.trim();
        if !name.is_empty()
            && !target.is_empty()
            && !name.contains('/')
            && !name.contains('\\')
            && !name.contains('*')
        {
            return (Some(name.to_string()), target);
        }
    }
    (None, raw)
}

fn run_compose(args: &ComposeArgs) -> Result<ExitCode, String> {
    let fmt = resolve_compose_format(args.json, &args.format)?;
    let base_dir = Path::new(".");
    let mut inputs: Vec<SubgraphInput> = Vec::new();
    let mut seen_paths: BTreeSet<PathBuf> = BTreeSet::new();

    for spec in &args.subgraphs {
        let (explicit_name, target) = parse_subgraph_spec(spec);
        let p = Path::new(target);
        let matched_paths: Vec<PathBuf> = if p.is_file() {
            ensure_within_root(base_dir, p, "subgraph SDL", args.allow_unsafe_paths)?;
            vec![p.to_path_buf()]
        } else {
            let expanded = glob::expand_patterns(base_dir, &[target.to_string()])?;
            if expanded.is_empty() {
                return Err(format!("subgraph SDL not found: \"{target}\""));
            }
            for ep in &expanded {
                ensure_within_root(base_dir, ep, "subgraph SDL", args.allow_unsafe_paths)?;
            }
            expanded
        };

        if explicit_name.is_some() && matched_paths.len() > 1 {
            return Err(format!(
                "explicit subgraph name in \"{spec}\" matched {} files; pass individual files or omit `name=` for globs",
                matched_paths.len()
            ));
        }

        for path in matched_paths {
            if !seen_paths.insert(path.clone()) {
                continue;
            }
            let sdl = fs::read_to_string(&path)
                .map_err(|e| format!("failed to read subgraph {}: {e}", path.display()))?;
            let name = explicit_name
                .clone()
                .unwrap_or_else(|| derive_subgraph_name(&path));
            let source_name = path.to_string_lossy().replace('\\', "/");
            inputs.push(SubgraphInput::new(name, source_name, sdl));
        }
    }

    let options = ComposeOptions {
        strip_inaccessible: !args.keep_inaccessible,
        strip_federation_directives: !args.keep_federation_directives,
        emit_supergraph: args.supergraph || matches!(fmt, ComposeOutputFormat::Json),
    };

    let report = compose_subgraphs(&inputs, &options);
    let selected_sdl = if args.supergraph {
        report.supergraph_sdl.as_deref()
    } else {
        report.api_sdl.as_deref()
    };

    // Write composed SDL file if `--output <path>` was requested and composition succeeded
    if let (Some(out_path), Some(sdl)) = (&args.output, selected_sdl) {
        if out_path != Path::new("-") {
            ensure_within_root(
                base_dir,
                out_path,
                "compose output",
                args.allow_unsafe_paths,
            )?;
            if let Some(parent) = out_path.parent().filter(|p| !p.as_os_str().is_empty()) {
                fs::create_dir_all(parent)
                    .map_err(|e| format!("failed to create directory {}: {e}", parent.display()))?;
            }
            fs::write(out_path, sdl)
                .map_err(|e| format!("failed to write {}: {e}", out_path.display()))?;
        }
    }

    match fmt {
        ComposeOutputFormat::Json => {
            let json = serde_json::to_string_pretty(&report)
                .map_err(|e| format!("failed to serialize composition JSON report: {e}"))?;
            println!("{json}");
        }
        ComposeOutputFormat::Sarif => {
            let sarif = compose_report_to_sarif(&report);
            let json = sarif
                .to_json_pretty()
                .map_err(|e| format!("failed to serialize SARIF composition report: {e}"))?;
            println!("{json}");
        }
        ComposeOutputFormat::Sdl => {
            if !report.diagnostics.is_empty() && !args.silent {
                for diag in &report.diagnostics {
                    eprintln!("{diag}");
                }
            }
            if let Some(sdl) = selected_sdl {
                match &args.output {
                    None => print!("{sdl}"),
                    Some(p) if p == Path::new("-") => print!("{sdl}"),
                    Some(p) => {
                        if !args.silent {
                            eprintln!(
                                "Composed {} subgraph(s) ({} type(s), {} entit(y/ies), {} @inaccessible stripped) -> {}.",
                                report.summary.subgraphs,
                                report.summary.types,
                                report.summary.entities,
                                report.summary.inaccessible_stripped,
                                p.display()
                            );
                        }
                    }
                }
            } else if !args.silent {
                eprintln!(
                    "Federation v2 composition failed: {} error(s), {} warning(s).",
                    report.summary.errors, report.summary.warnings
                );
            }
        }
    }

    if report.has_errors() || (args.strict && report.has_warnings()) {
        Ok(ExitCode::FAILURE)
    } else {
        Ok(ExitCode::SUCCESS)
    }
}

fn parse_field_cost_arg(raw: &str) -> Result<(String, usize), String> {
    let Some((k, v)) = raw.split_once('=') else {
        return Err(format!(
            "invalid --field-cost \"{raw}\" (expected `Type.field=COST` or `field=COST`)"
        ));
    };
    let key = k.trim();
    if key.is_empty() {
        return Err(format!("invalid --field-cost \"{raw}\": empty field name"));
    }
    let cost = v.trim().parse::<usize>().map_err(|_| {
        format!("invalid --field-cost \"{raw}\": cost must be a non-negative integer")
    })?;
    Ok((key.to_string(), cost))
}

fn run_verify_query(args: &VerifyQueryArgs) -> Result<ExitCode, String> {
    let base_dir = Path::new(".");
    ensure_within_root(
        base_dir,
        &args.manifest,
        "persisted manifest",
        args.allow_unsafe_paths,
    )?;
    let manifest_raw = fs::read_to_string(&args.manifest)
        .map_err(|e| format!("failed to read manifest {}: {e}", args.manifest.display()))?;
    let allowlist = PersistedAllowlist::from_json(&manifest_raw).map_err(|e| e.to_string())?;

    let loaded_query: Option<String> = if let Some(inline) = &args.query {
        Some(inline.clone())
    } else if let Some(qpath) = &args.query_file {
        ensure_within_root(base_dir, qpath, "query file", args.allow_unsafe_paths)?;
        Some(
            fs::read_to_string(qpath)
                .map_err(|e| format!("failed to read query file {}: {e}", qpath.display()))?,
        )
    } else if args.stdin {
        use std::io::Read;
        let mut buf = String::new();
        std::io::stdin()
            .read_to_string(&mut buf)
            .map_err(|e| format!("failed to read query from stdin: {e}"))?;
        Some(buf)
    } else {
        None
    };

    if loaded_query.is_none() && args.hash.is_none() {
        return Err(
            "missing query or hash: pass `--query <GQL>`, `--query-file <PATH>`, `--stdin`, and/or `--hash <SHA256>`."
                .to_string(),
        );
    }

    let schema = if args.schema.is_empty() {
        if args.validate {
            return Err("`--validate` requires at least one `--schema <PATH>`.".to_string());
        }
        None
    } else {
        let entries = schema_entries_from_cli(&args.schema, &[]);
        let sources = load_schema_sources(base_dir, &entries, false, args.allow_unsafe_paths)?;
        Some(build_schema(&sources).map_err(|e| e.to_string())?)
    };

    let mut field_costs = BTreeMap::new();
    for raw in &args.field_costs {
        let (k, cost) = parse_field_cost_arg(raw)?;
        field_costs.insert(k, cost);
    }

    let options = VerifyQueryOptions {
        max_depth: if args.max_depth == 0 {
            None
        } else {
            Some(args.max_depth)
        },
        max_complexity: if args.max_complexity == 0 {
            None
        } else {
            Some(args.max_complexity)
        },
        max_aliases: args.max_aliases,
        scalar_cost: args.scalar_cost,
        object_cost: args.object_cost,
        default_list_multiplier: args.default_list_multiplier,
        field_costs,
        validate_against_schema: args.validate,
        ..VerifyQueryOptions::default()
    };

    let request = VerifyQueryRequest {
        query: loaded_query.as_deref(),
        hash: args.hash.as_deref(),
        operation_name: args.operation_name.as_deref(),
    };

    let report = verify_query(&allowlist, &request, schema.as_ref(), &options);

    if args.json {
        let json = serde_json::to_string_pretty(&report)
            .map_err(|e| format!("failed to serialize verify-query JSON report: {e}"))?;
        println!("{json}");
    } else if !args.silent {
        if report.allowed {
            let hash_info = report.matched_hash.as_deref().unwrap_or("<matched>");
            if let Some(m) = &report.metrics {
                let op_label = m.operation_name.as_deref().unwrap_or("<anonymous>");
                println!(
                    "ALLOW: {} \"{}\" matched {} (depth: {}, complexity: {}, fields: {}, aliases: {}).",
                    m.operation_kind,
                    op_label,
                    hash_info,
                    m.depth,
                    m.complexity,
                    m.field_count,
                    m.alias_count
                );
            } else {
                println!("ALLOW: matched {hash_info}.");
            }
        } else {
            if let Some(m) = &report.metrics {
                eprintln!(
                    "DENY: {} (depth: {}, complexity: {}, fields: {}, aliases: {}, in_allowlist: {}):",
                    m.operation_name.as_deref().unwrap_or("<anonymous>"),
                    m.depth,
                    m.complexity,
                    m.field_count,
                    m.alias_count,
                    report.in_allowlist
                );
            } else {
                eprintln!("DENY (in_allowlist: {}):", report.in_allowlist);
            }
            for r in &report.reasons {
                eprintln!("  - {r}");
            }
        }
    }

    if report.allowed {
        Ok(ExitCode::SUCCESS)
    } else {
        Ok(ExitCode::FAILURE)
    }
}

fn write_optional_report_output(
    output: Option<&PathBuf>,
    rendered: &str,
    allow_unsafe_paths: bool,
    kind: &str,
) -> Result<(), String> {
    if let Some(out_path) = output {
        if out_path != Path::new("-") {
            ensure_within_root(Path::new("."), out_path, kind, allow_unsafe_paths)?;
            if let Some(parent) = out_path.parent().filter(|p| !p.as_os_str().is_empty()) {
                fs::create_dir_all(parent)
                    .map_err(|e| format!("failed to create directory {}: {e}", parent.display()))?;
            }
            fs::write(out_path, rendered)
                .map_err(|e| format!("failed to write {}: {e}", out_path.display()))?;
            return Ok(());
        }
    }
    print!("{rendered}");
    Ok(())
}

fn run_cost(args: &CostArgs) -> Result<ExitCode, String> {
    let fmt = resolve_report_format(args.json, &args.format)?;
    let config_path = args.config.as_ref().or(args.config_flag.as_ref());

    let (schema_sources, doc_sources) = if let Some(cfg_path) = config_path {
        let gen_args = GenerateArgs {
            config: Some(cfg_path.clone()),
            schema: args.schema.clone(),
            headers: args.headers.clone(),
            documents: args.documents.clone(),
            allow_unsafe_paths: args.allow_unsafe_paths,
            silent: args.silent,
            ..GenerateArgs::default()
        };
        let resolved = resolve_targets(&gen_args)?;
        let mut all_schema: Vec<Source> = Vec::new();
        let mut all_docs: Vec<Source> = Vec::new();
        let mut seen_schema: BTreeSet<String> = BTreeSet::new();
        let mut seen_docs: BTreeSet<String> = BTreeSet::new();
        for target in &resolved.targets {
            for s in load_schema_sources(
                &resolved.base_dir,
                &target.schema_entries,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
            )? {
                if seen_schema.insert(s.name.clone()) {
                    all_schema.push(s);
                }
            }
            for d in load_sources(
                &resolved.base_dir,
                &target.document_patterns,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
                "documents pattern",
            )? {
                if seen_docs.insert(d.name.clone()) {
                    all_docs.push(d);
                }
            }
        }
        (all_schema, all_docs)
    } else {
        if args.documents.is_empty() {
            return Err(
                "missing `--documents <PATTERN>` (or `<codegen.yml|codegen.ts>`) for `cost`."
                    .to_string(),
            );
        }
        let cli_headers: Vec<(String, String)> = args
            .headers
            .iter()
            .map(|h| parse_header_arg(h))
            .collect::<Result<Vec<_>, _>>()?;
        let schema_entries = schema_entries_from_cli(&args.schema, &cli_headers);
        let schema_sources = if schema_entries.is_empty() {
            Vec::new()
        } else {
            load_schema_sources(
                Path::new("."),
                &schema_entries,
                true,
                args.allow_unsafe_paths,
            )?
        };
        let doc_sources = load_sources(
            Path::new("."),
            &args.documents,
            true,
            args.allow_unsafe_paths,
            "documents pattern",
        )?;
        (schema_sources, doc_sources)
    };

    let mut field_costs = BTreeMap::new();
    for raw in &args.field_costs {
        let (k, cost) = parse_field_cost_arg(raw)?;
        field_costs.insert(k, cost as u64);
    }

    let options = CostOptions {
        max_cost: if args.max_cost == 0 {
            None
        } else {
            Some(args.max_cost)
        },
        max_depth: if args.max_depth == 0 {
            None
        } else {
            Some(args.max_depth)
        },
        max_aliases: if args.max_aliases == 0 {
            None
        } else {
            Some(args.max_aliases)
        },
        default_scalar_cost: args.scalar_cost,
        default_object_cost: args.object_cost,
        default_list_size: args.default_list_size,
        field_costs,
        ..CostOptions::default()
    };

    let report =
        analyze_project_cost(&schema_sources, &doc_sources, &options).map_err(|e| e.to_string())?;

    match fmt {
        ReportFormat::Json => {
            let mut rendered = serde_json::to_string_pretty(&report)
                .map_err(|e| format!("failed to serialize cost JSON report: {e}"))?;
            rendered.push('\n');
            write_optional_report_output(
                args.output.as_ref(),
                &rendered,
                args.allow_unsafe_paths,
                "cost output",
            )?;
        }
        ReportFormat::Sarif => {
            let sarif = cost_report_to_sarif(&report);
            let mut rendered = sarif
                .to_json_pretty()
                .map_err(|e| format!("failed to serialize SARIF cost report: {e}"))?;
            rendered.push('\n');
            write_optional_report_output(
                args.output.as_ref(),
                &rendered,
                args.allow_unsafe_paths,
                "cost output",
            )?;
        }
        ReportFormat::Text => {
            if !args.silent || args.output.is_some() {
                let rendered = report.format_human();
                write_optional_report_output(
                    args.output.as_ref(),
                    &rendered,
                    args.allow_unsafe_paths,
                    "cost output",
                )?;
            }
        }
    }

    if report.ok {
        Ok(ExitCode::SUCCESS)
    } else {
        Ok(ExitCode::FAILURE)
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum MigratePlanFormat {
    Text,
    Markdown,
    Json,
    Sarif,
}

fn resolve_migrate_plan_format(json_flag: bool, format: &str) -> Result<MigratePlanFormat, String> {
    match format.trim().to_ascii_lowercase().as_str() {
        "" | "text" => Ok(if json_flag {
            MigratePlanFormat::Json
        } else {
            MigratePlanFormat::Text
        }),
        "md" | "markdown" => {
            if json_flag {
                Err("cannot combine `--json` with `--format markdown`".to_string())
            } else {
                Ok(MigratePlanFormat::Markdown)
            }
        }
        "json" => Ok(MigratePlanFormat::Json),
        "sarif" => {
            if json_flag {
                Err("cannot combine `--json` with `--format sarif`".to_string())
            } else {
                Ok(MigratePlanFormat::Sarif)
            }
        }
        other => Err(format!(
            "unsupported --format \"{other}\" (supported: text, markdown, json, sarif)"
        )),
    }
}

fn run_migrate_plan(args: &MigratePlanArgs) -> Result<ExitCode, String> {
    let fmt = resolve_migrate_plan_format(args.json, &args.format)?;
    let cli_headers: Vec<(String, String)> = args
        .headers
        .iter()
        .map(|h| parse_header_arg(h))
        .collect::<Result<Vec<_>, _>>()?;

    let old_entries = schema_entries_from_cli(std::slice::from_ref(&args.old_schema), &cli_headers);
    let new_entries = schema_entries_from_cli(std::slice::from_ref(&args.new_schema), &cli_headers);
    let old_sources =
        load_schema_sources(Path::new("."), &old_entries, true, args.allow_unsafe_paths)?;
    let new_sources =
        load_schema_sources(Path::new("."), &new_entries, true, args.allow_unsafe_paths)?;

    let mut doc_sources: Vec<Source> = Vec::new();
    let mut seen_docs: BTreeSet<String> = BTreeSet::new();

    if let Some(cfg_path) = &args.config {
        let gen_args = GenerateArgs {
            config: Some(cfg_path.clone()),
            allow_unsafe_paths: args.allow_unsafe_paths,
            silent: args.silent,
            ..GenerateArgs::default()
        };
        let resolved = resolve_targets(&gen_args)?;
        for target in &resolved.targets {
            for d in load_sources(
                &resolved.base_dir,
                &target.document_patterns,
                resolved.confine_to_root,
                args.allow_unsafe_paths,
                "documents pattern",
            )? {
                if seen_docs.insert(d.name.clone()) {
                    doc_sources.push(d);
                }
            }
        }
    }

    if !args.documents.is_empty() {
        for d in load_sources(
            Path::new("."),
            &args.documents,
            true,
            args.allow_unsafe_paths,
            "documents pattern",
        )? {
            if seen_docs.insert(d.name.clone()) {
                doc_sources.push(d);
            }
        }
    }

    let report = plan_project_migration(&old_sources, &new_sources, &doc_sources)
        .map_err(|e| e.to_string())?;

    let default_schema_uri = new_sources
        .first()
        .map(|s| s.name.as_str())
        .unwrap_or(&args.new_schema);

    match fmt {
        MigratePlanFormat::Json => {
            let mut rendered = serde_json::to_string_pretty(&report)
                .map_err(|e| format!("failed to serialize migration plan JSON: {e}"))?;
            rendered.push('\n');
            write_optional_report_output(
                args.output.as_ref(),
                &rendered,
                args.allow_unsafe_paths,
                "migrate-plan output",
            )?;
        }
        MigratePlanFormat::Sarif => {
            let sarif = migration_plan_to_sarif(&report, default_schema_uri);
            let mut rendered = sarif
                .to_json_pretty()
                .map_err(|e| format!("failed to serialize SARIF migration plan: {e}"))?;
            rendered.push('\n');
            write_optional_report_output(
                args.output.as_ref(),
                &rendered,
                args.allow_unsafe_paths,
                "migrate-plan output",
            )?;
        }
        MigratePlanFormat::Markdown => {
            let rendered = report.format_markdown();
            write_optional_report_output(
                args.output.as_ref(),
                &rendered,
                args.allow_unsafe_paths,
                "migrate-plan output",
            )?;
        }
        MigratePlanFormat::Text => {
            if !args.silent || args.output.is_some() {
                let rendered = report.format_human();
                write_optional_report_output(
                    args.output.as_ref(),
                    &rendered,
                    args.allow_unsafe_paths,
                    "migrate-plan output",
                )?;
            }
        }
    }

    let failed = (args.fail_on_impact && report.summary.affected_operations > 0)
        || (args.fail_on_breaking && report.summary.breaking_changes > 0)
        || (args.fail_on_dangerous && report.summary.dangerous_changes > 0);
    if failed {
        Ok(ExitCode::FAILURE)
    } else {
        Ok(ExitCode::SUCCESS)
    }
}

fn has_direct_generate_args(args: &GenerateArgs) -> bool {
    args.config.is_some() || !args.schema.is_empty()
}

fn main() -> ExitCode {
    let cli = Cli::parse();

    if cli.info {
        println!(
            "graphql-codegen-rs {} targeting compatibility with @graphql-codegen/cli (typescript, typescript-operations, typed-document-node, typescript-generic-sdk, typescript-graphql-request, typescript-resolvers, named-operations-object, typescript-apollo-client-helpers, typescript-document-nodes, fragment-matcher, schema-ast, introspection, typescript-vue-apollo, typescript-react-apollo, client-preset, near-operation-file, static cost/@listSize budget analyzer `cost [--format sarif]`, phased schema migration impact planner `migrate-plan [--format markdown|json|sarif]`, Federation v2 compose [--format sarif], verify-query APQ allowlist gate, validate, diff [--format sarif], init, manifest, fmt, audit [--format sarif], doctor [--json], --cache, --check, --profile)",
            env!("CARGO_PKG_VERSION")
        );
        return ExitCode::SUCCESS;
    }

    if let Some(Command::Diff(args)) = &cli.command {
        return match run_diff(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::Fmt(args)) = &cli.command {
        return match run_fmt(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::Audit(args)) = &cli.command {
        return match run_audit(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::Doctor(args)) = &cli.command {
        return match run_doctor(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::Compose(args)) = &cli.command {
        return match run_compose(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::VerifyQuery(args)) = &cli.command {
        return match run_verify_query(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::Cost(args)) = &cli.command {
        return match run_cost(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    if let Some(Command::MigratePlan(args)) = &cli.command {
        return match run_migrate_plan(args) {
            Ok(code) => code,
            Err(err) => {
                if !args.silent {
                    eprintln!("error: {err}");
                }
                ExitCode::FAILURE
            }
        };
    }

    let (silent, result) = match &cli.command {
        Some(Command::Generate(args)) => (args.silent, run_generate(args)),
        Some(Command::Validate(args)) => (args.silent, run_validate(args)),
        Some(Command::Init(args)) => (args.silent, run_init(args)),
        Some(Command::Manifest(args)) => (args.silent, run_manifest(args)),
        Some(
            Command::Diff(_)
            | Command::Fmt(_)
            | Command::Audit(_)
            | Command::Doctor(_)
            | Command::Compose(_)
            | Command::VerifyQuery(_)
            | Command::Cost(_)
            | Command::MigratePlan(_),
        ) => {
            unreachable!()
        }
        None if has_direct_generate_args(&cli.direct) => {
            (cli.direct.silent, run_generate(&cli.direct))
        }
        None => {
            println!(
                "graphql-codegen-rs {} — run `graphql-codegen-rs init`, `graphql-codegen-rs generate`, `graphql-codegen-rs cost`, `graphql-codegen-rs migrate-plan`, `graphql-codegen-rs compose`, `graphql-codegen-rs verify-query`, `graphql-codegen-rs doctor --json`, `graphql-codegen-rs fmt --check`, `graphql-codegen-rs audit --json`, `graphql-codegen-rs manifest`, `graphql-codegen-rs validate`, `graphql-codegen-rs diff`, or `graphql-codegen-rs --config codegen.yml`.",
                env!("CARGO_PKG_VERSION")
            );
            return ExitCode::SUCCESS;
        }
    };

    match result {
        Ok(()) => ExitCode::SUCCESS,
        Err(err) => {
            if !silent {
                eprintln!("error: {err}");
            }
            ExitCode::FAILURE
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temp_dir(tag: &str) -> PathBuf {
        let nanos = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0);
        let dir = std::env::temp_dir().join(format!(
            "graphql_codegen_cli_{tag}_{}_{nanos}",
            std::process::id()
        ));
        fs::create_dir_all(&dir).expect("create temp dir");
        dir
    }

    #[test]
    fn cli_generate_and_check_with_flags() {
        let dir = temp_dir("flags");
        let schema_path = dir.join("schema.graphql");
        let docs_path = dir.join("ops.graphql");
        let types_out = dir.join("types.ts");
        let ops_out = dir.join("ops.ts");

        fs::write(
            &schema_path,
            "scalar DateTime\nenum Role { ADMIN MEMBER }\ntype Query { now: DateTime! role: Role! }\n",
        )
        .expect("write schema");
        fs::write(&docs_path, "query GetNow { now role }\n").expect("write docs");

        let types_args = GenerateArgs {
            schema: vec![schema_path.to_string_lossy().to_string()],
            output: Some(types_out.clone()),
            enums_as_types: true,
            scalars: vec!["DateTime=string".to_string()],
            ..GenerateArgs::default()
        };
        run_generate(&types_args).expect("generate types.ts");

        let generated_types = fs::read_to_string(&types_out).expect("read types.ts");
        assert!(generated_types.contains("DateTime: { input: string; output: string; }"));
        assert!(generated_types.contains("export type Role ="));

        let mut check_args = types_args.clone();
        check_args.check = true;
        run_generate(&check_args).expect("check passes when clean");

        fs::write(&types_out, "// stale\n").expect("corrupt output");
        assert!(run_generate(&check_args).is_err());

        let ops_args = GenerateArgs {
            schema: vec![schema_path.to_string_lossy().to_string()],
            documents: vec![docs_path.to_string_lossy().to_string()],
            output: Some(ops_out.clone()),
            scalars: vec!["DateTime=string".to_string()],
            ..GenerateArgs::default()
        };
        run_generate(&ops_args).expect("generate ops.ts");
        let generated_ops = fs::read_to_string(&ops_out).expect("read ops.ts");
        assert!(generated_ops.contains("export type GetNowQuery ="));
        assert!(generated_ops.contains("now: string"));

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_config_yml_multi_target_and_glob() {
        let dir = temp_dir("config_yml");
        fs::create_dir_all(dir.join("queries/sub")).expect("create queries dir");
        fs::write(
            dir.join("schema.graphql"),
            "scalar UUID\nenum Status { OPEN CLOSED }\ntype Query { id: UUID! status: Status }\n",
        )
        .expect("write schema");
        fs::write(
            dir.join("queries/sub/home.graphql"),
            "query Home { id status }\n",
        )
        .expect("write query");
        let cfg_path = dir.join("codegen.yml");
        fs::write(
            &cfg_path,
            r#"
schema: schema.graphql
documents:
  - "queries/**/*.graphql"
config:
  enumsAsTypes: true
  scalars:
    UUID: string
generates:
  out/types.ts:
    plugins:
      - typescript
  out/operations.ts:
    plugins:
      - typescript-operations
"#,
        )
        .expect("write codegen.yml");

        let args = GenerateArgs {
            config: Some(cfg_path.clone()),
            ..GenerateArgs::default()
        };

        run_generate(&args).expect("run codegen.yml");
        assert!(dir.join("out/types.ts").exists());
        assert!(dir.join("out/operations.ts").exists());
        let ops = fs::read_to_string(dir.join("out/operations.ts")).expect("read ops");
        assert!(ops.contains("export type HomeQuery ="));

        let check_args = GenerateArgs {
            config: Some(cfg_path),
            check: true,
            ..GenerateArgs::default()
        };
        run_generate(&check_args).expect("check passes on codegen.yml");

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_extracts_ts_tsx_vue_and_runs_presets() {
        let dir = temp_dir("presets");
        fs::create_dir_all(dir.join("src/users")).expect("create src dir");
        fs::write(
            dir.join("schema.graphql"),
            "enum Role { ADMIN MEMBER }\ntype User { id: ID! name: String role: Role! }\ntype Query { user(id: ID!): User }\n",
        )
        .expect("write schema");
        fs::write(
            dir.join("src/users/card.vue"),
            r#"<template><div /></template>
<script setup lang="ts">
const UserCard = graphql(`
  fragment UserCard on User {
    id
    name
  }
`);
</script>
"#,
        )
        .expect("write vue");
        fs::write(
            dir.join("src/users/page.tsx"),
            r#"
const GetUser = graphql(`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserCard
      role
    }
  }
`);
"#,
        )
        .expect("write tsx");

        let cfg_path = dir.join("codegen.yml");
        fs::write(
            &cfg_path,
            r#"
schema: schema.graphql
documents:
  - "src/**/*.tsx"
  - "src/**/*.vue"
generates:
  src/types.ts:
    plugins:
      - typescript
  src/gql/:
    preset: client
    config:
      documentMode: string
      useTypeImports: true
  src/:
    preset: near-operation-file
    presetConfig:
      extension: .generated.ts
      baseTypesPath: types.ts
    plugins:
      - typescript-operations
    config:
      useTypeImports: true
"#,
        )
        .expect("write codegen.yml");

        let args = GenerateArgs {
            config: Some(cfg_path.clone()),
            ..GenerateArgs::default()
        };
        run_generate(&args).expect("generate presets");

        assert!(dir.join("src/gql/graphql.ts").exists());
        assert!(dir.join("src/gql/gql.ts").exists());
        assert!(dir.join("src/gql/fragment-masking.ts").exists());
        assert!(dir.join("src/gql/index.ts").exists());
        assert!(dir.join("src/users/card.generated.ts").exists());
        assert!(dir.join("src/users/page.generated.ts").exists());

        let check_args = GenerateArgs {
            config: Some(cfg_path),
            check: true,
            ..GenerateArgs::default()
        };
        run_generate(&check_args).expect("preset --check passes");

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_loads_codegen_ts_add_banner_multifile_schema_and_watch_snapshot() {
        let dir = temp_dir("codegen_ts");
        fs::create_dir_all(dir.join("schemas")).expect("create schemas dir");
        fs::write(
            dir.join("schemas/01_base.graphql"),
            "type User { id: ID! name: String! }\ntype Query { user(id: ID!): User }\n",
        )
        .expect("write base");
        fs::write(
            dir.join("schemas/02_ext.graphql"),
            "extend type User { email: String }\n",
        )
        .expect("write ext");
        fs::write(
            dir.join("ops.graphql"),
            "query GetUser($id: ID!) { user(id: $id) { id name email } }\n",
        )
        .expect("write ops");

        let cfg_path = dir.join("codegen.ts");
        fs::write(
            &cfg_path,
            r#"
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'schemas/**/*.graphql',
  documents: 'ops.graphql',
  generates: {
    'out/types.ts': {
      plugins: [
        { add: { content: '/* eslint-disable */' } },
        'typescript',
        'typescript-operations',
      ],
      config: {
        typesPrefix: 'Api',
      },
    },
  },
} satisfies CodegenConfig;

export default config;
"#,
        )
        .expect("write codegen.ts");

        let args = GenerateArgs {
            config: Some(cfg_path.clone()),
            ..GenerateArgs::default()
        };
        let (base_dir, targets, _) = run_generate_once(&args).expect("run codegen.ts");
        let generated = fs::read_to_string(dir.join("out/types.ts")).expect("read out/types.ts");
        assert!(generated.starts_with("/* eslint-disable */\n"));
        assert!(generated.contains("export type ApiUser ="));
        assert!(generated.contains("email?: Maybe<Scalars['String']['output']>;"));
        assert!(generated.contains("export type ApiGetUserQuery ="));

        // Verify watch snapshot detects file modifications cleanly
        let snap1 = collect_watch_snapshot(&args, &base_dir, &targets);
        assert_eq!(snap1.len(), 4); // codegen.ts + 2 schema files + ops.graphql
        fs::write(
            dir.join("schemas/02_ext.graphql"),
            "extend type User { email: String bio: String }\n",
        )
        .expect("modify ext schema");
        let snap2 = collect_watch_snapshot(&args, &base_dir, &targets);
        assert_ne!(snap1, snap2);

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_live_http_introspection_with_header_and_dynamic_js_config() {
        use std::io::{Read, Write};
        use std::net::TcpListener;

        let payload = r#"{"data":{"__schema":{"queryType":{"name":"Query"},"mutationType":null,"subscriptionType":null,"types":[{"kind":"SCALAR","name":"ID"},{"kind":"SCALAR","name":"String"},{"kind":"OBJECT","name":"Query","interfaces":[],"fields":[{"name":"ping","args":[],"type":{"kind":"NON_NULL","ofType":{"kind":"SCALAR","name":"String"}},"isDeprecated":false,"deprecationReason":null}]}]}}}"#;
        let listener = TcpListener::bind("127.0.0.1:0").expect("bind mock server");
        let addr = listener.local_addr().expect("addr");
        let server = thread::spawn(move || {
            let (mut stream, _) = listener.accept().expect("accept");
            let mut raw = Vec::new();
            let mut buf = [0u8; 4096];
            let header_end = loop {
                let n = stream.read(&mut buf).expect("read");
                raw.extend_from_slice(&buf[..n]);
                if let Some(pos) = raw.windows(4).position(|w| w == b"\r\n\r\n") {
                    break pos + 4;
                }
            };
            let hdrs = String::from_utf8_lossy(&raw[..header_end]).to_ascii_lowercase();
            assert!(hdrs.contains("authorization: bearer cli-token-42"));
            let resp = format!(
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
                payload.len(),
                payload
            );
            stream.write_all(resp.as_bytes()).expect("write");
        });

        let dir = temp_dir("http_and_js");
        let out_ts = dir.join("types.ts");
        let args = GenerateArgs {
            schema: vec![format!("http://{addr}/graphql")],
            headers: vec!["Authorization: Bearer cli-token-42".to_string()],
            output: Some(out_ts.clone()),
            ..GenerateArgs::default()
        };
        run_generate_once(&args).expect("CLI HTTP introspection succeeds");
        server.join().expect("server joined");
        let rendered = fs::read_to_string(&out_ts).expect("read types.ts");
        assert!(rendered.contains("ping: Scalars['String']['output'];"));

        // Dynamic codegen.mjs fallback via node
        fs::write(dir.join("s.graphql"), "type Query { ok: Boolean! }\n").expect("write sdl");
        let dyn_cfg = dir.join("codegen.mjs");
        fs::write(
            &dyn_cfg,
            r#"const target = ['out', 'dyn.ts'].join('/');
export default {
  schema: 's.graphql',
  generates: {
    [target]: {
      plugins: [{ add: { content: '/* dynamic */' } }, 'typescript'],
    },
  },
};
"#,
        )
        .expect("write codegen.mjs");
        let dyn_args = GenerateArgs {
            config: Some(dyn_cfg),
            ..GenerateArgs::default()
        };
        run_generate_once(&dyn_args).expect("dynamic codegen.mjs via node fallback");
        let dyn_out = fs::read_to_string(dir.join("out/dyn.ts")).expect("read dyn.ts");
        assert!(dyn_out.starts_with("/* dynamic */\n"));
        assert!(dyn_out.contains("ok: Scalars['Boolean']['output'];"));

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_fixture_45_codegen_ts_matches_expected_byte_for_byte() {
        let fixture_dir = Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../../parity/fixtures/45_add_banner_and_codegen_ts");
        let dir = temp_dir("fixture45");
        fs::copy(
            fixture_dir.join("schema.graphql"),
            dir.join("schema.graphql"),
        )
        .expect("copy sdl");
        fs::copy(
            fixture_dir.join("operations.graphql"),
            dir.join("operations.graphql"),
        )
        .expect("copy ops");
        fs::copy(fixture_dir.join("codegen.ts"), dir.join("codegen.ts")).expect("copy codegen.ts");

        let args = GenerateArgs {
            config: Some(dir.join("codegen.ts")),
            ..GenerateArgs::default()
        };
        run_generate_once(&args).expect("run fixture 45 codegen.ts");

        let exp_types =
            fs::read_to_string(fixture_dir.join("expected/types.ts")).expect("read exp types");
        let exp_ops =
            fs::read_to_string(fixture_dir.join("expected/operations.ts")).expect("read exp ops");
        let act_types = fs::read_to_string(dir.join("out/types.ts")).expect("read act types");
        let act_ops = fs::read_to_string(dir.join("out/operations.ts")).expect("read act ops");

        assert_eq!(act_types, exp_types);
        assert_eq!(act_ops, exp_ops);

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_incremental_cache_skips_unchanged_files_and_rewrites_on_change() {
        let dir = temp_dir("cache");
        let schema_path = dir.join("schema.graphql");
        let out_path = dir.join("types.ts");
        fs::write(&schema_path, "type Query { ping: String! }\n").expect("write schema");

        let args = GenerateArgs {
            schema: vec![schema_path.to_string_lossy().to_string()],
            output: Some(out_path.clone()),
            cache: true,
            ..GenerateArgs::default()
        };

        let (_, _, stats1) = run_generate_once(&args).expect("first cached run");
        assert_eq!(stats1.written, 1);
        assert_eq!(stats1.unchanged, 0);
        let mtime1 = fs::metadata(&out_path)
            .and_then(|m| m.modified())
            .expect("mtime1");

        let (_, _, stats2) = run_generate_once(&args).expect("second cached run");
        assert_eq!(stats2.written, 0);
        assert_eq!(stats2.unchanged, 1);
        let mtime2 = fs::metadata(&out_path)
            .and_then(|m| m.modified())
            .expect("mtime2");
        assert_eq!(mtime1, mtime2);

        fs::write(&schema_path, "type Query { ping: String! pong: Int! }\n")
            .expect("update schema");
        let (_, _, stats3) = run_generate_once(&args).expect("third cached run after edit");
        assert_eq!(stats3.written, 1);
        assert_eq!(stats3.unchanged, 0);

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_fixture_74_fullstack_codegen_yml_matches_expected_byte_for_byte() {
        let fixture_dir = Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../../parity/fixtures/74_fullstack_schema_ops_and_resolvers");
        let dir = temp_dir("fixture74");
        for name in ["schema.graphql", "operations.graphql", "codegen.yml"] {
            fs::copy(fixture_dir.join(name), dir.join(name)).expect("copy fixture file");
        }

        let args = GenerateArgs {
            config: Some(dir.join("codegen.yml")),
            ..GenerateArgs::default()
        };
        run_generate_once(&args).expect("run fixture 74 fullstack codegen.yml");

        for out_name in [
            "resolvers.ts",
            "operations.ts",
            "possibleTypes.ts",
            "possibleTypes.json",
        ] {
            let exp = fs::read_to_string(fixture_dir.join("expected").join(out_name))
                .expect("read expected");
            let act = fs::read_to_string(dir.join(out_name)).expect("read actual");
            assert_eq!(act, exp, "mismatch in {out_name}");
        }

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_overwrite_false_preserves_existing_file_and_writes_missing_file() {
        let dir = temp_dir("overwrite_false");
        fs::write(dir.join("schema.graphql"), "type Query { ok: Boolean! }\n")
            .expect("write schema");
        fs::create_dir_all(dir.join("out")).expect("create out");
        let existing_path = dir.join("out/existing.ts");
        let fresh_path = dir.join("out/fresh.ts");
        fs::write(&existing_path, "// hand-edited do not clobber\n").expect("write existing");

        let cfg_path = dir.join("codegen.yml");
        fs::write(
            &cfg_path,
            r#"
overwrite: false
schema: schema.graphql
generates:
  out/existing.ts:
    plugins:
      - typescript
  out/fresh.ts:
    plugins:
      - typescript
"#,
        )
        .expect("write config");

        let args = GenerateArgs {
            config: Some(cfg_path.clone()),
            ..GenerateArgs::default()
        };
        let (_, _, stats) = run_generate_once(&args).expect("generate with overwrite: false");
        assert_eq!(stats.written, 1);
        assert_eq!(
            fs::read_to_string(&existing_path).expect("read existing"),
            "// hand-edited do not clobber\n"
        );
        assert!(fs::read_to_string(&fresh_path)
            .expect("read fresh")
            .contains("ok: Scalars['Boolean']['output'];"));

        let check_args = GenerateArgs {
            config: Some(cfg_path),
            check: true,
            ..GenerateArgs::default()
        };
        run_generate(&check_args).expect("check honors overwrite: false");

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_hooks_execute_and_respect_no_hooks_and_check_mode() {
        let dir = temp_dir("hooks");
        fs::write(dir.join("schema.graphql"), "type Query { ping: String! }\n")
            .expect("write schema");
        let log_file = dir.join("hook-log.txt");
        let cfg_path = dir.join("codegen.json");
        let cfg_json = serde_json::json!({
            "schema": "schema.graphql",
            "hooks": {
                "afterOneFileWrite": [
                    format!("node -e \"const fs=require('fs');fs.appendFileSync('{}','one:'+process.argv.slice(1).join(',')+'\\n')\"", log_file.to_string_lossy())
                ],
                "afterAllFileWrite": [
                    format!("node -e \"const fs=require('fs');fs.appendFileSync('{}','all:'+process.argv.slice(1).join(',')+'\\n')\"", log_file.to_string_lossy())
                ]
            },
            "generates": {
                "out/types.ts": {
                    "plugins": ["typescript"]
                }
            }
        });
        fs::write(
            &cfg_path,
            serde_json::to_string_pretty(&cfg_json).expect("json"),
        )
        .expect("write codegen.json");

        // 1. --no-hooks skips all hooks
        let no_hooks_args = GenerateArgs {
            config: Some(cfg_path.clone()),
            no_hooks: true,
            ..GenerateArgs::default()
        };
        run_generate_once(&no_hooks_args).expect("run with --no-hooks");
        assert!(!log_file.exists(), "--no-hooks must not run hooks");

        // 2. --check never writes or runs hooks
        let check_args = GenerateArgs {
            config: Some(cfg_path.clone()),
            check: true,
            ..GenerateArgs::default()
        };
        run_generate_once(&check_args).expect("run with --check");
        assert!(!log_file.exists(), "--check must not run hooks");

        // 3. Normal run executes afterOneFileWrite + afterAllFileWrite
        let normal_args = GenerateArgs {
            config: Some(cfg_path),
            profile: true,
            ..GenerateArgs::default()
        };
        run_generate_once(&normal_args).expect("run with hooks enabled");
        let log = fs::read_to_string(&log_file).expect("read hook log");
        assert!(
            log.contains("one:"),
            "expected afterOneFileWrite log: {log}"
        );
        assert!(
            log.contains("all:"),
            "expected afterAllFileWrite log: {log}"
        );
        assert!(
            log.contains("types.ts"),
            "expected written file arg in hook log: {log}"
        );

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_path_confinement_blocks_traversal_and_allows_explicit_override() {
        let outer = temp_dir("confinement");
        let project = outer.join("project");
        fs::create_dir_all(&project).expect("create project");
        fs::write(
            project.join("schema.graphql"),
            "type Query { ok: Boolean! }\n",
        )
        .expect("write schema");
        fs::write(
            outer.join("secret.graphql"),
            "type Query { secret: String! }\n",
        )
        .expect("write outer schema");

        // Malicious output traversal `../pwned.ts`
        let bad_out_cfg = project.join("bad-out.yml");
        fs::write(
            &bad_out_cfg,
            "schema: schema.graphql\ngenerates:\n  ../pwned.ts:\n    plugins:\n      - typescript\n",
        )
        .expect("write bad-out.yml");
        let err = run_generate_once(&GenerateArgs {
            config: Some(bad_out_cfg.clone()),
            ..GenerateArgs::default()
        })
        .expect_err("traversal output path must be rejected");
        assert!(
            err.contains("path confinement error"),
            "unexpected error: {err}"
        );
        assert!(!outer.join("pwned.ts").exists());

        // Malicious schema glob traversal `../*.graphql`
        let bad_glob_cfg = project.join("bad-glob.yml");
        fs::write(
            &bad_glob_cfg,
            "schema: \"../*.graphql\"\ngenerates:\n  out.ts:\n    plugins:\n      - typescript\n",
        )
        .expect("write bad-glob.yml");
        let glob_err = run_generate_once(&GenerateArgs {
            config: Some(bad_glob_cfg),
            ..GenerateArgs::default()
        })
        .expect_err("traversal glob pattern must be rejected");
        assert!(
            glob_err.contains("path confinement error"),
            "unexpected glob error: {glob_err}"
        );

        // Explicit opt-in `--allow-unsafe-paths` permits it
        run_generate_once(&GenerateArgs {
            config: Some(bad_out_cfg),
            allow_unsafe_paths: true,
            ..GenerateArgs::default()
        })
        .expect("explicit --allow-unsafe-paths succeeds");
        assert!(outer.join("pwned.ts").exists());

        let _ = fs::remove_dir_all(&outer);
    }

    #[test]
    fn cli_check_reports_exact_drift_with_zero_disk_writes_and_respects_silent_and_errors_only() {
        let dir = temp_dir("check_drift");
        let schema_path = dir.join("schema.graphql");
        let out_path = dir.join("types.ts");
        fs::write(&schema_path, "type Query { ok: Boolean! }\n").expect("write schema");
        let original = "// intentionally drifted\nexport type Stale = number;\n";
        fs::write(&out_path, original).expect("write drifted file");

        let err = run_generate_once(&GenerateArgs {
            schema: vec![schema_path.to_string_lossy().to_string()],
            output: Some(out_path.clone()),
            check: true,
            errors_only: true,
            ..GenerateArgs::default()
        })
        .expect_err("--check must fail on drift");
        assert!(
            err.contains("first diff at line 1"),
            "unexpected drift msg: {err}"
        );
        assert_eq!(
            fs::read_to_string(&out_path).expect("read unchanged"),
            original,
            "--check must never modify disk"
        );

        // --silent + --profile + schema-ast plugin
        let sdl_out = dir.join("printed.graphql");
        run_generate_once(&GenerateArgs {
            schema: vec![schema_path.to_string_lossy().to_string()],
            output: Some(sdl_out.clone()),
            plugins: vec!["schema-ast".to_string()],
            silent: true,
            profile: true,
            ..GenerateArgs::default()
        })
        .expect("schema-ast plugin via CLI");
        let sdl = fs::read_to_string(&sdl_out).expect("read printed.graphql");
        assert!(sdl.contains("type Query {"));
        assert!(sdl.contains("ok: Boolean!"));

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_validate_subcommand_reports_spans_and_passes_valid_project() {
        let dir = temp_dir("validate_cmd");
        let schema_path = dir.join("schema.graphql");
        let ops_path = dir.join("ops.graphql");
        fs::write(
            &schema_path,
            "type User { id: ID! name: String! }\ntype Query { user(id: ID!): User }\n",
        )
        .expect("write schema");
        fs::write(
            &ops_path,
            "fragment Unused on User { id }\nquery Bad($u: User) {\n  user(id: \"1\") {\n    missingField\n  }\n}\n",
        )
        .expect("write bad ops");

        let bad_args = ValidateArgs {
            schema: vec![schema_path.to_string_lossy().to_string()],
            documents: vec![ops_path.to_string_lossy().to_string()],
            format: "json".to_string(),
            silent: true,
            ..ValidateArgs::default()
        };
        let report = run_validate_report(&bad_args).expect("validate report");
        assert!(report.has_errors());
        assert!(report
            .diagnostics
            .iter()
            .any(|d| d.rule == "NoUnusedFragments"));
        assert!(report
            .diagnostics
            .iter()
            .any(|d| d.rule == "FieldsOnCorrectType"));
        assert!(report
            .diagnostics
            .iter()
            .any(|d| d.rule == "VariablesAreInputTypes"));
        assert!(run_validate(&bad_args).is_err());

        // Fix operations -> passes cleanly
        fs::write(
            &ops_path,
            "fragment Used on User { id name }\nquery Good($id: ID!) {\n  user(id: $id) {\n    ...Used\n  }\n}\n",
        )
        .expect("write good ops");
        run_validate(&bad_args).expect("valid project passes validate");

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_incremental_watch_engine_500_files_skips_unchanged_targets_and_files() {
        let dir = temp_dir("watch_500");
        fs::create_dir_all(dir.join("shared")).expect("mkdir shared");
        fs::write(
            dir.join("schema.graphql"),
            "type User { id: ID! name: String! role: String! }\ntype Query { user(id: ID!): User }\n",
        )
        .expect("write schema");
        fs::write(
            dir.join("shared/user.graphql"),
            "fragment SharedUser on User { id name }\n",
        )
        .expect("write shared frag");

        for i in 0..499 {
            let mod_dir = dir.join(format!("src/m{:02}", i / 25));
            fs::create_dir_all(&mod_dir).expect("mkdir mod");
            if i % 2 == 0 {
                let path = mod_dir.join(format!("Comp{i:03}.vue"));
                let q = if i < 4 {
                    format!("query Q{i}($id: ID!) {{ user(id: $id) {{ ...SharedUser }} }}")
                } else {
                    format!("query Q{i}($id: ID!) {{ user(id: $id) {{ id }} }}")
                };
                fs::write(
                    path,
                    format!("<template><div /></template>\n<script setup lang=\"ts\">\nconst Q = graphql(`{q}`);\n</script>\n"),
                )
                .expect("write vue");
            } else {
                let path = mod_dir.join(format!("op{i:03}.ts"));
                fs::write(
                    path,
                    format!("export const Q = graphql(`query Q{i}($id: ID!) {{ user(id: $id) {{ id name }} }}`);\n"),
                )
                .expect("write ts");
            }
        }

        let cfg_path = dir.join("codegen.yml");
        fs::write(
            &cfg_path,
            r#"
schema: schema.graphql
documents:
  - "shared/**/*.graphql"
  - "src/**/*.vue"
  - "src/**/*.ts"
generates:
  types.ts:
    plugins:
      - typescript
  .:
    preset: near-operation-file
    presetConfig:
      extension: .generated.ts
      baseTypesPath: types.ts
      folder: __generated__
    plugins:
      - typescript-operations
    config:
      inlineFragmentTypes: combine
      useTypeImports: true
"#,
        )
        .expect("write codegen.yml");

        let args = GenerateArgs {
            config: Some(cfg_path),
            silent: true,
            ..GenerateArgs::default()
        };
        let (mut engine, init_stats) =
            IncrementalWatchEngine::init(&args).expect("init 500-file watch engine");
        assert_eq!(init_stats.written, 501); // types.ts + 500 sibling generated files

        let untouched_gen = dir.join("src/m01/__generated__/op025.generated.ts");
        let untouched_mtime = fs::metadata(&untouched_gen)
            .and_then(|m| m.modified())
            .expect("untouched mtime");
        let types_mtime = fs::metadata(dir.join("types.ts"))
            .and_then(|m| m.modified())
            .expect("types mtime");

        // Edit 1 .vue file -> ONLY 1 file written, types.ts target skipped, 499 siblings untouched!
        let edited_vue = dir.join("src/m04/Comp100.vue");
        fs::write(
            &edited_vue,
            "<template><div /></template>\n<script setup lang=\"ts\">\nconst Q = graphql(`query Q100($id: ID!) { user(id: $id) { id name role } }`);\n</script>\n",
        )
        .expect("edit 1 vue file");

        let stats = engine
            .apply_changes(&args, &[edited_vue], &[])
            .expect("incremental rebuild");
        assert_eq!(stats.targets_rebuilt, 1);
        assert_eq!(stats.targets_skipped, 1); // types.ts skipped!
        assert_eq!(stats.files_written, 1);
        assert_eq!(stats.affected_doc_files, 1);

        let rebuilt_content =
            fs::read_to_string(dir.join("src/m04/__generated__/Comp100.generated.ts"))
                .expect("read rebuilt");
        assert!(rebuilt_content.contains("role: string"));
        assert_eq!(
            fs::metadata(&untouched_gen)
                .and_then(|m| m.modified())
                .expect("mtime2"),
            untouched_mtime
        );
        assert_eq!(
            fs::metadata(dir.join("types.ts"))
                .and_then(|m| m.modified())
                .expect("types mtime2"),
            types_mtime
        );

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_codegen_ts_and_mjs_four_plus_simultaneous_outputs() {
        let dir = temp_dir("multi_target_ts_mjs");
        fs::write(
            dir.join("schema.graphql"),
            r#"
"""Public API"""
schema { query: Query }
scalar DateTime @specifiedBy(url: "https://scalars.graphql.org/andimarek/date-time")
interface Node { id: ID! }
type User implements Node { id: ID! name: String! createdAt: DateTime! }
type Query { user(id: ID!): User }
"#,
        )
        .expect("write schema");
        fs::write(
            dir.join("ops.graphql"),
            "fragment UserCard on User { id name }\nquery GetUser($id: ID!) { user(id: $id) { ...UserCard createdAt } }\n",
        )
        .expect("write ops");
        fs::write(
            dir.join("models.ts"),
            "export interface UserModel { id: string; name: string; createdAt: string; }\n",
        )
        .expect("write models");

        // 1. Real-world codegen.ts targeting 4+ simultaneous outputs
        let ts_cfg = dir.join("codegen.ts");
        fs::write(
            &ts_cfg,
            r#"
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'schema.graphql',
  documents: 'ops.graphql',
  generates: {
    'out/schema.graphql': {
      plugins: ['schema-ast'],
    },
    'out/introspection.json': {
      plugins: ['introspection'],
      config: {
        schemaDescription: true,
        specifiedByUrl: true,
      },
    },
    'out/gql/': {
      preset: 'client',
      presetConfig: {
        persistedDocuments: {
          mode: 'replaceDocumentWithHash',
          hashPropertyName: 'documentId',
        },
      },
      config: {
        scalars: { DateTime: 'string' },
      },
    },
    'out/resolvers.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
      config: {
        scalars: { DateTime: 'string' },
        mappers: { User: '../models#UserModel' },
      },
    },
  },
};

export default config;
"#,
        )
        .expect("write codegen.ts");

        run_generate_once(&GenerateArgs {
            config: Some(ts_cfg),
            silent: true,
            ..GenerateArgs::default()
        })
        .expect("codegen.ts 4-target run");

        let sdl = fs::read_to_string(dir.join("out/schema.graphql")).expect("read schema.graphql");
        assert!(sdl.contains("type User implements Node"));
        let intro = fs::read_to_string(dir.join("out/introspection.json"))
            .expect("read introspection.json");
        let parsed_intro: Value = serde_json::from_str(&intro).expect("valid introspection json");
        assert_eq!(parsed_intro["__schema"]["description"], "Public API");
        let gql_ts =
            fs::read_to_string(dir.join("out/gql/graphql.ts")).expect("read gql/graphql.ts");
        assert!(gql_ts.contains("documentId"));
        let persisted = fs::read_to_string(dir.join("out/gql/persisted-documents.json"))
            .expect("read persisted-documents.json");
        assert!(persisted.contains("query GetUser"));
        let resolvers =
            fs::read_to_string(dir.join("out/resolvers.ts")).expect("read resolvers.ts");
        assert!(resolvers.contains("import { UserModel } from '../models';"));
        assert!(resolvers.contains("export type UserResolvers"));

        // 2. Real-world codegen.mjs targeting 4+ simultaneous outputs
        let mjs_cfg = dir.join("codegen.mjs");
        fs::write(
            &mjs_cfg,
            r#"
export default {
  schema: 'schema.graphql',
  documents: 'ops.graphql',
  generates: {
    'mjs-out/schema.graphql': { plugins: ['schema-ast'] },
    'mjs-out/introspection.json': { plugins: ['introspection'], config: { minify: true } },
    'mjs-out/gql/': { preset: 'client', config: { scalars: { DateTime: 'string' } } },
    'mjs-out/resolvers.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
      config: { scalars: { DateTime: 'string' }, mappers: { User: '../models#UserModel' } },
    },
    'mjs-out/possibleTypes.js': {
      plugins: ['fragment-matcher'],
      config: { apolloClientVersion: 3, module: 'commonjs' },
    },
  },
};
"#,
        )
        .expect("write codegen.mjs");

        run_generate_once(&GenerateArgs {
            config: Some(mjs_cfg),
            silent: true,
            ..GenerateArgs::default()
        })
        .expect("codegen.mjs 5-target run");

        let min_intro =
            fs::read_to_string(dir.join("mjs-out/introspection.json")).expect("read min intro");
        assert!(
            !min_intro.contains('\n'),
            "minified introspection must be single-line"
        );
        let cjs_fm = fs::read_to_string(dir.join("mjs-out/possibleTypes.js"))
            .expect("read possibleTypes.js");
        assert!(cjs_fm.starts_with("module.exports = "));

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn diff_cli_breaking_dangerous_safe_and_json_gate() {
        let dir = temp_dir("diff_cli_gate");
        let old_path = dir.join("old.graphql");
        let safe_new_path = dir.join("safe.graphql");
        let breaking_new_path = dir.join("breaking.graphql");
        let intro_path = dir.join("old.json");

        let old_sdl = r#"
enum Status { ACTIVE }
type User { id: ID! name: String! }
type Query { user(id: ID!): User }
"#;
        let safe_sdl = r#"
enum Status { ACTIVE ARCHIVED }
"""Account holder"""
type User { id: ID! name: String! bio: String }
type Query { user(id: ID!, includeDeleted: Boolean = false): User }
"#;
        let breaking_sdl = r#"
enum Status { ACTIVE }
type User { id: ID! name: String }
type Query { user(id: ID!, requiredToken: String!): User }
"#;
        fs::write(&old_path, old_sdl).expect("write old.graphql");
        fs::write(&safe_new_path, safe_sdl).expect("write safe.graphql");
        fs::write(&breaking_new_path, breaking_sdl).expect("write breaking.graphql");

        // Also generate introspection JSON from old_sdl and confirm diff(SDL, IntrospectionJSON) == empty
        let schema = build_schema(&[Source::new("old.graphql", old_sdl)]).expect("build old");
        let intro_json = generate_with_output_path(
            &schema,
            &[],
            &[Plugin::Introspection],
            &CodegenConfig::default(),
            Some("old.json"),
        )
        .expect("emit introspection");
        fs::write(&intro_path, intro_json).expect("write old.json");

        // 1. SDL vs Introspection JSON of same schema -> 0 changes, exit 0
        let same_args = DiffArgs {
            old_schema: old_path.to_string_lossy().into_owned(),
            new_schema: intro_path.to_string_lossy().into_owned(),
            json: true,
            allow_unsafe_paths: true,
            silent: true,
            ..DiffArgs::default()
        };
        let same_report = run_diff_report(&same_args).expect("diff sdl vs json");
        assert!(same_report.is_empty(), "unexpected diff: {:?}", same_report);
        assert_eq!(run_diff(&same_args).expect("run_diff"), ExitCode::SUCCESS);

        // 2. Safe + Dangerous changes -> exit 0 (exit 1 only with --fail-on-dangerous)
        let safe_args = DiffArgs {
            old_schema: old_path.to_string_lossy().into_owned(),
            new_schema: safe_new_path.to_string_lossy().into_owned(),
            json: false,
            allow_unsafe_paths: true,
            silent: true,
            ..DiffArgs::default()
        };
        let safe_report = run_diff_report(&safe_args).expect("diff safe");
        assert!(!safe_report.has_breaking_changes);
        assert_eq!(safe_report.dangerous_count, 1);
        assert!(safe_report.safe_count >= 3);
        assert_eq!(
            run_diff(&safe_args).expect("run_diff safe"),
            ExitCode::SUCCESS
        );

        let strict_dangerous_args = DiffArgs {
            fail_on_dangerous: true,
            ..safe_args.clone()
        };
        assert_eq!(
            run_diff(&strict_dangerous_args).expect("run_diff fail_on_dangerous"),
            ExitCode::FAILURE
        );

        // 3. Breaking changes -> exit 1 + valid JSON structure
        let breaking_args = DiffArgs {
            old_schema: old_path.to_string_lossy().into_owned(),
            new_schema: breaking_new_path.to_string_lossy().into_owned(),
            json: true,
            allow_unsafe_paths: true,
            silent: true,
            ..DiffArgs::default()
        };
        let breaking_report = run_diff_report(&breaking_args).expect("diff breaking");
        assert!(breaking_report.has_breaking_changes);
        assert_eq!(breaking_report.breaking_count, 2);
        let serialized = serde_json::to_string(&breaking_report).expect("json serialize");
        assert!(serialized.contains("\"BREAKING\""));
        assert!(serialized.contains("\"hasBreakingChanges\":true"));
        assert_eq!(
            run_diff(&breaking_args).expect("run_diff breaking"),
            ExitCode::FAILURE
        );

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_init_scaffolds_yml_and_ts_configs_and_roundtrips_with_confinement() {
        let dir = std::env::temp_dir().join(format!(
            "graphql_codegen_rs_init_test_{}_{}",
            std::process::id(),
            std::time::SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .map(|d| d.as_nanos())
                .unwrap_or(0)
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(dir.join("src/components")).expect("mkdir src/components");
        fs::create_dir_all(dir.join("node_modules/fake")).expect("mkdir node_modules");

        // Ignored node_modules file should never be discovered
        fs::write(
            dir.join("node_modules/fake/ignored.graphql"),
            "type Ignored { id: ID! }\n",
        )
        .expect("write ignored");
        fs::write(
            dir.join("schema.graphql"),
            "type User { id: ID! name: String! }\ntype Query { user(id: ID!): User }\n",
        )
        .expect("write schema");
        fs::write(
            dir.join("src/components/UserCard.vue"),
            r#"<script setup lang="ts">
import { gql } from 'graphql-tag';
export const USER_QUERY = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
    }
  }
`;
</script>
<template><div /></template>
"#,
        )
        .expect("write vue");
        fs::write(
            dir.join("src/queries.ts"),
            r#"import { gql } from 'graphql-tag';
export const USER_FRAG = gql`fragment UserBasic on User { id name }`;
"#,
        )
        .expect("write ts");

        // 1. Path confinement rejects escaping --output
        let escape_args = InitArgs {
            dir: dir.clone(),
            format: "yml".to_string(),
            preset: "client".to_string(),
            output: Some(PathBuf::from("../escaped-codegen.yml")),
            force: false,
            allow_unsafe_paths: false,
            silent: true,
        };
        let err = run_init(&escape_args).expect_err("escape path must be rejected");
        assert!(err.contains("path confinement error"), "got: {err}");

        // 2. Scaffold codegen.yml (client preset) and execute it with run_generate!
        let yml_args = InitArgs {
            dir: dir.clone(),
            format: "yml".to_string(),
            preset: "client".to_string(),
            output: None,
            force: false,
            allow_unsafe_paths: false,
            silent: true,
        };
        run_init(&yml_args).expect("init yml client");
        let yml_path = dir.join("codegen.yml");
        let yml_text = fs::read_to_string(&yml_path).expect("read codegen.yml");
        assert!(yml_text.contains("schema: \"schema.graphql\""));
        assert!(yml_text.contains("src/**/*.vue"));
        assert!(yml_text.contains("src/**/*.ts"));
        assert!(!yml_text.contains("node_modules"));
        assert!(yml_text.contains("preset: client"));

        // Refuses to overwrite without --force
        assert!(run_init(&yml_args).is_err());

        // Round-trip generated codegen.yml through run_generate!
        let gen_yml = GenerateArgs {
            config: Some(yml_path.clone()),
            silent: true,
            ..GenerateArgs::default()
        };
        run_generate(&gen_yml).expect("run_generate on scaffolded codegen.yml");
        assert!(dir.join("src/gql/graphql.ts").exists());
        assert!(dir.join("src/gql/gql.ts").exists());

        // 3. Scaffold codegen.ts (resolvers preset) and execute it with run_generate!
        let ts_res_args = InitArgs {
            dir: dir.clone(),
            format: "ts".to_string(),
            preset: "resolvers".to_string(),
            output: None,
            force: true,
            allow_unsafe_paths: false,
            silent: true,
        };
        run_init(&ts_res_args).expect("init ts resolvers");
        let ts_path = dir.join("codegen.ts");
        let ts_text = fs::read_to_string(&ts_path).expect("read codegen.ts");
        assert!(ts_text.contains("import type { CodegenConfig } from '@graphql-codegen/cli';"));
        assert!(ts_text.contains("typescript-resolvers"));
        let gen_ts = GenerateArgs {
            config: Some(ts_path.clone()),
            silent: true,
            ..GenerateArgs::default()
        };
        run_generate(&gen_ts).expect("run_generate on scaffolded codegen.ts");
        assert!(dir.join("src/resolvers-types.ts").exists());

        // 4. Scaffold near-operation-file YAML and execute it with run_generate!
        let nof_args = InitArgs {
            dir: dir.clone(),
            format: "yml".to_string(),
            preset: "near-operation-file".to_string(),
            output: Some(PathBuf::from("codegen.near.yml")),
            force: true,
            allow_unsafe_paths: false,
            silent: true,
        };
        run_init(&nof_args).expect("init near-operation-file");
        let gen_nof = GenerateArgs {
            config: Some(dir.join("codegen.near.yml")),
            silent: true,
            ..GenerateArgs::default()
        };
        run_generate(&gen_nof).expect("run_generate on near-operation-file");
        assert!(dir.join("src/types.ts").exists());
        assert!(dir.join("src/components/UserCard.generated.ts").exists());

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn cli_manifest_generates_deterministic_apq_sha256_and_sha1_with_confinement() {
        let dir = std::env::temp_dir().join(format!(
            "graphql_codegen_rs_manifest_test_{}_{}",
            std::process::id(),
            std::time::SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .map(|d| d.as_nanos())
                .unwrap_or(0)
        ));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(dir.join("src")).expect("mkdir src");

        fs::write(
            dir.join("schema.graphql"),
            "type Book { id: ID! title: String! author: String! }\ntype Query { book(id: ID!): Book books: [Book!]! }\n",
        )
        .expect("write schema");
        fs::write(
            dir.join("src/book.ts"),
            r#"import { gql } from 'graphql-tag';
export const BOOK_FIELDS = gql`fragment BookFields on Book { title author }`;
export const GET_BOOK = gql`query GetBook($id: ID!) { book(id: $id) { id ...BookFields } }`;
export const LIST_BOOKS = gql`query ListBooks { books { id title } }`;
"#,
        )
        .expect("write book.ts");
        let cfg_path = dir.join("codegen.yml");
        fs::write(
            &cfg_path,
            "schema: schema.graphql\ndocuments: src/**/*.ts\ngenerates:\n  src/gql/:\n    preset: client\n",
        )
        .expect("write codegen.yml");

        // 1. Confinement blocks escaping -o path
        let bad_out = ManifestArgs {
            config: Some(cfg_path.clone()),
            config_flag: None,
            output: dir.join("../escaped-manifest.json"),
            alg: "sha256".to_string(),
            raw_hash: false,
            schema: Vec::new(),
            documents: Vec::new(),
            headers: Vec::new(),
            allow_unsafe_paths: false,
            silent: true,
        };
        let err = run_manifest(&bad_out).expect_err("escape manifest path must fail");
        assert!(err.contains("path confinement error"), "got: {err}");

        // 2. sha256 manifest
        let out_256 = dir.join("persisted-sha256.json");
        let args_256 = ManifestArgs {
            config: Some(cfg_path.clone()),
            config_flag: None,
            output: out_256.clone(),
            alg: "sha256".to_string(),
            raw_hash: false,
            schema: Vec::new(),
            documents: Vec::new(),
            headers: Vec::new(),
            allow_unsafe_paths: false,
            silent: true,
        };
        run_manifest(&args_256).expect("run_manifest sha256");
        let body_a = fs::read_to_string(&out_256).expect("read persisted-sha256.json");
        run_manifest(&args_256).expect("run_manifest sha256 repeat");
        let body_b = fs::read_to_string(&out_256).expect("read repeat");
        assert_eq!(body_a, body_b, "manifest output must be deterministic");

        let parsed: serde_json::Map<String, Value> =
            serde_json::from_str(&body_a).expect("valid JSON object");
        assert_eq!(parsed.len(), 2);
        for (k, v) in &parsed {
            assert!(k.starts_with("sha256:"), "expected sha256: prefix, got {k}");
            let doc = v.as_str().expect("string doc");
            assert_eq!(
                *k,
                graphql_codegen_core::generate_document_hash(doc, "sha256").expect("hash check")
            );
        }

        // 3. sha1 manifest
        let out_1 = dir.join("persisted-sha1.json");
        let args_1 = ManifestArgs {
            output: out_1.clone(),
            alg: "sha1".to_string(),
            ..args_256
        };
        run_manifest(&args_1).expect("run_manifest sha1");
        let parsed_1: serde_json::Map<String, Value> =
            serde_json::from_str(&fs::read_to_string(&out_1).expect("read sha1"))
                .expect("valid JSON");
        assert_eq!(parsed_1.len(), 2);
        for (k, v) in &parsed_1 {
            assert_eq!(k.len(), 40);
            let doc = v.as_str().expect("string doc");
            assert_eq!(
                *k,
                graphql_codegen_core::generate_document_hash(doc, "sha1").expect("sha1 check")
            );
        }

        let _ = fs::remove_dir_all(&dir);
    }
}
