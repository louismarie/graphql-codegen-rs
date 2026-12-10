#![forbid(unsafe_code)]

use clap::{Parser, Subcommand};
use graphql_codegen_core::{
    build_schema, declared_symbols, fetch_introspection_schema, generate_client_preset,
    generate_near_operation_files, generate_with, generate_with_output_path, parse_documents,
    write_if_changed, AddPluginConfig, ClientPresetConfig, CodegenConfig, IncrementalGraph,
    NearOperationFileConfig, PersistedDocumentsConfig, PersistedDocumentsMode, Plugin, Source,
    WriteOutcome,
};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::io::{Read, Write};
use std::net::TcpListener;
use std::path::{Path, PathBuf};
use std::process::Command as ProcessCommand;
use std::thread;
use std::time::{Duration, Instant};

#[derive(Debug, Parser)]
#[command(name = "graphql_codegen-parity")]
struct Cli {
    #[command(subcommand)]
    command: Command,
}

#[derive(Debug, Subcommand)]
enum Command {
    /// Run differential parity checks across all fixtures in parity/manifest.json.
    Verify {
        /// Fail with non-zero exit code if any fixture fails.
        #[arg(long)]
        strict: bool,
        /// Run the live upstream @graphql-codegen/cli oracle and tsc --noEmit --strict.
        #[arg(long)]
        live_oracle: bool,
    },
    /// Benchmark graphql-codegen-rs against upstream @graphql-codegen/cli on stress fixtures.
    Bench {
        /// Fixture ID(s) to benchmark (defaults to 90_stress_200_types and 91_stress_1000_types).
        #[arg(long)]
        fixture: Vec<String>,
        /// Number of steady-state Rust benchmark iterations.
        #[arg(long, default_value_t = 15)]
        rust_iters: usize,
        /// Number of steady-state upstream oracle iterations.
        #[arg(long, default_value_t = 3)]
        oracle_iters: usize,
    },
    /// Diff Rust output against the recorded `expected/` of arbitrary fixture directories
    /// (handy for scratch fixtures recorded with `node oracle/run-oracle.mjs record --fixtures <dir>`).
    Check {
        /// Fixture directories to check.
        dirs: Vec<PathBuf>,
        /// Write Rust outputs to `<dir>/rust-out/` for inspection.
        #[arg(long)]
        write: bool,
    },
}

#[derive(Debug, Deserialize)]
struct Manifest {
    repo: String,
    upstream: String,
    cases: Vec<ManifestCase>,
}

#[derive(Debug, Deserialize)]
struct ManifestCase {
    id: String,
    #[serde(default)]
    category: String,
    description: String,
    fixture: String,
}

#[derive(Debug, Clone, Deserialize, Default)]
#[serde(rename_all = "camelCase")]
struct FixtureMeta {
    #[serde(default)]
    mode: String,
    #[serde(default)]
    schema_source: String,
    #[serde(default)]
    headers: BTreeMap<String, String>,
    #[serde(default)]
    add: Vec<serde_json::Value>,
    #[serde(default)]
    add_after: Vec<serde_json::Value>,
    #[serde(default)]
    js_module: bool,
    #[serde(default)]
    preset_config: serde_json::Value,
    #[serde(default)]
    near_op_plugins: Vec<String>,
    #[serde(default)]
    near_op_base_plugins: Vec<String>,
    #[serde(default)]
    named_ops_plugins: Vec<String>,
    #[serde(default)]
    apollo_helpers_plugins: Vec<String>,
    #[serde(default)]
    document_nodes_plugins: Vec<String>,
    #[serde(default)]
    resolvers_config: Option<serde_json::Value>,
    #[serde(default)]
    introspection_config: Option<serde_json::Value>,
    #[serde(default)]
    sdk_config: Option<serde_json::Value>,
    #[serde(default)]
    graphql_request_config: Option<serde_json::Value>,
    #[serde(default)]
    named_operations_config: Option<serde_json::Value>,
    #[serde(default)]
    apollo_client_helpers_config: Option<serde_json::Value>,
    #[serde(default)]
    document_nodes_config: Option<serde_json::Value>,
    #[serde(default)]
    include_fragment_matcher: bool,
    #[serde(default)]
    include_sdk: bool,
    #[serde(default)]
    include_graphql_request_sdk: bool,
    #[serde(default)]
    include_named_operations: bool,
    #[serde(default)]
    include_apollo_client_helpers: bool,
    #[serde(default)]
    include_document_nodes: bool,
    #[serde(default)]
    verify_cache_noop: bool,
    #[serde(default)]
    expect_error: bool,
}

#[derive(Debug, Deserialize)]
struct OracleLiveReport {
    upstream: BTreeMap<String, Option<String>>,
    fixtures: Vec<OracleFixtureTiming>,
}

#[derive(Debug, Deserialize)]
struct OracleFixtureTiming {
    id: String,
    median_ms: f64,
}

#[derive(Debug, Deserialize)]
struct TscFileResult {
    pass: bool,
    errors: Vec<String>,
}

#[derive(Debug, Serialize)]
struct CaseReport {
    id: String,
    category: String,
    mode: String,
    description: String,
    passed: bool,
    files_compared: usize,
    live_oracle_exact: Option<bool>,
    tsc_passed: Option<bool>,
    symbols_emitted: usize,
    elapsed_us: u128,
    upstream_median_ms: Option<f64>,
    detail: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct BenchEntry {
    fixture: String,
    types_bytes: usize,
    operations_bytes: usize,
    #[serde(default)]
    resolvers_bytes: usize,
    rust_iters: usize,
    rust_median_ms: f64,
    rust_min_ms: f64,
    oracle_iters: usize,
    upstream_median_ms: Option<f64>,
    speedup: Option<f64>,
}

#[derive(Debug, Serialize, Deserialize)]
struct IncrementalWatchBench {
    workspace_files: usize,
    affected_files: usize,
    iters: usize,
    median_ms: f64,
    min_ms: f64,
}

#[derive(Debug, Serialize, Deserialize)]
struct Monorepo1000Bench {
    total_files: usize,
    tsx_files: usize,
    vue_files: usize,
    graphql_files: usize,
    generated_files: usize,
    generated_bytes: usize,
    cold_in_process_median_ms: f64,
    cold_in_process_min_ms: f64,
    cold_cli_ms: Option<f64>,
    warm_cache_cli_ms: Option<f64>,
    upstream_cold_median_ms: Option<f64>,
    cold_speedup: Option<f64>,
    warm_watch_leaf_affected: usize,
    warm_watch_leaf_median_ms: f64,
    warm_watch_leaf_min_ms: f64,
    warm_watch_fragment_affected: usize,
    warm_watch_fragment_median_ms: f64,
    warm_watch_fragment_min_ms: f64,
    iters: usize,
}

#[derive(Debug, Serialize, Deserialize)]
struct BenchSuiteReport {
    benchmarks: Vec<BenchEntry>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    incremental_watch: Option<IncrementalWatchBench>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    monorepo_1000: Option<Monorepo1000Bench>,
}

#[derive(Debug, Serialize)]
struct ParityReport {
    repo: String,
    upstream: String,
    upstream_versions: BTreeMap<String, String>,
    passed: usize,
    total: usize,
    pass_rate_pct: f64,
    live_oracle: bool,
    tsc_passed: Option<usize>,
    tsc_total: Option<usize>,
    cases: Vec<CaseReport>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum FixtureMode {
    Standard,
    ClientPreset,
    NearOperationFile,
    TypedDocumentNode,
    GenericSdk,
    GraphqlRequest,
    VueApollo,
    ReactApollo,
    Resolvers,
    FragmentMatcher,
    SchemaAst,
    Introspection,
    IntrospectionRoundtrip,
    NamedOperationsObject,
    ApolloClientHelpers,
    DocumentNodes,
    MultiTarget,
    Fullstack,
}

impl FixtureMode {
    fn as_str(self) -> &'static str {
        match self {
            FixtureMode::Standard => "standard",
            FixtureMode::ClientPreset => "client-preset",
            FixtureMode::NearOperationFile => "near-operation-file",
            FixtureMode::TypedDocumentNode => "typed-document-node",
            FixtureMode::GenericSdk => "generic-sdk",
            FixtureMode::GraphqlRequest => "graphql-request",
            FixtureMode::VueApollo => "vue-apollo",
            FixtureMode::ReactApollo => "react-apollo",
            FixtureMode::Resolvers => "resolvers",
            FixtureMode::FragmentMatcher => "fragment-matcher",
            FixtureMode::SchemaAst => "schema-ast",
            FixtureMode::Introspection => "introspection",
            FixtureMode::IntrospectionRoundtrip => "introspection-roundtrip",
            FixtureMode::NamedOperationsObject => "named-operations-object",
            FixtureMode::ApolloClientHelpers => "apollo-client-helpers",
            FixtureMode::DocumentNodes => "document-nodes",
            FixtureMode::MultiTarget => "multi-target",
            FixtureMode::Fullstack => "fullstack",
        }
    }
}

#[derive(Debug)]
struct FixtureInputs {
    mode: FixtureMode,
    http_introspection: bool,
    js_module: bool,
    verify_cache_noop: bool,
    expect_error: bool,
    headers: Vec<(String, String)>,
    add_plugins: Vec<Plugin>,
    add_after_plugins: Vec<Plugin>,
    preset_config: serde_json::Value,
    near_op_plugins: Vec<Plugin>,
    near_op_base_plugins: Vec<Plugin>,
    named_ops_plugins: Vec<Plugin>,
    apollo_helpers_plugins: Vec<Plugin>,
    document_nodes_plugins: Vec<Plugin>,
    resolvers_config: Option<CodegenConfig>,
    introspection_config: Option<CodegenConfig>,
    sdk_config: Option<CodegenConfig>,
    graphql_request_config: Option<CodegenConfig>,
    named_operations_config: Option<CodegenConfig>,
    apollo_client_helpers_config: Option<CodegenConfig>,
    document_nodes_config: Option<CodegenConfig>,
    include_fragment_matcher: bool,
    include_sdk: bool,
    include_graphql_request_sdk: bool,
    include_named_operations: bool,
    include_apollo_client_helpers: bool,
    include_document_nodes: bool,
    schema: Vec<Source>,
    documents: Vec<Source>,
    config: CodegenConfig,
    consumer_path: Option<PathBuf>,
    support_dir: Option<PathBuf>,
}

fn has_fixture_schema(dir: &Path) -> bool {
    dir.join("schema.graphql").exists()
        || dir.join("schema.json").exists()
        || dir.join("schemas").exists()
}

fn walk_files_sorted(dir: &Path) -> Result<Vec<PathBuf>, Box<dyn std::error::Error>> {
    let mut out = Vec::new();
    for entry in fs::read_dir(dir)? {
        let entry = entry?;
        let path = entry.path();
        if path.is_dir() {
            out.extend(walk_files_sorted(&path)?);
        } else if path.is_file() {
            out.push(path);
        }
    }
    out.sort();
    Ok(out)
}

fn load_fixture_inputs(dir: &Path) -> Result<FixtureInputs, Box<dyn std::error::Error>> {
    let schemas_dir = dir.join("schemas");
    let schema_json_path = dir.join("schema.json");
    let schema_sdl_path = dir.join("schema.graphql");

    let schema = if schemas_dir.exists() {
        let files = walk_files_sorted(&schemas_dir)?;
        let mut out = Vec::with_capacity(files.len());
        for f in files {
            let rel = f
                .strip_prefix(&schemas_dir)?
                .to_string_lossy()
                .replace('\\', "/");
            let body = fs::read_to_string(&f)
                .map_err(|e| format!("failed to read {}: {e}", f.display()))?;
            out.push(Source::new(rel, body));
        }
        out
    } else if schema_json_path.exists() {
        let body = fs::read_to_string(&schema_json_path)
            .map_err(|e| format!("failed to read {}: {e}", schema_json_path.display()))?;
        vec![Source::new("schema.json", body)]
    } else {
        let schema_body = fs::read_to_string(&schema_sdl_path)
            .map_err(|e| format!("failed to read {}: {e}", schema_sdl_path.display()))?;
        vec![Source::new("schema.graphql", schema_body)]
    };

    let meta_path = dir.join("fixture.json");
    let meta: FixtureMeta = if meta_path.exists() {
        serde_json::from_str(&fs::read_to_string(&meta_path)?)?
    } else {
        FixtureMeta::default()
    };
    let mode = match meta.mode.as_str() {
        "" | "standard" => FixtureMode::Standard,
        "client-preset" => FixtureMode::ClientPreset,
        "near-operation-file" => FixtureMode::NearOperationFile,
        "typed-document-node" => FixtureMode::TypedDocumentNode,
        "generic-sdk" => FixtureMode::GenericSdk,
        "graphql-request" => FixtureMode::GraphqlRequest,
        "vue-apollo" => FixtureMode::VueApollo,
        "react-apollo" => FixtureMode::ReactApollo,
        "resolvers" => FixtureMode::Resolvers,
        "fragment-matcher" => FixtureMode::FragmentMatcher,
        "schema-ast" => FixtureMode::SchemaAst,
        "introspection" => FixtureMode::Introspection,
        "introspection-roundtrip" => FixtureMode::IntrospectionRoundtrip,
        "named-operations-object" => FixtureMode::NamedOperationsObject,
        "apollo-client-helpers" => FixtureMode::ApolloClientHelpers,
        "document-nodes" => FixtureMode::DocumentNodes,
        "multi-target" => FixtureMode::MultiTarget,
        "fullstack" => FixtureMode::Fullstack,
        other => return Err(format!("unsupported fixture mode \"{other}\"").into()),
    };
    let http_introspection = meta.schema_source == "http-introspection";
    let js_module = meta.js_module;
    let verify_cache_noop = meta.verify_cache_noop;
    let expect_error = meta.expect_error;
    let headers: Vec<(String, String)> = meta.headers.into_iter().collect();
    let mut add_plugins = Vec::with_capacity(meta.add.len());
    for item in &meta.add {
        add_plugins.push(Plugin::Add(AddPluginConfig::from_value(item)?));
    }
    let mut add_after_plugins = Vec::with_capacity(meta.add_after.len());
    for item in &meta.add_after {
        add_after_plugins.push(Plugin::Add(AddPluginConfig::from_value(item)?));
    }
    let mut near_op_plugins = Vec::with_capacity(meta.near_op_plugins.len());
    for name in &meta.near_op_plugins {
        near_op_plugins.push(Plugin::from_name(name)?);
    }
    let mut near_op_base_plugins = Vec::with_capacity(meta.near_op_base_plugins.len());
    for name in &meta.near_op_base_plugins {
        near_op_base_plugins.push(Plugin::from_name(name)?);
    }
    let mut named_ops_plugins = Vec::with_capacity(meta.named_ops_plugins.len());
    for name in &meta.named_ops_plugins {
        named_ops_plugins.push(Plugin::from_name(name)?);
    }
    let mut apollo_helpers_plugins = Vec::with_capacity(meta.apollo_helpers_plugins.len());
    for name in &meta.apollo_helpers_plugins {
        apollo_helpers_plugins.push(Plugin::from_name(name)?);
    }
    let mut document_nodes_plugins = Vec::with_capacity(meta.document_nodes_plugins.len());
    for name in &meta.document_nodes_plugins {
        document_nodes_plugins.push(Plugin::from_name(name)?);
    }
    let resolvers_config = match meta.resolvers_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let introspection_config = match meta.introspection_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let sdk_config = match meta.sdk_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let graphql_request_config = match meta.graphql_request_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let named_operations_config = match meta.named_operations_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let apollo_client_helpers_config = match meta.apollo_client_helpers_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let document_nodes_config = match meta.document_nodes_config {
        Some(v) => Some(CodegenConfig::from_json(&v.to_string())?),
        None => None,
    };
    let include_fragment_matcher = meta.include_fragment_matcher;
    let include_sdk = meta.include_sdk;
    let include_graphql_request_sdk = meta.include_graphql_request_sdk;
    let include_named_operations = meta.include_named_operations;
    let include_apollo_client_helpers = meta.include_apollo_client_helpers;
    let include_document_nodes = meta.include_document_nodes;

    let docs_dir = dir.join("documents");
    let ops_path = dir.join("operations.graphql");
    let documents = if docs_dir.exists() {
        let files = walk_files_sorted(&docs_dir)?;
        let mut out = Vec::new();
        for f in files {
            let rel = f
                .strip_prefix(&docs_dir)?
                .to_string_lossy()
                .replace('\\', "/");
            if rel.ends_with(".generated.ts") {
                continue;
            }
            let body = fs::read_to_string(&f)
                .map_err(|e| format!("failed to read {}: {e}", f.display()))?;
            out.push(Source::new(rel, body));
        }
        out
    } else if ops_path.exists() {
        let ops_body = fs::read_to_string(&ops_path)
            .map_err(|e| format!("failed to read {}: {e}", ops_path.display()))?;
        vec![Source::new("operations.graphql", ops_body)]
    } else {
        Vec::new()
    };

    let config_path = dir.join("config.json");
    let config = if config_path.exists() {
        let cfg_str = fs::read_to_string(&config_path)
            .map_err(|e| format!("failed to read {}: {e}", config_path.display()))?;
        CodegenConfig::from_json(&cfg_str)?
    } else {
        CodegenConfig::default()
    };

    let consumer_path = dir.join("consumer.ts");
    let consumer_path = if consumer_path.exists() {
        Some(consumer_path)
    } else {
        None
    };

    let support_dir = dir.join("support");
    let support_dir = if support_dir.exists() {
        Some(support_dir)
    } else {
        None
    };

    Ok(FixtureInputs {
        mode,
        http_introspection,
        js_module,
        verify_cache_noop,
        expect_error,
        headers,
        add_plugins,
        add_after_plugins,
        preset_config: meta.preset_config,
        near_op_plugins,
        near_op_base_plugins,
        named_ops_plugins,
        apollo_helpers_plugins,
        document_nodes_plugins,
        resolvers_config,
        introspection_config,
        sdk_config,
        graphql_request_config,
        named_operations_config,
        apollo_client_helpers_config,
        document_nodes_config,
        include_fragment_matcher,
        include_sdk,
        include_graphql_request_sdk,
        include_named_operations,
        include_apollo_client_helpers,
        include_document_nodes,
        schema,
        documents,
        config,
        consumer_path,
        support_dir,
    })
}

fn parse_client_preset_cfg(val: &serde_json::Value) -> ClientPresetConfig {
    let mut out = ClientPresetConfig::default();
    if let Some(obj) = val.as_object() {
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
                serde_json::Value::Bool(b) => out.fragment_masking = *b,
                serde_json::Value::Object(m) => {
                    out.fragment_masking = true;
                    if let Some(fn_name) = m.get("unmaskFunctionName").and_then(|v| v.as_str()) {
                        out.unmask_function_name = fn_name.to_string();
                    }
                }
                _ => {}
            }
        }
        if let Some(pd) = obj.get("persistedDocuments") {
            match pd {
                serde_json::Value::Bool(true) => {
                    out.persisted_documents = Some(PersistedDocumentsConfig::default());
                }
                serde_json::Value::Bool(false) | serde_json::Value::Null => {
                    out.persisted_documents = None;
                }
                serde_json::Value::Object(pd_obj) => {
                    let mut cfg = PersistedDocumentsConfig::default();
                    if let Some(prop) = pd_obj.get("hashPropertyName").and_then(|v| v.as_str()) {
                        if !prop.is_empty() {
                            cfg.hash_property_name = prop.to_string();
                        }
                    }
                    if let Some(mode) = pd_obj.get("mode").and_then(|v| v.as_str()) {
                        if mode == "replaceDocumentWithHash" {
                            cfg.mode = PersistedDocumentsMode::ReplaceDocumentWithHash;
                        }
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
    }
    out
}

fn parse_near_op_cfg(val: &serde_json::Value) -> NearOperationFileConfig {
    let mut out = NearOperationFileConfig {
        extension: ".generated.ts".to_string(),
        base_types_path: "types.ts".to_string(),
        ..NearOperationFileConfig::default()
    };
    if let Some(obj) = val.as_object() {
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
    out
}

fn load_schema_via_mock_http(
    payload: String,
    headers: &[(String, String)],
) -> Result<graphql_codegen_core::Schema, Box<dyn std::error::Error>> {
    let listener = TcpListener::bind("127.0.0.1:0")?;
    let addr = listener.local_addr()?;
    let expected_headers = headers.to_vec();

    let handle = thread::spawn(move || -> Result<(), String> {
        let (mut stream, _) = listener.accept().map_err(|e| e.to_string())?;
        stream
            .set_read_timeout(Some(Duration::from_secs(5)))
            .map_err(|e| e.to_string())?;
        let mut raw = Vec::new();
        let mut chunk = [0u8; 4096];
        let header_end = loop {
            let n = stream.read(&mut chunk).map_err(|e| e.to_string())?;
            if n == 0 {
                return Err("unexpected EOF reading HTTP headers".into());
            }
            raw.extend_from_slice(&chunk[..n]);
            if let Some(pos) = raw.windows(4).position(|w| w == b"\r\n\r\n") {
                break pos + 4;
            }
        };
        let headers_str = String::from_utf8_lossy(&raw[..header_end]).to_string();
        let content_length: usize = headers_str
            .lines()
            .find_map(|line| {
                let (k, v) = line.split_once(':')?;
                if k.trim().eq_ignore_ascii_case("content-length") {
                    v.trim().parse::<usize>().ok()
                } else {
                    None
                }
            })
            .unwrap_or(0);
        while raw.len() < header_end + content_length {
            let n = stream.read(&mut chunk).map_err(|e| e.to_string())?;
            if n == 0 {
                break;
            }
            raw.extend_from_slice(&chunk[..n]);
        }
        let req = String::from_utf8_lossy(&raw).to_string();
        let req_lower = req.to_ascii_lowercase();
        for (hk, hv) in &expected_headers {
            let needle = format!("{}: {}", hk.to_ascii_lowercase(), hv.to_ascii_lowercase());
            if !req_lower.contains(&needle) {
                let err_body = r#"{"errors":[{"message":"unauthorized"}]}"#;
                let resp = format!(
                    "HTTP/1.1 401 Unauthorized\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
                    err_body.len(),
                    err_body
                );
                let _ = stream.write_all(resp.as_bytes());
                return Err(format!("mock server missing expected header `{hk}`"));
            }
        }
        if !req.contains("IntrospectionQuery") || !req.contains("__schema") {
            return Err("mock server did not receive IntrospectionQuery".into());
        }
        let resp = format!(
            "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
            payload.len(),
            payload
        );
        stream
            .write_all(resp.as_bytes())
            .map_err(|e| e.to_string())?;
        stream.flush().map_err(|e| e.to_string())?;
        Ok(())
    });

    let url = format!("http://{addr}/graphql");
    let schema_res = fetch_introspection_schema(&url, headers);
    let server_res = handle
        .join()
        .map_err(|_| "mock HTTP server thread panicked")?;
    server_res?;
    Ok(schema_res?)
}

/// Runs the Rust codegen engine for a fixture and returns a deterministic map of
/// `relative_output_path -> generated_ts`.
fn generate_fixture(
    inputs: &FixtureInputs,
) -> Result<BTreeMap<String, String>, Box<dyn std::error::Error>> {
    let schema = if inputs.http_introspection {
        let payload = inputs
            .schema
            .first()
            .map(|s| s.body.clone())
            .ok_or("http-introspection fixture missing schema.json payload")?;
        load_schema_via_mock_http(payload, &inputs.headers)?
    } else {
        build_schema(&inputs.schema)?
    };
    match inputs.mode {
        FixtureMode::Standard => {
            let documents = parse_documents(&inputs.documents)?;
            let mut ts_plugins = inputs.add_plugins.clone();
            ts_plugins.push(Plugin::Typescript);
            ts_plugins.extend(inputs.add_after_plugins.clone());
            let mut ops_plugins = inputs.add_plugins.clone();
            ops_plugins.push(Plugin::TypescriptOperations);
            ops_plugins.extend(inputs.add_after_plugins.clone());

            let types_ts = generate_with(&schema, &documents, &ts_plugins, &inputs.config)?;
            let ops_ts = generate_with(&schema, &documents, &ops_plugins, &inputs.config)?;
            let mut out = BTreeMap::new();
            out.insert("types.ts".to_string(), types_ts);
            out.insert("operations.ts".to_string(), ops_ts);
            Ok(out)
        }
        FixtureMode::ClientPreset => {
            let preset_cfg = parse_client_preset_cfg(&inputs.preset_config);
            let res =
                generate_client_preset(&schema, &inputs.documents, &inputs.config, &preset_cfg)?;
            Ok(res.files)
        }
        FixtureMode::NearOperationFile => {
            let mut preset_cfg = parse_near_op_cfg(&inputs.preset_config);
            preset_cfg.plugins = inputs.near_op_plugins.clone();
            let base_plugins = if inputs.near_op_base_plugins.is_empty() {
                vec![Plugin::Typescript]
            } else {
                inputs.near_op_base_plugins.clone()
            };
            let near = generate_near_operation_files(
                &schema,
                &inputs.documents,
                "",
                &inputs.config,
                &preset_cfg,
            )?;
            let mut out = near.files;
            if !preset_cfg.base_types_path.is_empty()
                && !preset_cfg.base_types_path.starts_with('~')
            {
                let types_ts = generate_with(&schema, &[], &base_plugins, &inputs.config)?;
                out.insert(preset_cfg.base_types_path, types_ts);
            }
            Ok(out)
        }
        FixtureMode::NamedOperationsObject => {
            let documents = parse_documents(&inputs.documents)?;
            let mut plugins = inputs.add_plugins.clone();
            if inputs.named_ops_plugins.is_empty() {
                plugins.push(Plugin::NamedOperationsObject);
            } else {
                plugins.extend(inputs.named_ops_plugins.iter().cloned());
            }
            plugins.extend(inputs.add_after_plugins.iter().cloned());
            let ts = generate_with_output_path(
                &schema,
                &documents,
                &plugins,
                &inputs.config,
                Some("named-operations.ts"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("named-operations.ts".to_string(), ts);
            Ok(out)
        }
        FixtureMode::ApolloClientHelpers => {
            let documents = parse_documents(&inputs.documents)?;
            let mut plugins = inputs.add_plugins.clone();
            if inputs.apollo_helpers_plugins.is_empty() {
                plugins.push(Plugin::TypescriptApolloClientHelpers);
            } else {
                plugins.extend(inputs.apollo_helpers_plugins.iter().cloned());
            }
            plugins.extend(inputs.add_after_plugins.iter().cloned());
            let ts = generate_with_output_path(
                &schema,
                &documents,
                &plugins,
                &inputs.config,
                Some("apollo-helpers.ts"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("apollo-helpers.ts".to_string(), ts);
            Ok(out)
        }
        FixtureMode::DocumentNodes => {
            let documents = parse_documents(&inputs.documents)?;
            let mut plugins = inputs.add_plugins.clone();
            if inputs.document_nodes_plugins.is_empty() {
                plugins.push(Plugin::TypescriptDocumentNodes);
            } else {
                plugins.extend(inputs.document_nodes_plugins.iter().cloned());
            }
            plugins.extend(inputs.add_after_plugins.iter().cloned());
            let ts = generate_with_output_path(
                &schema,
                &documents,
                &plugins,
                &inputs.config,
                Some("document-nodes.ts"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("document-nodes.ts".to_string(), ts);
            Ok(out)
        }
        FixtureMode::TypedDocumentNode => {
            let documents = parse_documents(&inputs.documents)?;
            let mut ts_plugins = inputs.add_plugins.clone();
            ts_plugins.push(Plugin::Typescript);
            ts_plugins.extend(inputs.add_after_plugins.clone());
            let mut doc_plugins = inputs.add_plugins.clone();
            doc_plugins.push(Plugin::TypescriptOperations);
            doc_plugins.extend(inputs.add_after_plugins.clone());
            doc_plugins.push(Plugin::TypedDocumentNode);

            let types_ts = generate_with(&schema, &documents, &ts_plugins, &inputs.config)?;
            let docs_ts = generate_with(&schema, &documents, &doc_plugins, &inputs.config)?;
            let mut out = BTreeMap::new();
            out.insert("types.ts".to_string(), types_ts);
            out.insert("documents.ts".to_string(), docs_ts);
            Ok(out)
        }
        FixtureMode::GenericSdk => {
            let documents = parse_documents(&inputs.documents)?;
            let mut plugins = inputs.add_plugins.clone();
            plugins.push(Plugin::TypescriptOperations);
            plugins.push(Plugin::TypescriptGenericSdk);
            plugins.extend(inputs.add_after_plugins.iter().cloned());
            let sdk_ts = generate_with_output_path(
                &schema,
                &documents,
                &plugins,
                &inputs.config,
                Some("sdk.ts"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("sdk.ts".to_string(), sdk_ts);
            Ok(out)
        }
        FixtureMode::GraphqlRequest => {
            let documents = parse_documents(&inputs.documents)?;
            let mut plugins = inputs.add_plugins.clone();
            plugins.push(Plugin::TypescriptOperations);
            plugins.push(Plugin::TypescriptGraphqlRequest);
            plugins.extend(inputs.add_after_plugins.iter().cloned());
            let sdk_ts = generate_with_output_path(
                &schema,
                &documents,
                &plugins,
                &inputs.config,
                Some("sdk.ts"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("sdk.ts".to_string(), sdk_ts);
            Ok(out)
        }
        FixtureMode::VueApollo => {
            let documents = parse_documents(&inputs.documents)?;
            let types_ts =
                generate_with(&schema, &documents, &[Plugin::Typescript], &inputs.config)?;
            let ops_ts = generate_with(
                &schema,
                &documents,
                &[Plugin::TypescriptOperations],
                &inputs.config,
            )?;
            let composables_ts = generate_with(
                &schema,
                &documents,
                &[Plugin::TypescriptOperations, Plugin::TypescriptVueApollo],
                &inputs.config,
            )?;
            let mut out = BTreeMap::new();
            out.insert("types.ts".to_string(), types_ts);
            out.insert("operations.ts".to_string(), ops_ts);
            out.insert("composables.ts".to_string(), composables_ts);
            Ok(out)
        }
        FixtureMode::ReactApollo => {
            let documents = parse_documents(&inputs.documents)?;
            let types_ts =
                generate_with(&schema, &documents, &[Plugin::Typescript], &inputs.config)?;
            let ops_ts = generate_with(
                &schema,
                &documents,
                &[Plugin::TypescriptOperations],
                &inputs.config,
            )?;
            let hooks_ts = generate_with(
                &schema,
                &documents,
                &[Plugin::TypescriptOperations, Plugin::TypescriptReactApollo],
                &inputs.config,
            )?;
            let mut out = BTreeMap::new();
            out.insert("types.ts".to_string(), types_ts);
            out.insert("operations.ts".to_string(), ops_ts);
            out.insert("hooks.ts".to_string(), hooks_ts);
            Ok(out)
        }
        FixtureMode::Resolvers => {
            let mut plugins = inputs.add_plugins.clone();
            plugins.push(Plugin::Typescript);
            plugins.push(Plugin::TypescriptResolvers);
            let resolvers_ts = generate_with(&schema, &[], &plugins, &inputs.config)?;
            let mut out = BTreeMap::new();
            out.insert("resolvers.ts".to_string(), resolvers_ts);
            Ok(out)
        }
        FixtureMode::FragmentMatcher => {
            let json_out = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::FragmentMatcher],
                &inputs.config,
                Some("possibleTypes.json"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("possibleTypes.json".to_string(), json_out);
            if inputs.js_module {
                let js_out = generate_with_output_path(
                    &schema,
                    &[],
                    &[Plugin::FragmentMatcher],
                    &inputs.config,
                    Some("possibleTypes.js"),
                )?;
                out.insert("possibleTypes.js".to_string(), js_out);
            }
            if !inputs.js_module || inputs.config.module.as_deref() != Some("commonjs") {
                let ts_out = generate_with_output_path(
                    &schema,
                    &[],
                    &[Plugin::FragmentMatcher],
                    &inputs.config,
                    Some("possibleTypes.ts"),
                )?;
                out.insert("possibleTypes.ts".to_string(), ts_out);
            }
            Ok(out)
        }
        FixtureMode::SchemaAst => {
            let sdl = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::SchemaAst],
                &inputs.config,
                Some("schema.graphql"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("schema.graphql".to_string(), sdl);
            Ok(out)
        }
        FixtureMode::Introspection => {
            let intro = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::Introspection],
                &inputs.config,
                Some("introspection.json"),
            )?;
            let mut out = BTreeMap::new();
            out.insert("introspection.json".to_string(), intro);
            Ok(out)
        }
        FixtureMode::IntrospectionRoundtrip => {
            let intro_cfg = inputs.introspection_config.clone().unwrap_or_default();
            let intro = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::Introspection],
                &intro_cfg,
                Some("introspection.json"),
            )?;
            let reloaded = graphql_codegen_core::schema_from_introspection_json(&intro)?;
            let documents = parse_documents(&inputs.documents)?;
            let types_from_json =
                generate_with(&reloaded, &documents, &[Plugin::Typescript], &inputs.config)?;
            let ops_from_json = generate_with(
                &reloaded,
                &documents,
                &[Plugin::TypescriptOperations],
                &inputs.config,
            )?;
            // Also assert bidirectional parity: SDL -> TS == SDL -> introspection JSON -> load -> TS
            let types_from_sdl =
                generate_with(&schema, &documents, &[Plugin::Typescript], &inputs.config)?;
            let ops_from_sdl = generate_with(
                &schema,
                &documents,
                &[Plugin::TypescriptOperations],
                &inputs.config,
            )?;
            if types_from_json != types_from_sdl {
                return Err("bidirectional round-trip mismatch in types.ts vs direct SDL".into());
            }
            if ops_from_json != ops_from_sdl {
                return Err(
                    "bidirectional round-trip mismatch in operations.ts vs direct SDL".into(),
                );
            }
            let mut out = BTreeMap::new();
            out.insert("introspection.json".to_string(), intro);
            out.insert("types.ts".to_string(), types_from_json);
            out.insert("operations.ts".to_string(), ops_from_json);
            Ok(out)
        }
        FixtureMode::MultiTarget => {
            let sdl = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::SchemaAst],
                &CodegenConfig::default(),
                Some("schema.graphql"),
            )?;
            let intro_cfg = inputs.introspection_config.clone().unwrap_or_default();
            let intro = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::Introspection],
                &intro_cfg,
                Some("introspection.json"),
            )?;
            let preset_cfg = parse_client_preset_cfg(&inputs.preset_config);
            let client =
                generate_client_preset(&schema, &inputs.documents, &inputs.config, &preset_cfg)?;
            let res_cfg = inputs.resolvers_config.as_ref().unwrap_or(&inputs.config);
            let mut res_plugins = inputs.add_plugins.clone();
            res_plugins.push(Plugin::Typescript);
            res_plugins.push(Plugin::TypescriptResolvers);
            let resolvers_ts = generate_with(&schema, &[], &res_plugins, res_cfg)?;
            let mut out = BTreeMap::new();
            out.insert("schema.graphql".to_string(), sdl);
            out.insert("introspection.json".to_string(), intro);
            for (k, v) in client.files {
                out.insert(format!("gql/{k}"), v);
            }
            out.insert("resolvers.ts".to_string(), resolvers_ts);
            if inputs.include_fragment_matcher {
                let mut fm_ts_plugins = inputs.add_plugins.clone();
                fm_ts_plugins.push(Plugin::FragmentMatcher);
                let fm_ts = generate_with_output_path(
                    &schema,
                    &[],
                    &fm_ts_plugins,
                    &inputs.config,
                    Some("possibleTypes.ts"),
                )?;
                let fm_json = generate_with_output_path(
                    &schema,
                    &[],
                    &[Plugin::FragmentMatcher],
                    &inputs.config,
                    Some("possibleTypes.json"),
                )?;
                out.insert("possibleTypes.ts".to_string(), fm_ts);
                out.insert("possibleTypes.json".to_string(), fm_json);
            }
            if inputs.include_sdk {
                let documents = parse_documents(&inputs.documents)?;
                let sdk_cfg = inputs.sdk_config.as_ref().unwrap_or(&inputs.config);
                let mut sdk_plugins = inputs.add_plugins.clone();
                sdk_plugins.push(Plugin::TypescriptOperations);
                sdk_plugins.push(Plugin::TypescriptGenericSdk);
                let sdk_ts = generate_with_output_path(
                    &schema,
                    &documents,
                    &sdk_plugins,
                    sdk_cfg,
                    Some("sdk.ts"),
                )?;
                out.insert("sdk.ts".to_string(), sdk_ts);
            }
            if inputs.include_graphql_request_sdk {
                let documents = parse_documents(&inputs.documents)?;
                let req_cfg = inputs
                    .graphql_request_config
                    .as_ref()
                    .unwrap_or(&inputs.config);
                let mut req_plugins = inputs.add_plugins.clone();
                req_plugins.push(Plugin::TypescriptOperations);
                req_plugins.push(Plugin::TypescriptGraphqlRequest);
                let req_ts = generate_with_output_path(
                    &schema,
                    &documents,
                    &req_plugins,
                    req_cfg,
                    Some("graphql-request-sdk.ts"),
                )?;
                out.insert("graphql-request-sdk.ts".to_string(), req_ts);
            }
            if inputs.include_named_operations {
                let documents = parse_documents(&inputs.documents)?;
                let named_cfg = inputs
                    .named_operations_config
                    .as_ref()
                    .unwrap_or(&inputs.config);
                let mut named_plugins = inputs.add_plugins.clone();
                named_plugins.push(Plugin::NamedOperationsObject);
                let named_ts = generate_with_output_path(
                    &schema,
                    &documents,
                    &named_plugins,
                    named_cfg,
                    Some("named-operations.ts"),
                )?;
                out.insert("named-operations.ts".to_string(), named_ts);
            }
            if inputs.include_apollo_client_helpers {
                let apollo_cfg = inputs
                    .apollo_client_helpers_config
                    .as_ref()
                    .unwrap_or(&inputs.config);
                let mut apollo_plugins = inputs.add_plugins.clone();
                apollo_plugins.push(Plugin::TypescriptApolloClientHelpers);
                let apollo_ts = generate_with_output_path(
                    &schema,
                    &[],
                    &apollo_plugins,
                    apollo_cfg,
                    Some("apollo-helpers.ts"),
                )?;
                out.insert("apollo-helpers.ts".to_string(), apollo_ts);
            }
            if inputs.include_document_nodes {
                let documents = parse_documents(&inputs.documents)?;
                let dn_cfg = inputs
                    .document_nodes_config
                    .as_ref()
                    .unwrap_or(&inputs.config);
                let mut dn_plugins = inputs.add_plugins.clone();
                dn_plugins.push(Plugin::TypescriptDocumentNodes);
                let dn_ts = generate_with_output_path(
                    &schema,
                    &documents,
                    &dn_plugins,
                    dn_cfg,
                    Some("document-nodes.ts"),
                )?;
                out.insert("document-nodes.ts".to_string(), dn_ts);
            }
            Ok(out)
        }
        FixtureMode::Fullstack => {
            let documents = parse_documents(&inputs.documents)?;
            let mut res_plugins = inputs.add_plugins.clone();
            res_plugins.push(Plugin::Typescript);
            res_plugins.push(Plugin::TypescriptResolvers);
            let resolvers_ts = generate_with(&schema, &[], &res_plugins, &inputs.config)?;

            let mut op_plugins = inputs.add_plugins.clone();
            op_plugins.push(Plugin::TypescriptOperations);
            op_plugins.push(Plugin::TypedDocumentNode);
            let ops_ts = generate_with(&schema, &documents, &op_plugins, &inputs.config)?;

            let fm_ts = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::FragmentMatcher],
                &inputs.config,
                Some("possibleTypes.ts"),
            )?;
            let fm_json = generate_with_output_path(
                &schema,
                &[],
                &[Plugin::FragmentMatcher],
                &inputs.config,
                Some("possibleTypes.json"),
            )?;

            let mut out = BTreeMap::new();
            out.insert("resolvers.ts".to_string(), resolvers_ts);
            out.insert("operations.ts".to_string(), ops_ts);
            out.insert("possibleTypes.ts".to_string(), fm_ts);
            out.insert("possibleTypes.json".to_string(), fm_json);
            Ok(out)
        }
    }
}

fn verify_incremental_cache_noop(
    case_id: &str,
    outputs: &BTreeMap<String, String>,
) -> Result<(), String> {
    let cache_dir = PathBuf::from("parity/tmp/cache-check").join(case_id);
    if cache_dir.exists() {
        fs::remove_dir_all(&cache_dir).map_err(|e| e.to_string())?;
    }
    fs::create_dir_all(&cache_dir).map_err(|e| e.to_string())?;
    for (rel, content) in outputs {
        let dest = cache_dir.join(rel);
        let first = write_if_changed(&dest, content, true).map_err(|e| e.to_string())?;
        if !matches!(first, WriteOutcome::Written { .. }) {
            return Err(format!("expected Written on first cached write of {rel}"));
        }
        let mtime1 = fs::metadata(&dest)
            .and_then(|m| m.modified())
            .map_err(|e| e.to_string())?;
        let second = write_if_changed(&dest, content, true).map_err(|e| e.to_string())?;
        if !matches!(second, WriteOutcome::Unchanged { .. }) {
            return Err(format!(
                "expected Unchanged on second cached write of {rel}"
            ));
        }
        let mtime2 = fs::metadata(&dest)
            .and_then(|m| m.modified())
            .map_err(|e| e.to_string())?;
        if mtime1 != mtime2 {
            return Err(format!("mtime changed on cache no-op for {rel}"));
        }
    }
    Ok(())
}

fn read_expected_map(dir: &Path) -> Result<BTreeMap<String, String>, Box<dyn std::error::Error>> {
    let mut out = BTreeMap::new();
    for path in walk_files_sorted(dir)? {
        let rel = path.strip_prefix(dir)?.to_string_lossy().replace('\\', "/");
        if rel == "oracle.json" {
            continue;
        }
        out.insert(rel, fs::read_to_string(&path)?);
    }
    Ok(out)
}

fn normalize_newlines(s: &str) -> String {
    s.replace("\r\n", "\n")
}

fn first_diff_summary(label: &str, expected: &str, actual: &str) -> Option<String> {
    let exp = normalize_newlines(expected);
    let act = normalize_newlines(actual);
    if exp == act {
        return None;
    }
    let exp_lines: Vec<&str> = exp.lines().collect();
    let act_lines: Vec<&str> = act.lines().collect();
    let max_lines = exp_lines.len().max(act_lines.len());
    for i in 0..max_lines {
        let e = exp_lines.get(i).copied();
        let a = act_lines.get(i).copied();
        if e != a {
            return Some(format!(
                "{label} mismatch at line {}: expected {:?}, got {:?}",
                i + 1,
                e.unwrap_or("<EOF>"),
                a.unwrap_or("<EOF>")
            ));
        }
    }
    Some(format!(
        "{label} trailing newline mismatch (expected {} bytes, got {} bytes)",
        exp.len(),
        act.len()
    ))
}

fn compare_output_maps(
    prefix: &str,
    expected: &BTreeMap<String, String>,
    actual: &BTreeMap<String, String>,
    diffs: &mut Vec<String>,
) -> bool {
    let mut ok = true;
    let exp_keys: BTreeSet<&String> = expected.keys().collect();
    let act_keys: BTreeSet<&String> = actual.keys().collect();
    if exp_keys != act_keys {
        diffs.push(format!(
            "{prefix} file set mismatch: expected {:?}, got {:?}",
            exp_keys, act_keys
        ));
        ok = false;
    }
    for (k, exp_content) in expected {
        if let Some(act_content) = actual.get(k) {
            if let Some(msg) =
                first_diff_summary(&format!("{prefix}/{k}"), exp_content, act_content)
            {
                diffs.push(msg);
                ok = false;
            }
        }
    }
    ok
}

fn verify_manifest_completeness(manifest: &Manifest) -> Result<(), Box<dyn std::error::Error>> {
    let fixtures_root = Path::new("parity/fixtures");
    let mut on_disk = BTreeSet::new();
    for entry in fs::read_dir(fixtures_root)? {
        let entry = entry?;
        if entry.file_type()?.is_dir() && has_fixture_schema(&entry.path()) {
            if let Some(name) = entry.file_name().to_str() {
                on_disk.insert(name.to_string());
            }
        }
    }
    let in_manifest: BTreeSet<String> = manifest.cases.iter().map(|c| c.id.clone()).collect();
    let missing: Vec<_> = on_disk.difference(&in_manifest).cloned().collect();
    if !missing.is_empty() {
        return Err(format!(
            "parity/manifest.json is missing fixture directories present on disk: {missing:?}"
        )
        .into());
    }
    Ok(())
}

fn run_node_oracle_live(
    out_dir: &Path,
    repeat: usize,
    fixture_ids: &[&str],
) -> Result<OracleLiveReport, Box<dyn std::error::Error>> {
    let mut cmd = ProcessCommand::new("node");
    cmd.arg("oracle/run-oracle.mjs")
        .arg("live")
        .arg("--out")
        .arg(out_dir)
        .arg("--repeat")
        .arg(repeat.to_string());
    for id in fixture_ids {
        cmd.arg(id);
    }
    let output = cmd
        .output()
        .map_err(|e| format!("failed to execute `node oracle/run-oracle.mjs live`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let stdout = String::from_utf8_lossy(&output.stdout);
        return Err(format!(
            "live oracle failed with status {}:\nstderr: {stderr}\nstdout: {stdout}",
            output.status
        )
        .into());
    }
    let report: OracleLiveReport = serde_json::from_slice(&output.stdout)?;
    Ok(report)
}

fn run_node_oracle_tsc(
    files: &[PathBuf],
) -> Result<BTreeMap<String, TscFileResult>, Box<dyn std::error::Error>> {
    if files.is_empty() {
        return Ok(BTreeMap::new());
    }
    let mut cmd = ProcessCommand::new("node");
    cmd.arg("oracle/run-oracle.mjs").arg("tsc");
    for f in files {
        cmd.arg(f);
    }
    let output = cmd
        .output()
        .map_err(|e| format!("failed to execute `node oracle/run-oracle.mjs tsc`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(format!(
            "oracle tsc runner failed with status {}: {stderr}",
            output.status
        )
        .into());
    }
    let parsed: BTreeMap<String, TscFileResult> = serde_json::from_slice(&output.stdout)?;
    Ok(parsed)
}

fn run_node_oracle_tsc_dirs(
    dirs: &[PathBuf],
) -> Result<BTreeMap<String, TscFileResult>, Box<dyn std::error::Error>> {
    if dirs.is_empty() {
        return Ok(BTreeMap::new());
    }
    let mut cmd = ProcessCommand::new("node");
    cmd.arg("oracle/run-oracle.mjs").arg("tsc-dir");
    for d in dirs {
        cmd.arg(d);
    }
    let output = cmd
        .output()
        .map_err(|e| format!("failed to execute `node oracle/run-oracle.mjs tsc-dir`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(format!(
            "oracle tsc-dir runner failed with status {}: {stderr}",
            output.status
        )
        .into());
    }
    let parsed: BTreeMap<String, TscFileResult> = serde_json::from_slice(&output.stdout)?;
    Ok(parsed)
}

fn load_recorded_upstream_versions(manifest: &Manifest) -> BTreeMap<String, String> {
    let mut versions = BTreeMap::new();
    for c in &manifest.cases {
        let oracle_json = PathBuf::from("parity")
            .join(&c.fixture)
            .join("expected/oracle.json");
        if let Ok(text) = fs::read_to_string(oracle_json) {
            if let Ok(val) = serde_json::from_str::<serde_json::Value>(&text) {
                if let Some(obj) = val.get("upstream").and_then(|v| v.as_object()) {
                    for (k, v) in obj {
                        if let Some(s) = v.as_str() {
                            versions.insert(k.clone(), s.to_string());
                        }
                    }
                }
            }
        }
    }
    versions
}

fn is_ts_file(path: &Path) -> bool {
    path.extension().and_then(|e| e.to_str()).is_some_and(|e| {
        e.eq_ignore_ascii_case("ts")
            || e.eq_ignore_ascii_case("tsx")
            || e.eq_ignore_ascii_case("mts")
            || e.eq_ignore_ascii_case("cts")
    })
}

fn push_path_variants(set: &mut BTreeSet<String>, path: &Path) {
    for candidate in [Some(path.to_path_buf()), fs::canonicalize(path).ok()]
        .into_iter()
        .flatten()
    {
        let raw = candidate.to_string_lossy().to_string();
        if raw.len() > 1 {
            let trimmed = raw.trim_end_matches(['/', '\\']).to_string();
            if trimmed.len() > 1 {
                let fwd = trimmed.replace('\\', "/");
                set.insert(trimmed);
                set.insert(fwd);
            }
        }
    }
}

fn sanitize_host_paths(text: &str, extra_dirs: &[&Path]) -> String {
    let mut out = text.to_string();

    let mut rel_prefixes = BTreeSet::new();
    for dir in extra_dirs {
        push_path_variants(&mut rel_prefixes, dir);
    }
    if let Ok(cwd) = std::env::current_dir() {
        push_path_variants(&mut rel_prefixes, &cwd);
    }
    let mut rel_sorted: Vec<String> = rel_prefixes.into_iter().collect();
    rel_sorted.sort_by(|a, b| b.len().cmp(&a.len()).then_with(|| a.cmp(b)));
    for prefix in rel_sorted {
        out = out.replace(&format!("{prefix}/"), "");
        out = out.replace(&format!("{prefix}\\"), "");
        out = out.replace(&prefix, ".");
    }

    let mut home_prefixes = BTreeSet::new();
    for var in ["HOME", "USERPROFILE"] {
        if let Ok(val) = std::env::var(var) {
            if !val.is_empty() {
                push_path_variants(&mut home_prefixes, Path::new(&val));
            }
        }
    }
    let mut home_sorted: Vec<String> = home_prefixes.into_iter().collect();
    home_sorted.sort_by(|a, b| b.len().cmp(&a.len()).then_with(|| a.cmp(b)));
    for prefix in home_sorted {
        out = out.replace(&format!("{prefix}/"), "~/");
        out = out.replace(&format!("{prefix}\\"), "~/");
        out = out.replace(&prefix, "~");
    }

    out
}

fn write_output_map(
    base_dir: &Path,
    outputs: &BTreeMap<String, String>,
) -> Result<Vec<PathBuf>, Box<dyn std::error::Error>> {
    fs::create_dir_all(base_dir)?;
    let canon = fs::canonicalize(base_dir)?;
    let mut paths = Vec::with_capacity(outputs.len());
    for (rel, content) in outputs {
        let dest = canon.join(rel);
        if let Some(parent) = dest.parent() {
            fs::create_dir_all(parent)?;
        }
        fs::write(&dest, content)?;
        paths.push(dest);
    }
    Ok(paths)
}

fn run_verify(strict: bool, live_oracle: bool) -> Result<(), Box<dyn std::error::Error>> {
    let manifest_path = PathBuf::from("parity/manifest.json");
    let manifest: Manifest = serde_json::from_str(&fs::read_to_string(&manifest_path)?)?;
    verify_manifest_completeness(&manifest)?;

    let live_out_dir = PathBuf::from("parity/tmp/live-oracle");
    let rust_out_dir = PathBuf::from("parity/tmp/rust-out");

    let mut upstream_versions = load_recorded_upstream_versions(&manifest);
    let mut live_timings: BTreeMap<String, f64> = BTreeMap::new();

    if live_oracle {
        if live_out_dir.exists() {
            fs::remove_dir_all(&live_out_dir)?;
        }
        if rust_out_dir.exists() {
            fs::remove_dir_all(&rust_out_dir)?;
        }
        fs::create_dir_all(&live_out_dir)?;
        fs::create_dir_all(&rust_out_dir)?;

        println!(
            "Running live upstream @graphql-codegen/cli oracle across {} fixtures...",
            manifest.cases.len()
        );
        let live_report = run_node_oracle_live(&live_out_dir, 1, &[])?;
        upstream_versions.clear();
        for (k, v) in live_report.upstream {
            if let Some(ver) = v {
                upstream_versions.insert(k, ver);
            }
        }
        for fx in live_report.fixtures {
            live_timings.insert(fx.id, fx.median_ms);
        }
    }

    let mut single_files_for_tsc: Vec<PathBuf> = Vec::new();
    let mut project_dirs_for_tsc: Vec<PathBuf> = Vec::new();
    let mut case_single_files: BTreeMap<String, Vec<PathBuf>> = BTreeMap::new();
    let mut case_project_dir: BTreeMap<String, (PathBuf, usize)> = BTreeMap::new();
    let mut results = Vec::with_capacity(manifest.cases.len());

    for c in &manifest.cases {
        let dir = PathBuf::from("parity").join(&c.fixture);
        let inputs = load_fixture_inputs(&dir)?;

        let t0 = Instant::now();
        let gen_result = generate_fixture(&inputs);
        let elapsed_us = t0.elapsed().as_micros();

        match gen_result {
            Err(err) if inputs.expect_error => {
                let expected = read_expected_map(&dir.join("expected"))?;
                let mut rejected = BTreeMap::new();
                rejected.insert("error.txt".to_string(), "REJECTED\n".to_string());
                let mut diffs = Vec::new();
                let recorded_ok = compare_output_maps("expected", &expected, &rejected, &mut diffs);
                let live_exact = if live_oracle {
                    let live_map = read_expected_map(&live_out_dir.join(&c.id))?;
                    Some(compare_output_maps(
                        "live-oracle",
                        &live_map,
                        &rejected,
                        &mut diffs,
                    ))
                } else {
                    None
                };
                let passed = recorded_ok && live_exact.unwrap_or(true) && diffs.is_empty();
                let detail = if passed {
                    format!("rejected cleanly as expected: {err}")
                } else {
                    diffs.join("; ")
                };
                results.push(CaseReport {
                    id: c.id.clone(),
                    category: c.category.clone(),
                    mode: inputs.mode.as_str().to_string(),
                    description: c.description.clone(),
                    passed,
                    files_compared: 1,
                    live_oracle_exact: live_exact,
                    tsc_passed: None,
                    symbols_emitted: 0,
                    elapsed_us,
                    upstream_median_ms: live_timings.get(&c.id).copied(),
                    detail,
                });
            }
            Err(err) => {
                results.push(CaseReport {
                    id: c.id.clone(),
                    category: c.category.clone(),
                    mode: inputs.mode.as_str().to_string(),
                    description: c.description.clone(),
                    passed: false,
                    files_compared: 0,
                    live_oracle_exact: if live_oracle { Some(false) } else { None },
                    tsc_passed: if live_oracle { Some(false) } else { None },
                    symbols_emitted: 0,
                    elapsed_us,
                    upstream_median_ms: live_timings.get(&c.id).copied(),
                    detail: format!("codegen error: {err}"),
                });
            }
            Ok(_) if inputs.expect_error => {
                results.push(CaseReport {
                    id: c.id.clone(),
                    category: c.category.clone(),
                    mode: inputs.mode.as_str().to_string(),
                    description: c.description.clone(),
                    passed: false,
                    files_compared: 0,
                    live_oracle_exact: if live_oracle { Some(false) } else { None },
                    tsc_passed: None,
                    symbols_emitted: 0,
                    elapsed_us,
                    upstream_median_ms: live_timings.get(&c.id).copied(),
                    detail: "expected error fixture to fail, but codegen succeeded".to_string(),
                });
            }
            Ok(outputs) => {
                let expected = read_expected_map(&dir.join("expected"))?;
                let mut diffs = Vec::new();
                let recorded_ok = compare_output_maps("expected", &expected, &outputs, &mut diffs);

                if inputs.verify_cache_noop {
                    if let Err(cache_err) = verify_incremental_cache_noop(&c.id, &outputs) {
                        diffs.push(format!("cache-noop: {cache_err}"));
                    }
                }

                let live_exact = if live_oracle {
                    let live_map = read_expected_map(&live_out_dir.join(&c.id))?;
                    let ok = if matches!(
                        inputs.mode,
                        FixtureMode::VueApollo | FixtureMode::ReactApollo
                    ) {
                        // Upstream CLI verifies types.ts + operations.ts byte-for-byte;
                        // Vue/React Apollo composables/hooks are verified via tsc --noEmit --strict + consumer.ts.
                        let subset: BTreeMap<String, String> = outputs
                            .iter()
                            .filter(|(k, _)| live_map.contains_key(*k))
                            .map(|(k, v)| (k.clone(), v.clone()))
                            .collect();
                        compare_output_maps("live-oracle", &live_map, &subset, &mut diffs)
                    } else {
                        compare_output_maps("live-oracle", &live_map, &outputs, &mut diffs)
                    };

                    let case_rust_dir = rust_out_dir.join(&c.id);
                    let written = write_output_map(&case_rust_dir, &outputs)?;
                    if (inputs.mode == FixtureMode::Standard
                        || inputs.mode == FixtureMode::IntrospectionRoundtrip)
                        && inputs.consumer_path.is_none()
                        && inputs.support_dir.is_none()
                    {
                        let ts_written: Vec<PathBuf> =
                            written.into_iter().filter(|p| is_ts_file(p)).collect();
                        if !ts_written.is_empty() {
                            for p in &ts_written {
                                single_files_for_tsc.push(p.clone());
                            }
                            case_single_files.insert(c.id.clone(), ts_written);
                        }
                    } else {
                        let mut file_count = written.iter().filter(|p| is_ts_file(p)).count();
                        let canon_dir = fs::canonicalize(&case_rust_dir)?;
                        if let Some(sup_dir) = &inputs.support_dir {
                            for sf in walk_files_sorted(sup_dir)? {
                                let rel = sf.strip_prefix(sup_dir)?;
                                let dest = canon_dir.join(rel);
                                if let Some(parent) = dest.parent() {
                                    fs::create_dir_all(parent)?;
                                }
                                fs::copy(&sf, &dest)?;
                            }
                        }
                        if let Some(consumer) = &inputs.consumer_path {
                            let dest = canon_dir.join("consumer.ts");
                            fs::copy(consumer, &dest)?;
                            if is_ts_file(&dest) {
                                file_count += 1;
                            }
                        }
                        if file_count > 0 {
                            project_dirs_for_tsc.push(canon_dir.clone());
                            case_project_dir.insert(c.id.clone(), (canon_dir, file_count));
                        }
                    }
                    Some(ok)
                } else {
                    None
                };

                let symbols_count: usize =
                    outputs.values().map(|ts| declared_symbols(ts).len()).sum();
                let total_bytes: usize = outputs.values().map(String::len).sum();
                let passed = recorded_ok && live_exact.unwrap_or(true) && diffs.is_empty();
                let detail = if diffs.is_empty() {
                    format!(
                        "exact byte-for-byte match ({} files, {symbols_count} symbols, {total_bytes} bytes)",
                        outputs.len()
                    )
                } else {
                    diffs.join("; ")
                };

                results.push(CaseReport {
                    id: c.id.clone(),
                    category: c.category.clone(),
                    mode: inputs.mode.as_str().to_string(),
                    description: c.description.clone(),
                    passed,
                    files_compared: outputs.len(),
                    live_oracle_exact: live_exact,
                    tsc_passed: None,
                    symbols_emitted: symbols_count,
                    elapsed_us,
                    upstream_median_ms: live_timings.get(&c.id).copied(),
                    detail,
                });
            }
        }
    }

    let mut tsc_passed_files: Option<usize> = None;
    let mut tsc_total_files: Option<usize> = None;

    if live_oracle && (!single_files_for_tsc.is_empty() || !project_dirs_for_tsc.is_empty()) {
        let project_file_count: usize = case_project_dir.values().map(|(_, n)| *n).sum();
        let total_files = single_files_for_tsc.len() + project_file_count;
        println!(
            "Running `tsc --noEmit --strict` on {} Rust-generated files ({} standalone + {} preset projects)...",
            total_files,
            single_files_for_tsc.len(),
            project_dirs_for_tsc.len()
        );
        let tsc_single = run_node_oracle_tsc(&single_files_for_tsc)?;
        let tsc_dirs = run_node_oracle_tsc_dirs(&project_dirs_for_tsc)?;

        let mut passed_count = 0usize;
        for res in tsc_single.values() {
            if res.pass {
                passed_count += 1;
            }
        }
        for (dir_path, file_count) in case_project_dir.values() {
            let key = dir_path.to_string_lossy().to_string();
            if tsc_dirs.get(&key).is_some_and(|r| r.pass) {
                passed_count += *file_count;
            }
        }
        tsc_passed_files = Some(passed_count);
        tsc_total_files = Some(total_files);

        for r in &mut results {
            if let Some(paths) = case_single_files.get(&r.id) {
                let mut all_ok = true;
                let mut errs = Vec::new();
                for p in paths {
                    let key = p.to_string_lossy().to_string();
                    match tsc_single.get(&key) {
                        Some(res) if res.pass => {}
                        Some(res) => {
                            all_ok = false;
                            let name = p
                                .file_name()
                                .map(|n| n.to_string_lossy().to_string())
                                .unwrap_or_default();
                            errs.push(format!("{name} tsc: {}", res.errors.join(" | ")));
                        }
                        None => {
                            all_ok = false;
                            let name = p
                                .file_name()
                                .map(|n| n.to_string_lossy().to_string())
                                .unwrap_or_else(|| sanitize_host_paths(&key, &[]));
                            errs.push(format!("{name}: missing tsc result"));
                        }
                    }
                }
                r.tsc_passed = Some(all_ok);
                if !all_ok {
                    r.passed = false;
                    r.detail = if r.detail.starts_with("exact") {
                        errs.join("; ")
                    } else {
                        format!("{}; {}", r.detail, errs.join("; "))
                    };
                } else if r.passed {
                    r.detail.push_str(" + tsc --noEmit --strict OK");
                }
            } else if let Some((dir_path, _)) = case_project_dir.get(&r.id) {
                let key = dir_path.to_string_lossy().to_string();
                let res = tsc_dirs.get(&key);
                let ok = res.is_some_and(|x| x.pass);
                r.tsc_passed = Some(ok);
                if !ok {
                    r.passed = false;
                    let msg = res
                        .map(|x| x.errors.join(" | "))
                        .unwrap_or_else(|| "missing tsc-dir result".to_string());
                    r.detail = if r.detail.starts_with("exact") {
                        format!("tsc project: {msg}")
                    } else {
                        format!("{}; tsc project: {msg}", r.detail)
                    };
                } else if r.passed {
                    r.detail.push_str(" + tsc --noEmit --strict project OK");
                }
            }
        }
    }

    for r in &mut results {
        r.detail = sanitize_host_paths(&r.detail, &[&rust_out_dir, &live_out_dir]);
    }

    let passed = results.iter().filter(|r| r.passed).count();
    let total = results.len();
    let pass_rate_pct = if total == 0 {
        100.0
    } else {
        (passed as f64) * 100.0 / (total as f64)
    };

    let report = ParityReport {
        repo: manifest.repo.clone(),
        upstream: manifest.upstream.clone(),
        upstream_versions,
        passed,
        total,
        pass_rate_pct,
        live_oracle,
        tsc_passed: tsc_passed_files,
        tsc_total: tsc_total_files,
        cases: results,
    };

    fs::write(
        "parity/parity-report.json",
        format!("{}\n", serde_json::to_string_pretty(&report)?),
    )?;

    let md = render_parity_md(&report);
    fs::write("PARITY.md", md)?;

    for c in &report.cases {
        if !c.passed {
            eprintln!("FAIL [{}]: {}", c.id, c.detail);
        }
    }

    println!(
        "Parity ({}): {}/{} ({:.1}%)",
        if live_oracle {
            "live-oracle + tsc"
        } else {
            "recorded corpus"
        },
        report.passed,
        report.total,
        report.pass_rate_pct
    );
    if let (Some(tp), Some(tt)) = (report.tsc_passed, report.tsc_total) {
        println!("TypeScript strict check (`tsc --noEmit --strict`): {tp}/{tt} files passed");
    }

    if strict && passed != total {
        return Err(format!("parity gate failed: {passed}/{total}").into());
    }
    Ok(())
}

fn render_parity_md(report: &ParityReport) -> String {
    let mut md = String::new();
    md.push_str(&format!("# Parity Scoreboard — {}\n\n", report.repo));
    md.push_str(&format!("Upstream target: `{}`\n\n", report.upstream));

    if !report.upstream_versions.is_empty() {
        let versions: Vec<String> = report
            .upstream_versions
            .iter()
            .map(|(k, v)| format!("`{k}@{v}`"))
            .collect();
        md.push_str(&format!("Oracle packages: {}\n\n", versions.join(", ")));
    }

    let mode_label = if report.live_oracle {
        "Live Oracle + Recorded Corpus Score"
    } else {
        "Recorded Corpus Score"
    };
    md.push_str(&format!(
        "**{mode_label}:** `{}/{}` ({:.1}%) — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-generic-sdk`, `typescript-graphql-request`, `typescript-resolvers`, `named-operations-object`, `typescript-apollo-client-helpers`, `typescript-document-nodes`, `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `add`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, Federation v2, plus `typescript-vue-apollo` & `typescript-react-apollo` strict `tsc` verification\n\n",
        report.passed, report.total, report.pass_rate_pct
    ));

    if let (Some(tp), Some(tt)) = (report.tsc_passed, report.tsc_total) {
        md.push_str(&format!(
            "**TypeScript Strict Verification (`tsc --noEmit --strict`):** `{tp}/{tt}` generated & consumer files passed\n\n"
        ));
    }

    if report.live_oracle {
        md.push_str(
            "| Case | Category | Mode | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |\n",
        );
        md.push_str("|---|---|---|---|---:|---:|---|---|\n");
        for c in &report.cases {
            let icon = if c.passed { "PASS" } else { "FAIL" };
            let up = c
                .upstream_median_ms
                .map(|m| format!("{m:.2}"))
                .unwrap_or_else(|| "-".to_string());
            let tsc = match c.tsc_passed {
                Some(true) => "PASS",
                Some(false) => "FAIL",
                None => "-",
            };
            md.push_str(&format!(
                "| `{}` | {} | {} | {icon} | {} | {up} | {tsc} | {} |\n",
                c.id,
                c.category,
                c.mode,
                c.elapsed_us,
                c.detail.replace('|', "\\|")
            ));
        }
    } else {
        md.push_str("| Case | Category | Mode | Status | Rust (us) | Detail |\n");
        md.push_str("|---|---|---|---|---:|---|\n");
        for c in &report.cases {
            let icon = if c.passed { "PASS" } else { "FAIL" };
            md.push_str(&format!(
                "| `{}` | {} | {} | {icon} | {} | {} |\n",
                c.id,
                c.category,
                c.mode,
                c.elapsed_us,
                c.detail.replace('|', "\\|")
            ));
        }
    }

    if let Ok(text) = fs::read_to_string("parity/bench-report.json") {
        let suite_opt = serde_json::from_str::<BenchSuiteReport>(&text).ok();
        let entries: Vec<BenchEntry> = if let Some(ref suite) = suite_opt {
            suite
                .benchmarks
                .iter()
                .map(|b| BenchEntry {
                    fixture: b.fixture.clone(),
                    types_bytes: b.types_bytes,
                    operations_bytes: b.operations_bytes,
                    resolvers_bytes: b.resolvers_bytes,
                    rust_iters: b.rust_iters,
                    rust_median_ms: b.rust_median_ms,
                    rust_min_ms: b.rust_min_ms,
                    oracle_iters: b.oracle_iters,
                    upstream_median_ms: b.upstream_median_ms,
                    speedup: b.speedup,
                })
                .collect()
        } else if let Ok(single) = serde_json::from_str::<BenchEntry>(&text) {
            vec![single]
        } else {
            Vec::new()
        };
        if !entries.is_empty() {
            md.push_str("\n## Benchmarks (In-Process Steady-State)\n\n");
            md.push_str(
                "| Fixture | Generated Output | `@graphql-codegen/cli` (ms) | `graphql-codegen-rs` (ms) | Speedup |\n",
            );
            md.push_str("|---|---|---:|---:|---:|\n");
            for b in &entries {
                let up = b
                    .upstream_median_ms
                    .map(|m| format!("{m:.2}"))
                    .unwrap_or_else(|| "-".to_string());
                let sp = b
                    .speedup
                    .map(|s| format!("**{s:.1}x**"))
                    .unwrap_or_else(|| "-".to_string());
                let out_desc = if b.resolvers_bytes > 0 && b.types_bytes == 0 {
                    format!("{} KB `resolvers.ts`", b.resolvers_bytes / 1024)
                } else {
                    format!(
                        "{} KB `types.ts` + {} KB `operations.ts`",
                        b.types_bytes / 1024,
                        b.operations_bytes / 1024
                    )
                };
                md.push_str(&format!(
                    "| `{}` | {out_desc} | {up} | {:.2} | {sp} |\n",
                    b.fixture, b.rust_median_ms,
                ));
            }
        }
        if let Some(ref suite) = suite_opt {
            if let Some(ref iw) = suite.incremental_watch {
                md.push_str(&format!(
                    "\n**Incremental `--watch` Dependency Graph ({} `.vue`/`.ts`/`.graphql` files, 1-file edit):** `{:.3} ms` median (`{:.3} ms` min, `{}` / `{}` output regenerated)\n",
                    iw.workspace_files, iw.median_ms, iw.min_ms, iw.affected_files, iw.workspace_files
                ));
            }
            if let Some(ref m) = suite.monorepo_1000 {
                let up = m
                    .upstream_cold_median_ms
                    .map(|v| format!("{v:.2} ms"))
                    .unwrap_or_else(|| "-".to_string());
                let sp = m
                    .cold_speedup
                    .map(|s| format!(" (**{s:.1}x faster**)"))
                    .unwrap_or_default();
                let cli_part = match (m.cold_cli_ms, m.warm_cache_cli_ms) {
                    (Some(c), Some(w)) => {
                        format!(" | CLI cold on-disk: `{c:.2} ms`, warm `--cache`: `{w:.2} ms`")
                    }
                    (Some(c), None) => format!(" | CLI cold on-disk: `{c:.2} ms`"),
                    _ => String::new(),
                };
                md.push_str(&format!(
                    "\n**1,000-File Monorepo (`{}` `.tsx` + `{}` `.vue` + `{}` `.graphql`, `{}` outputs, `{} KB`):** Cold in-process `{:.2} ms` (`{:.2} ms` min) vs upstream `{up}`{sp}{cli_part} | Warm `--watch` leaf edit (`{}`/`{}`): `{:.3} ms` | Shared fragment fan-out (`{}`/`{}`): `{:.3} ms`\n",
                    m.tsx_files,
                    m.vue_files,
                    m.graphql_files,
                    m.generated_files,
                    m.generated_bytes / 1024,
                    m.cold_in_process_median_ms,
                    m.cold_in_process_min_ms,
                    m.warm_watch_leaf_affected,
                    m.total_files,
                    m.warm_watch_leaf_median_ms,
                    m.warm_watch_fragment_affected,
                    m.total_files,
                    m.warm_watch_fragment_median_ms,
                ));
            }
        }
    }

    md
}

fn median_f64(values: &mut [f64]) -> f64 {
    values.sort_by(|a, b| a.total_cmp(b));
    let n = values.len();
    if n == 0 {
        return 0.0;
    }
    if n % 2 == 1 {
        values[n / 2]
    } else {
        (values[n / 2 - 1] + values[n / 2]) / 2.0
    }
}

fn run_bench_one(
    fixture_id: &str,
    rust_iters: usize,
    oracle_iters: usize,
) -> Result<BenchEntry, Box<dyn std::error::Error>> {
    let fixture_dir = PathBuf::from("parity/fixtures").join(fixture_id);
    if !fixture_dir.exists() {
        return Err(format!("benchmark fixture not found: {}", fixture_dir.display()).into());
    }
    let inputs = load_fixture_inputs(&fixture_dir)?;

    // Warm-up
    let out = generate_fixture(&inputs)?;
    let types_bytes = out.get("types.ts").map(String::len).unwrap_or(0);
    let operations_bytes = out.get("operations.ts").map(String::len).unwrap_or(0);
    let resolvers_bytes = out.get("resolvers.ts").map(String::len).unwrap_or(0);

    let mut rust_runs_ms = Vec::with_capacity(rust_iters);
    for _ in 0..rust_iters {
        let t0 = Instant::now();
        let _ = generate_fixture(&inputs)?;
        rust_runs_ms.push(t0.elapsed().as_secs_f64() * 1000.0);
    }
    let rust_median_ms = median_f64(&mut rust_runs_ms);
    let rust_min_ms = rust_runs_ms.iter().copied().fold(f64::INFINITY, f64::min);

    if resolvers_bytes > 0 && types_bytes == 0 {
        println!("Fixture `{fixture_id}` ({resolvers_bytes} bytes resolvers.ts):");
    } else {
        println!(
            "Fixture `{fixture_id}` ({types_bytes} bytes types.ts + {operations_bytes} bytes operations.ts):"
        );
    }
    println!(
        "  graphql-codegen-rs (Rust, median of {rust_iters} runs): {rust_median_ms:.3} ms (min {rust_min_ms:.3} ms)"
    );

    let mut upstream_median_ms: Option<f64> = None;
    let mut speedup: Option<f64> = None;

    let oracle_nm = Path::new("oracle/node_modules");
    if oracle_nm.exists() {
        let bench_out = PathBuf::from("parity/tmp/bench-oracle");
        fs::create_dir_all(&bench_out)?;
        let oracle_report = run_node_oracle_live(&bench_out, oracle_iters, &[fixture_id])?;
        if let Some(fx) = oracle_report.fixtures.iter().find(|f| f.id == fixture_id) {
            let up_ms = fx.median_ms;
            let sp = if rust_median_ms > 0.0 {
                up_ms / rust_median_ms
            } else {
                0.0
            };
            upstream_median_ms = Some(up_ms);
            speedup = Some(sp);
            println!(
                "  @graphql-codegen/cli (Node.js in-process, median of {oracle_iters} runs): {up_ms:.3} ms"
            );
            println!("  Speedup (in-process steady-state): {sp:.1}x faster");
        }
    } else {
        println!(
            "  @graphql-codegen/cli comparison skipped (install oracle deps with `npm --prefix oracle ci`)"
        );
    }

    Ok(BenchEntry {
        fixture: fixture_id.to_string(),
        types_bytes,
        operations_bytes,
        resolvers_bytes,
        rust_iters,
        rust_median_ms,
        rust_min_ms,
        oracle_iters,
        upstream_median_ms,
        speedup,
    })
}

fn run_bench(
    fixtures: &[String],
    rust_iters: usize,
    oracle_iters: usize,
) -> Result<(), Box<dyn std::error::Error>> {
    let targets: Vec<String> = if fixtures.is_empty() {
        let mut defaults = vec!["90_stress_200_types".to_string()];
        if Path::new("parity/fixtures/91_stress_1000_types/schema.graphql").exists() {
            defaults.push("91_stress_1000_types".to_string());
        }
        if Path::new("parity/fixtures/92_stress_500_vue_ts_files/schema.graphql").exists() {
            defaults.push("92_stress_500_vue_ts_files".to_string());
        }
        if Path::new("parity/fixtures/60_stress_2000_types_enterprise/schema.graphql").exists() {
            defaults.push("60_stress_2000_types_enterprise".to_string());
        }
        if Path::new("parity/fixtures/75_stress_resolvers_500_types/schema.graphql").exists() {
            defaults.push("75_stress_resolvers_500_types".to_string());
        }
        defaults
    } else {
        fixtures.to_vec()
    };

    let mut benchmarks = Vec::with_capacity(targets.len());
    for id in &targets {
        benchmarks.push(run_bench_one(id, rust_iters, oracle_iters)?);
    }

    let incremental_watch = bench_incremental_watch_500(rust_iters)?;
    let monorepo_1000 = bench_monorepo_1000(rust_iters, oracle_iters)?;

    let suite = BenchSuiteReport {
        benchmarks,
        incremental_watch,
        monorepo_1000,
    };
    fs::write(
        "parity/bench-report.json",
        format!("{}\n", serde_json::to_string_pretty(&suite)?),
    )?;

    Ok(())
}

fn bench_monorepo_1000(
    rust_iters: usize,
    oracle_iters: usize,
) -> Result<Option<Monorepo1000Bench>, Box<dyn std::error::Error>> {
    const DOMAINS: usize = 20;
    const FILES_PER_DOMAIN: usize = 50; // 20 * 50 = 1,000 files
    let schema_sdl = r#"scalar DateTime

enum AccountTier {
  FREE
  PRO
  ENTERPRISE
}

type User {
  id: ID!
  name: String!
  email: String!
  tier: AccountTier!
  createdAt: DateTime!
}

type Workspace {
  id: ID!
  slug: String!
  owner: User!
  memberCount: Int!
}

type Query {
  user(id: ID!): User
  users(tier: AccountTier): [User!]!
  workspace(slug: String!): Workspace
  workspaces: [Workspace!]!
}

type Mutation {
  renameWorkspace(id: ID!, slug: String!): Workspace!
}
"#;

    let bench_dir = PathBuf::from("parity/tmp/bench-monorepo-1000");
    if bench_dir.exists() {
        fs::remove_dir_all(&bench_dir)?;
    }
    fs::create_dir_all(&bench_dir)?;
    fs::write(bench_dir.join("schema.graphql"), schema_sdl)?;

    let schema_sources = vec![Source::new("schema.graphql", schema_sdl)];
    let mut doc_sources: Vec<Source> = Vec::with_capacity(DOMAINS * FILES_PER_DOMAIN);
    let mut tsx_files = 0usize;
    let mut vue_files = 0usize;
    let mut graphql_files = 0usize;

    for d in 0..DOMAINS {
        let domain = format!("domain_{d:02}");
        let frag_name = format!("Domain{d:02}UserFields");
        let frag_rel = format!("packages/{domain}/shared/user.graphql");
        let frag_body =
            format!("fragment {frag_name} on User {{\n  id\n  name\n  email\n  tier\n}}\n");
        let frag_full = bench_dir.join(&frag_rel);
        if let Some(p) = frag_full.parent() {
            fs::create_dir_all(p)?;
        }
        fs::write(&frag_full, &frag_body)?;
        doc_sources.push(Source::new(frag_rel, frag_body));
        graphql_files += 1;

        for idx in 1..FILES_PER_DOMAIN {
            let global_id = d * FILES_PER_DOMAIN + idx;
            let spread_frag = idx <= 10;
            let op_gql = if spread_frag {
                format!(
                    "query GetDomain{d:02}User{idx:02}($id: ID!) {{\n  user(id: $id) {{\n    ...{frag_name}\n    createdAt\n  }}\n}}"
                )
            } else if idx % 3 == 0 {
                format!(
                    "mutation RenameDomain{d:02}Ws{idx:02}($id: ID!, $slug: String!) {{\n  renameWorkspace(id: $id, slug: $slug) {{\n    id\n    slug\n    memberCount\n  }}\n}}"
                )
            } else {
                format!(
                    "query GetDomain{d:02}Ws{idx:02}($slug: String!) {{\n  workspace(slug: $slug) {{\n    id\n    slug\n    memberCount\n    owner {{\n      id\n      name\n    }}\n  }}\n}}"
                )
            };

            let (rel, body) = match global_id % 3 {
                0 => {
                    tsx_files += 1;
                    (
                        format!("packages/{domain}/Comp_{global_id:04}.tsx"),
                        format!(
                            "import {{ gql }} from 'graphql-tag';\nexport const DOC_{global_id:04} = gql`\n{op_gql}\n`;\nexport function Comp{global_id:04}() {{ return null; }}\n"
                        ),
                    )
                }
                1 => {
                    vue_files += 1;
                    (
                        format!("packages/{domain}/View_{global_id:04}.vue"),
                        format!(
                            "<template><section /></template>\n<script setup lang=\"ts\">\nimport {{ gql }} from 'graphql-tag';\nconst DOC_{global_id:04} = gql`\n{op_gql}\n`;\nvoid DOC_{global_id:04};\n</script>\n"
                        ),
                    )
                }
                _ => {
                    graphql_files += 1;
                    (
                        format!("packages/{domain}/op_{global_id:04}.graphql"),
                        format!("{op_gql}\n"),
                    )
                }
            };
            let full = bench_dir.join(&rel);
            if let Some(p) = full.parent() {
                fs::create_dir_all(p)?;
            }
            fs::write(&full, &body)?;
            doc_sources.push(Source::new(rel, body));
        }
    }

    let codegen_yml = r#"schema: schema.graphql
documents:
  - "packages/**/*.tsx"
  - "packages/**/*.vue"
  - "packages/**/*.graphql"
generates:
  types.ts:
    plugins:
      - typescript
    config:
      useTypeImports: true
      inlineFragmentTypes: combine
  ./:
    preset: near-operation-file
    presetConfig:
      extension: .generated.ts
      baseTypesPath: types.ts
      folder: __generated__
      importTypesNamespace: Types
    plugins:
      - typescript-operations
    config:
      useTypeImports: true
      inlineFragmentTypes: combine
"#;
    fs::write(bench_dir.join("codegen.yml"), codegen_yml)?;

    let cfg = CodegenConfig {
        use_type_imports: true,
        inline_fragment_types: graphql_codegen_core::InlineFragmentTypes::Combine,
        ..CodegenConfig::default()
    };
    let preset = NearOperationFileConfig {
        extension: ".generated.ts".to_string(),
        base_types_path: "types.ts".to_string(),
        folder: "__generated__".to_string(),
        import_types_namespace: Some("Types".to_string()),
        ..NearOperationFileConfig::default()
    };

    // 1. Cold in-process full build (schema + 1,000 .tsx/.vue/.graphql files -> 1,001 .ts outputs)
    let warm_schema = build_schema(&schema_sources)?;
    let warm_types = generate_with(&warm_schema, &[], &[Plugin::Typescript], &cfg)?;
    let warm_near = generate_near_operation_files(&warm_schema, &doc_sources, "", &cfg, &preset)?;
    let generated_files = warm_near.files.len() + 1;
    let generated_bytes: usize =
        warm_types.len() + warm_near.files.values().map(String::len).sum::<usize>();

    let cold_iters = rust_iters.clamp(3, 9);
    let mut cold_runs_ms = Vec::with_capacity(cold_iters);
    for _ in 0..cold_iters {
        let t0 = Instant::now();
        let s = build_schema(&schema_sources)?;
        let _types = generate_with(&s, &[], &[Plugin::Typescript], &cfg)?;
        let _near = generate_near_operation_files(&s, &doc_sources, "", &cfg, &preset)?;
        cold_runs_ms.push(t0.elapsed().as_secs_f64() * 1000.0);
    }
    let cold_in_process_median_ms = median_f64(&mut cold_runs_ms);
    let cold_in_process_min_ms = cold_runs_ms.iter().copied().fold(f64::INFINITY, f64::min);

    // 2. Cold & warm `--cache` CLI binary execution on disk (if release binary exists)
    let release_bin = Path::new("target/release/graphql-codegen-rs");
    let mut cold_cli_ms = None;
    let mut warm_cache_cli_ms = None;
    if release_bin.exists() {
        let abs_bin = fs::canonicalize(release_bin)?;
        let t0 = Instant::now();
        let out_cold = ProcessCommand::new(&abs_bin)
            .current_dir(&bench_dir)
            .args(["--config", "codegen.yml", "--cache", "--silent"])
            .output()?;
        if out_cold.status.success() {
            cold_cli_ms = Some(t0.elapsed().as_secs_f64() * 1000.0);
            let t1 = Instant::now();
            let out_warm = ProcessCommand::new(&abs_bin)
                .current_dir(&bench_dir)
                .args(["--config", "codegen.yml", "--cache", "--silent"])
                .output()?;
            if out_warm.status.success() {
                warm_cache_cli_ms = Some(t1.elapsed().as_secs_f64() * 1000.0);
            }
        }
    }

    // 3. Upstream @graphql-codegen/cli cold comparison on the exact same 1,000-file workspace
    let mut upstream_cold_median_ms = None;
    let mut cold_speedup = None;
    if Path::new("oracle/node_modules").exists() {
        let up_iters = oracle_iters.clamp(1, 2);
        let output = ProcessCommand::new("node")
            .args([
                "oracle/run-oracle.mjs",
                "bench-monorepo",
                &bench_dir.to_string_lossy(),
                "--repeat",
                &up_iters.to_string(),
            ])
            .output()?;
        if output.status.success() {
            #[derive(Deserialize)]
            struct MonoOracle {
                median_ms: f64,
            }
            if let Ok(parsed) = serde_json::from_slice::<MonoOracle>(&output.stdout) {
                upstream_cold_median_ms = Some(parsed.median_ms);
                if cold_in_process_median_ms > 0.0 {
                    cold_speedup = Some(parsed.median_ms / cold_in_process_median_ms);
                }
            }
        }
    }

    // 4. Warm incremental `--watch` dependency graph on all 1,000 files
    let mut graph = IncrementalGraph::build(&schema_sources, &doc_sources)?;
    let leaf_src = doc_sources
        .iter()
        .find(|s| s.name.ends_with(".vue") && s.name.contains("domain_05"))
        .cloned()
        .ok_or("missing leaf .vue source in 1,000-file bench")?;
    let mut leaf_runs_ms = Vec::with_capacity(rust_iters);
    let mut leaf_affected = 0usize;
    for i in 0..rust_iters {
        let modified = Source::new(
            leaf_src.name.clone(),
            format!("{}<!-- edit-{i} -->\n", leaf_src.body),
        );
        let t0 = Instant::now();
        let inv = graph.update_document_file(&modified)?;
        let out =
            graph.regenerate_near_operation_files(&inv.affected_doc_files, "", &cfg, &preset)?;
        leaf_runs_ms.push(t0.elapsed().as_secs_f64() * 1000.0);
        leaf_affected = out.len();
    }
    let warm_watch_leaf_median_ms = median_f64(&mut leaf_runs_ms);
    let warm_watch_leaf_min_ms = leaf_runs_ms.iter().copied().fold(f64::INFINITY, f64::min);

    let shared_frag_path = "packages/domain_05/shared/user.graphql";
    let mut frag_runs_ms = Vec::with_capacity(rust_iters);
    let mut frag_affected = 0usize;
    for i in 0..rust_iters {
        let extra_field = if i % 2 == 0 { "  createdAt\n" } else { "" };
        let modified = Source::new(
            shared_frag_path,
            format!("fragment Domain05UserFields on User {{\n  id\n  name\n  email\n  tier\n{extra_field}}}\n"),
        );
        let t0 = Instant::now();
        let inv = graph.update_document_file(&modified)?;
        let out =
            graph.regenerate_near_operation_files(&inv.affected_doc_files, "", &cfg, &preset)?;
        frag_runs_ms.push(t0.elapsed().as_secs_f64() * 1000.0);
        frag_affected = out.len();
    }
    let warm_watch_fragment_median_ms = median_f64(&mut frag_runs_ms);
    let warm_watch_fragment_min_ms = frag_runs_ms.iter().copied().fold(f64::INFINITY, f64::min);

    let _ = fs::remove_dir_all(&bench_dir);

    let total_files = doc_sources.len();
    println!(
        "1,000-File Monorepo ({tsx_files} .tsx + {vue_files} .vue + {graphql_files} .graphql -> {generated_files} outputs, {generated_bytes} bytes):"
    );
    println!(
        "  Cold in-process (Rust, median of {cold_iters} runs): {cold_in_process_median_ms:.3} ms (min {cold_in_process_min_ms:.3} ms)"
    );
    if let (Some(c), Some(w)) = (cold_cli_ms, warm_cache_cli_ms) {
        println!("  CLI end-to-end on disk: cold {c:.3} ms | warm --cache no-op {w:.3} ms");
    }
    if let (Some(up), Some(sp)) = (upstream_cold_median_ms, cold_speedup) {
        println!("  @graphql-codegen/cli (Node.js cold in-process): {up:.3} ms -> {sp:.1}x faster");
    }
    println!(
        "  Warm --watch leaf edit ({leaf_affected}/{total_files} rebuilt): {warm_watch_leaf_median_ms:.3} ms median (min {warm_watch_leaf_min_ms:.3} ms)"
    );
    println!(
        "  Warm --watch shared fragment fan-out ({frag_affected}/{total_files} rebuilt): {warm_watch_fragment_median_ms:.3} ms median (min {warm_watch_fragment_min_ms:.3} ms)"
    );

    Ok(Some(Monorepo1000Bench {
        total_files,
        tsx_files,
        vue_files,
        graphql_files,
        generated_files,
        generated_bytes,
        cold_in_process_median_ms,
        cold_in_process_min_ms,
        cold_cli_ms,
        warm_cache_cli_ms,
        upstream_cold_median_ms,
        cold_speedup,
        warm_watch_leaf_affected: leaf_affected,
        warm_watch_leaf_median_ms,
        warm_watch_leaf_min_ms,
        warm_watch_fragment_affected: frag_affected,
        warm_watch_fragment_median_ms,
        warm_watch_fragment_min_ms,
        iters: rust_iters,
    }))
}

fn bench_incremental_watch_500(
    iters: usize,
) -> Result<Option<IncrementalWatchBench>, Box<dyn std::error::Error>> {
    let fixture_dir = PathBuf::from("parity/fixtures/92_stress_500_vue_ts_files");
    if !fixture_dir.exists() {
        return Ok(None);
    }
    let inputs = load_fixture_inputs(&fixture_dir)?;
    let mut graph = IncrementalGraph::build(&inputs.schema, &inputs.documents)?;
    let total_files = graph.doc_file_count();
    let Some(sample_src) = inputs.documents.iter().find(|s| s.name.ends_with(".vue")) else {
        return Ok(None);
    };
    let preset = NearOperationFileConfig {
        extension: ".generated.ts".to_string(),
        base_types_path: "types.ts".to_string(),
        folder: "__generated__".to_string(),
        import_types_namespace: Some("Types".to_string()),
        ..NearOperationFileConfig::default()
    };

    let mut runs_ms = Vec::with_capacity(iters);
    let mut last_affected = 0usize;
    for i in 0..iters {
        let modified = Source::new(
            sample_src.name.clone(),
            format!("{}<!-- watch-edit-{i} -->\n", sample_src.body),
        );
        let t0 = Instant::now();
        let inv = graph.update_document_file(&modified)?;
        let out = graph.regenerate_near_operation_files(
            &inv.affected_doc_files,
            "",
            &inputs.config,
            &preset,
        )?;
        runs_ms.push(t0.elapsed().as_secs_f64() * 1000.0);
        last_affected = out.len();
    }
    let median_ms = median_f64(&mut runs_ms);
    let min_ms = runs_ms.iter().copied().fold(f64::INFINITY, f64::min);
    println!(
        "Incremental --watch ({total_files} .vue/.ts files, 1-file edit -> {last_affected} output rebuilt):"
    );
    println!(
        "  graphql-codegen-rs (Rust, median of {iters} runs): {median_ms:.3} ms (min {min_ms:.3} ms)"
    );
    Ok(Some(IncrementalWatchBench {
        workspace_files: total_files,
        affected_files: last_affected,
        iters,
        median_ms,
        min_ms,
    }))
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let cli = Cli::parse();
    match cli.command {
        Command::Verify {
            strict,
            live_oracle,
        } => run_verify(strict, live_oracle),
        Command::Bench {
            fixture,
            rust_iters,
            oracle_iters,
        } => run_bench(&fixture, rust_iters, oracle_iters),
        Command::Check { dirs, write } => run_check(&dirs, write),
    }
}

fn run_check(dirs: &[PathBuf], write: bool) -> Result<(), Box<dyn std::error::Error>> {
    let mut failed = 0usize;
    for dir in dirs {
        let inputs = load_fixture_inputs(dir)?;
        match generate_fixture(&inputs) {
            Err(err) if inputs.expect_error => {
                println!("ok   {} (rejected cleanly: {err})", dir.display());
            }
            Err(err) => {
                failed += 1;
                println!("FAIL {}: codegen error: {err}", dir.display());
            }
            Ok(_) if inputs.expect_error => {
                failed += 1;
                println!("FAIL {}: expected error but succeeded", dir.display());
            }
            Ok(outputs) => {
                if write {
                    write_output_map(&dir.join("rust-out"), &outputs)?;
                }
                let expected = read_expected_map(&dir.join("expected"))?;
                let mut diffs = Vec::new();
                if compare_output_maps("expected", &expected, &outputs, &mut diffs) {
                    println!("ok   {}", dir.display());
                } else {
                    failed += 1;
                    println!("FAIL {}: {}", dir.display(), diffs.join("; "));
                }
            }
        }
    }
    if failed > 0 {
        return Err(format!("{failed} fixture(s) diverge").into());
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn detects_typescript_file_extensions() {
        assert!(is_ts_file(Path::new("types.ts")));
        assert!(is_ts_file(Path::new("Component.tsx")));
        assert!(is_ts_file(Path::new("module.mts")));
        assert!(is_ts_file(Path::new("common.cts")));
        assert!(is_ts_file(Path::new("UPPER.TS")));
        assert!(!is_ts_file(Path::new("schema.graphql")));
        assert!(!is_ts_file(Path::new("possibleTypes.json")));
        assert!(!is_ts_file(Path::new("README")));
    }

    #[test]
    fn sanitizes_host_paths_from_diagnostics() {
        let cwd = std::env::current_dir().ok().unwrap_or_default();
        let fake_tmp = cwd.join("parity/tmp/record-tsc/100_demo");
        let raw = format!(
            "error TS18003: No inputs were found in config file '{}/tsconfig.oracle-check.json'.",
            fake_tmp.display()
        );
        let cleaned = sanitize_host_paths(&raw, &[&fake_tmp]);
        assert_eq!(
            cleaned,
            "error TS18003: No inputs were found in config file 'tsconfig.oracle-check.json'."
        );
        assert!(!cleaned.contains(&cwd.to_string_lossy().to_string()));
    }
}
