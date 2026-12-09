#![forbid(unsafe_code)]

mod glob;
mod yaml;

use clap::{Args, Parser, Subcommand};
use graphql_codegen_core::{
    build_schema, generate_client_preset, generate_near_operation_files, generate_with,
    parse_documents_with_warnings, AvoidOptionals, ClientPresetConfig, CodegenConfig, DocumentMode,
    NearOperationFileConfig, Plugin, ScalarMapping, Source,
};
use serde_json::Value;
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::ExitCode;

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
    Generate(GenerateArgs),
}

#[derive(Debug, Clone, Default, Args)]
struct GenerateArgs {
    /// Path to a codegen.yml / codegen.yaml / codegen.json configuration file
    #[arg(short, long)]
    config: Option<PathBuf>,

    /// GraphQL schema file path(s) or glob pattern(s)
    #[arg(short, long = "schema")]
    schema: Vec<String>,

    /// GraphQL documents file path(s) or glob pattern(s) (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`)
    #[arg(short, long = "documents")]
    documents: Vec<String>,

    /// Output TypeScript file or preset directory path (use `-` for stdout)
    #[arg(short, long)]
    output: Option<PathBuf>,

    /// Plugin(s) to run (`typescript`, `typescript-operations`).
    /// Defaults to `typescript-operations` when `--documents` is provided, else `typescript`.
    #[arg(short, long = "plugin")]
    plugins: Vec<String>,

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

    /// Omit `__typename` from generated object types
    #[arg(long)]
    skip_typename: bool,

    /// Make `__typename` non-optional on object and operation result types
    #[arg(long)]
    non_optional_typename: bool,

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

    /// Document representation for `client` preset (`document-node` or `string`)
    #[arg(long)]
    document_mode: Option<String>,

    /// Custom scalar mapping in `GraphQLScalar=TsType` format (repeatable)
    #[arg(long = "scalar", value_name = "K=V")]
    scalars: Vec<String>,

    /// Verify generated output matches existing files on disk without writing (exits non-zero on drift)
    #[arg(long)]
    check: bool,
}

#[derive(Debug, Clone)]
enum TargetKind {
    Plugins(Vec<Plugin>),
    ClientPreset(ClientPresetConfig),
    NearOperationFile(NearOperationFileConfig),
}

#[derive(Debug)]
struct OutputTarget {
    output_path: PathBuf,
    schema_patterns: Vec<String>,
    document_patterns: Vec<String>,
    kind: TargetKind,
    config: CodegenConfig,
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
        "documentNode" | "document-node" | "documentNodeImportFragments" => {
            Ok(DocumentMode::DocumentNode)
        }
        "string" => Ok(DocumentMode::String),
        other => Err(format!(
            "unsupported documentMode \"{other}\" (expected `documentNode` or `string`)"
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
    if args.skip_typename {
        cfg.skip_typename = true;
    }
    if args.non_optional_typename {
        cfg.non_optional_typename = true;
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
    if let Some(dm) = &args.document_mode {
        cfg.document_mode = parse_document_mode(dm)?;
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
            if k == "scalars" {
                if let Some(new_scalars) = v.as_object() {
                    let entry = base_obj
                        .entry("scalars".to_string())
                        .or_insert_with(|| Value::Object(serde_json::Map::new()));
                    if let Some(existing_scalars) = entry.as_object_mut() {
                        for (sk, sv) in new_scalars {
                            existing_scalars.insert(sk.clone(), sv.clone());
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
                    plugins.push(Plugin::from_name(name).map_err(|e| e.to_string())?);
                    if plugin_cfg.is_object() {
                        *target_cfg = merge_config_value(target_cfg, plugin_cfg)?;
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
        if let Some(ns) = obj.get("importTypesNamespace").and_then(|v| v.as_str()) {
            out.import_types_namespace = Some(ns.to_string());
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
) -> Result<(PathBuf, Vec<OutputTarget>), String> {
    let raw = fs::read_to_string(config_path)
        .map_err(|e| format!("failed to read config {}: {e}", config_path.display()))?;
    let root = yaml::parse_yaml_or_json(&raw)
        .map_err(|e| format!("failed to parse config {}: {e}", config_path.display()))?;
    let obj = root.as_object().ok_or_else(|| {
        format!(
            "config {} must be a YAML/JSON object",
            config_path.display()
        )
    })?;

    let base_dir = config_path
        .parent()
        .filter(|p| !p.as_os_str().is_empty())
        .unwrap_or_else(|| Path::new("."))
        .to_path_buf();

    let global_schema = if !args.schema.is_empty() {
        args.schema.clone()
    } else if let Some(s) = obj.get("schema") {
        value_to_string_list(s, "schema")?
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

        let kind = if let Some(preset_val) = spec_obj.get("preset") {
            let preset_name = preset_val
                .as_str()
                .ok_or_else(|| format!("generates target `{out_key}` `preset` must be a string"))?;
            parse_preset_name(preset_name, spec_obj.get("presetConfig"), args)?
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

        apply_cli_overrides(&mut target_cfg, args)?;

        let schema_patterns = if let Some(s) = spec_obj.get("schema") {
            value_to_string_list(s, "schema")?
        } else {
            global_schema.clone()
        };
        if schema_patterns.is_empty() {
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

        targets.push(OutputTarget {
            output_path: out_path,
            schema_patterns,
            document_patterns,
            kind,
            config: target_cfg,
        });
    }

    if targets.is_empty() {
        return Err("config `generates` has no output targets".to_string());
    }

    Ok((base_dir, targets))
}

fn load_sources(base_dir: &Path, patterns: &[String]) -> Result<Vec<Source>, String> {
    if patterns.is_empty() {
        return Ok(Vec::new());
    }
    let paths = glob::expand_patterns(base_dir, patterns)?;
    let mut sources = Vec::with_capacity(paths.len());
    for p in paths {
        let body =
            fs::read_to_string(&p).map_err(|e| format!("failed to read {}: {e}", p.display()))?;
        let name = p.to_string_lossy().to_string();
        sources.push(Source::new(name, body));
    }
    Ok(sources)
}

fn write_or_check_file(
    path: &Path,
    rendered: &str,
    check: bool,
    drift_files: &mut Vec<String>,
) -> Result<(), String> {
    if check {
        match fs::read_to_string(path) {
            Ok(existing) if existing.replace("\r\n", "\n") == rendered.replace("\r\n", "\n") => {
                eprintln!("OK (up-to-date): {}", path.display());
            }
            Ok(_) => {
                drift_files.push(format!("{} (out of date)", path.display()));
            }
            Err(_) => {
                drift_files.push(format!("{} (missing)", path.display()));
            }
        }
    } else {
        if let Some(parent) = path.parent() {
            if !parent.as_os_str().is_empty() {
                fs::create_dir_all(parent)
                    .map_err(|e| format!("failed to create {}: {e}", parent.display()))?;
            }
        }
        fs::write(path, rendered)
            .map_err(|e| format!("failed to write {}: {e}", path.display()))?;
        eprintln!("Generated {} ({} bytes)", path.display(), rendered.len());
    }
    Ok(())
}

fn run_generate(args: &GenerateArgs) -> Result<(), String> {
    let (base_dir, targets) = if let Some(config_path) = &args.config {
        load_targets_from_config(config_path, args)?
    } else {
        if args.schema.is_empty() {
            return Err(
                "missing `--schema <PATH>` (or `--config <codegen.yml>`). Run with `--help` for usage."
                    .to_string(),
            );
        }
        let mut cfg = CodegenConfig::default();
        apply_cli_overrides(&mut cfg, args)?;

        let kind = if let Some(preset_name) = &args.preset {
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

        let output_path = args.output.clone().unwrap_or_else(|| PathBuf::from("-"));

        (
            PathBuf::from("."),
            vec![OutputTarget {
                output_path,
                schema_patterns: args.schema.clone(),
                document_patterns: args.documents.clone(),
                kind,
                config: cfg,
            }],
        )
    };

    let mut drift_files: Vec<String> = Vec::new();

    for target in &targets {
        let schema_sources = load_sources(&base_dir, &target.schema_patterns)?;
        let doc_sources = load_sources(&base_dir, &target.document_patterns)?;
        let schema = build_schema(&schema_sources).map_err(|e| e.to_string())?;

        match &target.kind {
            TargetKind::Plugins(plugins) => {
                let (documents, warnings) =
                    parse_documents_with_warnings(&doc_sources).map_err(|e| e.to_string())?;
                for w in &warnings {
                    eprintln!("warning: {}:{}: {}", w.source_name, w.line, w.message);
                }
                let rendered = generate_with(&schema, &documents, plugins, &target.config)
                    .map_err(|e| e.to_string())?;

                if target.output_path == Path::new("-") {
                    if args.check {
                        return Err(
                            "`--check` requires a file `--output` path (not stdout)".to_string()
                        );
                    }
                    print!("{rendered}");
                    continue;
                }
                write_or_check_file(&target.output_path, &rendered, args.check, &mut drift_files)?;
            }
            TargetKind::ClientPreset(preset_cfg) => {
                if target.output_path == Path::new("-") {
                    return Err("`client` preset requires a directory `--output` path".to_string());
                }
                let out = generate_client_preset(&schema, &doc_sources, &target.config, preset_cfg)
                    .map_err(|e| e.to_string())?;
                for w in &out.warnings {
                    eprintln!("warning: {}:{}: {}", w.source_name, w.line, w.message);
                }
                for (rel_name, content) in &out.files {
                    let full_path = target.output_path.join(rel_name);
                    write_or_check_file(&full_path, content, args.check, &mut drift_files)?;
                }
            }
            TargetKind::NearOperationFile(preset_cfg) => {
                let base_out_str = target.output_path.to_string_lossy().to_string();
                let out = generate_near_operation_files(
                    &schema,
                    &doc_sources,
                    &base_out_str,
                    &target.config,
                    preset_cfg,
                )
                .map_err(|e| e.to_string())?;
                for w in &out.warnings {
                    eprintln!("warning: {}:{}: {}", w.source_name, w.line, w.message);
                }
                for (out_path, content) in &out.files {
                    write_or_check_file(
                        Path::new(out_path),
                        content,
                        args.check,
                        &mut drift_files,
                    )?;
                }
            }
        }
    }

    if !drift_files.is_empty() {
        return Err(format!(
            "check failed; generated output differs from disk:\n  - {}",
            drift_files.join("\n  - ")
        ));
    }
    Ok(())
}

fn has_direct_generate_args(args: &GenerateArgs) -> bool {
    args.config.is_some() || !args.schema.is_empty()
}

fn main() -> ExitCode {
    let cli = Cli::parse();

    if cli.info {
        println!(
            "graphql-codegen-rs {} targeting compatibility with @graphql-codegen/cli (typescript, typescript-operations, client-preset, near-operation-file)",
            env!("CARGO_PKG_VERSION")
        );
        return ExitCode::SUCCESS;
    }

    let result = match &cli.command {
        Some(Command::Generate(args)) => run_generate(args),
        None if has_direct_generate_args(&cli.direct) => run_generate(&cli.direct),
        None => {
            println!(
                "graphql-codegen-rs {} — run `graphql-codegen-rs generate --schema schema.graphql --output types.ts` or `graphql-codegen-rs --config codegen.yml`.",
                env!("CARGO_PKG_VERSION")
            );
            return ExitCode::SUCCESS;
        }
    };

    match result {
        Ok(()) => ExitCode::SUCCESS,
        Err(err) => {
            eprintln!("error: {err}");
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
}
