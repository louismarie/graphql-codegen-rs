//! Workspace auto-discovery and `codegen.yml` / `codegen.ts` config scaffolder (`init` subcommand).

use graphql_codegen_core::ast::Definition;
use graphql_codegen_core::{
    extract_documents, is_extractable_code_file, is_introspection_json, parser,
};
use std::collections::BTreeSet;
use std::fs;
use std::path::{Path, PathBuf};

const IGNORED_DIRS: &[&str] = &[
    ".git",
    ".hg",
    ".svn",
    ".next",
    ".nuxt",
    ".output",
    ".cache",
    ".turbo",
    ".vscode",
    "node_modules",
    "target",
    "dist",
    "build",
    "out",
    "coverage",
    "__generated__",
    "gql",
];

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum InitFormat {
    Yml,
    Ts,
}

impl InitFormat {
    pub fn parse(raw: &str) -> Result<Self, String> {
        match raw.to_ascii_lowercase().as_str() {
            "yml" | "yaml" => Ok(InitFormat::Yml),
            "ts" | "typescript" => Ok(InitFormat::Ts),
            other => Err(format!(
                "unsupported --format \"{other}\" (expected `yml` or `ts`)"
            )),
        }
    }

    pub fn default_filename(self) -> &'static str {
        match self {
            InitFormat::Yml => "codegen.yml",
            InitFormat::Ts => "codegen.ts",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum InitPreset {
    Client,
    NearOperationFile,
    Resolvers,
}

impl InitPreset {
    pub fn parse(raw: &str) -> Result<Self, String> {
        match raw.to_ascii_lowercase().as_str() {
            "client" | "client-preset" => Ok(InitPreset::Client),
            "near-operation-file" | "near-operation-file-preset" => {
                Ok(InitPreset::NearOperationFile)
            }
            "resolvers" | "typescript-resolvers" => Ok(InitPreset::Resolvers),
            other => Err(format!(
                "unsupported --preset \"{other}\" (expected `client`, `near-operation-file`, or `resolvers`)"
            )),
        }
    }
}

#[derive(Debug, Clone, Default)]
pub struct DiscoveredWorkspace {
    pub schema_files: Vec<String>,
    pub introspection_files: Vec<String>,
    pub document_files: Vec<String>,
    pub has_src_dir: bool,
}

fn is_ignored_dir_name(name: &str) -> bool {
    IGNORED_DIRS.contains(&name)
}

fn is_skipped_code_filename(rel: &str) -> bool {
    let lower = rel.to_ascii_lowercase();
    lower.ends_with(".d.ts")
        || lower.ends_with(".generated.ts")
        || lower.ends_with(".generated.tsx")
        || lower == "codegen.ts"
        || lower == "codegen.js"
        || lower == "codegen.mts"
        || lower == "codegen.mjs"
        || lower.ends_with("/codegen.ts")
        || lower.ends_with("/codegen.js")
}

fn walk_confined(
    canon_root: &Path,
    dir: &Path,
    depth: usize,
    out: &mut Vec<(String, PathBuf)>,
) -> Result<(), String> {
    const MAX_WALK_DEPTH: usize = 16;
    if depth > MAX_WALK_DEPTH {
        return Ok(());
    }
    let entries = fs::read_dir(dir)
        .map_err(|e| format!("failed to read directory {}: {e}", dir.display()))?;
    let mut children: Vec<PathBuf> = Vec::new();
    for entry in entries {
        let entry = entry.map_err(|e| format!("failed to read directory entry: {e}"))?;
        children.push(entry.path());
    }
    children.sort();

    for path in children {
        let meta = match fs::symlink_metadata(&path) {
            Ok(m) => m,
            Err(_) => continue,
        };
        if meta.file_type().is_symlink() {
            // Never escape the workspace root via symlinks.
            let Ok(canon) = fs::canonicalize(&path) else {
                continue;
            };
            if !canon.starts_with(canon_root) {
                continue;
            }
            if canon.is_dir() {
                continue;
            }
        }
        if meta.is_dir() {
            if let Some(name) = path.file_name().and_then(|n| n.to_str()) {
                if is_ignored_dir_name(name) {
                    continue;
                }
            }
            walk_confined(canon_root, &path, depth + 1, out)?;
        } else if meta.is_file() {
            let Ok(canon_file) = fs::canonicalize(&path) else {
                continue;
            };
            if !canon_file.starts_with(canon_root) {
                continue;
            }
            let Ok(rel) = canon_file.strip_prefix(canon_root) else {
                continue;
            };
            let rel_str = rel.to_string_lossy().replace('\\', "/");
            out.push((rel_str, canon_file));
        }
    }
    Ok(())
}

/// Scans `root` (strictly confined, never following escaping symlinks) for GraphQL schemas
/// (`.graphql`, `.gql`, introspection `.json`) and executable documents (`.graphql`, `.gql`,
/// `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`).
pub fn discover_workspace(root: &Path) -> Result<DiscoveredWorkspace, String> {
    let canon_root = fs::canonicalize(root).map_err(|e| {
        format!(
            "failed to resolve workspace directory {}: {e}",
            root.display()
        )
    })?;
    if !canon_root.is_dir() {
        return Err(format!(
            "workspace path {} is not a directory",
            root.display()
        ));
    }

    let mut discovered = DiscoveredWorkspace {
        has_src_dir: canon_root.join("src").is_dir(),
        ..DiscoveredWorkspace::default()
    };

    let mut files = Vec::new();
    walk_confined(&canon_root, &canon_root, 0, &mut files)?;

    for (rel, full_path) in files {
        let ext = full_path
            .extension()
            .and_then(|e| e.to_str())
            .map(|s| s.to_ascii_lowercase());
        match ext.as_deref() {
            Some("graphql" | "gql") => {
                let Ok(body) = fs::read_to_string(&full_path) else {
                    continue;
                };
                if let Ok(doc) = parser::parse_document(&body) {
                    let mut has_schema = false;
                    let mut has_exec = false;
                    for def in &doc.definitions {
                        match def {
                            Definition::Type(_)
                            | Definition::TypeExtension(_)
                            | Definition::Schema(_)
                            | Definition::SchemaExtension(_)
                            | Definition::Directive(_) => has_schema = true,
                            Definition::Operation(_) | Definition::Fragment(_) => has_exec = true,
                        }
                    }
                    if has_schema {
                        discovered.schema_files.push(rel.clone());
                    }
                    if has_exec {
                        discovered.document_files.push(rel);
                    }
                }
            }
            Some("json") => {
                let lower = rel.to_ascii_lowercase();
                if lower.contains("schema") || lower.contains("introspection") {
                    if let Ok(body) = fs::read_to_string(&full_path) {
                        if is_introspection_json(&rel, &body) {
                            discovered.introspection_files.push(rel);
                        }
                    }
                }
            }
            Some(_) if is_extractable_code_file(&rel) && !is_skipped_code_filename(&rel) => {
                let Ok(body) = fs::read_to_string(&full_path) else {
                    continue;
                };
                let extracted = extract_documents(&rel, &body);
                if !extracted.documents.is_empty() {
                    discovered.document_files.push(rel);
                }
            }
            _ => {}
        }
    }

    discovered.schema_files.sort();
    discovered.schema_files.dedup();
    discovered.introspection_files.sort();
    discovered.introspection_files.dedup();
    discovered.document_files.sort();
    discovered.document_files.dedup();
    Ok(discovered)
}

fn top_dir(rel: &str) -> Option<&str> {
    rel.split_once('/').map(|(d, _)| d)
}

fn file_ext(rel: &str) -> Option<&str> {
    let base = rel.rsplit('/').next().unwrap_or(rel);
    base.rsplit_once('.').map(|(_, ext)| ext)
}

fn summarize_schemas(ws: &DiscoveredWorkspace) -> Vec<String> {
    if !ws.schema_files.is_empty() {
        if ws.schema_files.len() == 1 {
            return ws.schema_files.clone();
        }
        let dirs: BTreeSet<Option<&str>> = ws.schema_files.iter().map(|s| top_dir(s)).collect();
        let exts: BTreeSet<Option<&str>> = ws.schema_files.iter().map(|s| file_ext(s)).collect();
        if dirs.len() == 1 && exts.len() == 1 {
            if let (Some(Some(dir)), Some(Some(ext))) = (dirs.iter().next(), exts.iter().next()) {
                return vec![format!("{dir}/**/*.{ext}")];
            }
        }
        return ws.schema_files.clone();
    }
    if !ws.introspection_files.is_empty() {
        return vec![ws.introspection_files[0].clone()];
    }
    vec!["schema.graphql".to_string()]
}

fn summarize_documents(ws: &DiscoveredWorkspace) -> Vec<String> {
    if ws.document_files.is_empty() {
        let prefix = if ws.has_src_dir { "src/" } else { "" };
        return vec![
            format!("{prefix}**/*.ts"),
            format!("{prefix}**/*.tsx"),
            format!("{prefix}**/*.vue"),
        ];
    }
    let mut patterns: BTreeSet<String> = BTreeSet::new();
    for rel in &ws.document_files {
        let Some(ext) = file_ext(rel) else {
            patterns.insert(rel.clone());
            continue;
        };
        match top_dir(rel) {
            Some(dir) => {
                patterns.insert(format!("{dir}/**/*.{ext}"));
            }
            None => {
                patterns.insert(rel.clone());
            }
        }
    }
    patterns.into_iter().collect()
}

fn near_op_base_dir(ws: &DiscoveredWorkspace) -> String {
    if ws.has_src_dir {
        return "src".to_string();
    }
    let dirs: BTreeSet<&str> = ws
        .document_files
        .iter()
        .filter_map(|p| top_dir(p))
        .collect();
    if dirs.len() == 1 {
        if let Some(&only) = dirs.iter().next() {
            return only.to_string();
        }
    }
    ".".to_string()
}

fn yaml_quote(s: &str) -> String {
    serde_json::to_string(s).unwrap_or_else(|_| format!("\"{s}\""))
}

fn ts_quote(s: &str) -> String {
    let escaped = s.replace('\\', "\\\\").replace('\'', "\\'");
    format!("'{escaped}'")
}

/// Renders a clean, deterministic `codegen.yml` or `codegen.ts` matching `@graphql-codegen/cli`
/// conventions and directly loadable by `graphql-codegen-rs`.
pub fn render_config(ws: &DiscoveredWorkspace, format: InitFormat, preset: InitPreset) -> String {
    let schemas = summarize_schemas(ws);
    let documents = summarize_documents(ws);

    match format {
        InitFormat::Yml => render_yaml(&schemas, &documents, ws, preset),
        InitFormat::Ts => render_ts(&schemas, &documents, ws, preset),
    }
}

fn render_yaml(
    schemas: &[String],
    documents: &[String],
    ws: &DiscoveredWorkspace,
    preset: InitPreset,
) -> String {
    let mut out = String::from("overwrite: true\n");
    if schemas.len() == 1 {
        out.push_str(&format!("schema: {}\n", yaml_quote(&schemas[0])));
    } else {
        out.push_str("schema:\n");
        for s in schemas {
            out.push_str(&format!("  - {}\n", yaml_quote(s)));
        }
    }

    if preset != InitPreset::Resolvers {
        if documents.len() == 1 {
            out.push_str(&format!("documents: {}\n", yaml_quote(&documents[0])));
        } else {
            out.push_str("documents:\n");
            for d in documents {
                out.push_str(&format!("  - {}\n", yaml_quote(d)));
            }
        }
    }

    out.push_str("generates:\n");
    match preset {
        InitPreset::Client => {
            let target = if ws.has_src_dir { "src/gql/" } else { "gql/" };
            out.push_str(&format!("  {target}:\n"));
            out.push_str("    preset: client\n");
        }
        InitPreset::NearOperationFile => {
            let base = near_op_base_dir(ws);
            let (types_target, preset_target) = if base == "." {
                ("types.ts".to_string(), "./".to_string())
            } else {
                (format!("{base}/types.ts"), format!("{base}/"))
            };
            out.push_str(&format!("  {types_target}:\n"));
            out.push_str("    plugins:\n");
            out.push_str("      - typescript\n");
            out.push_str(&format!("  {preset_target}:\n"));
            out.push_str("    preset: near-operation-file\n");
            out.push_str("    presetConfig:\n");
            out.push_str("      extension: .generated.ts\n");
            out.push_str("      baseTypesPath: types.ts\n");
            out.push_str("    plugins:\n");
            out.push_str("      - typescript-operations\n");
            out.push_str("      - typed-document-node\n");
        }
        InitPreset::Resolvers => {
            let target = if ws.has_src_dir {
                "src/resolvers-types.ts"
            } else {
                "resolvers-types.ts"
            };
            out.push_str(&format!("  {target}:\n"));
            out.push_str("    plugins:\n");
            out.push_str("      - typescript\n");
            out.push_str("      - typescript-resolvers\n");
            out.push_str("    config:\n");
            out.push_str("      useIndexSignature: true\n");
        }
    }
    out
}

fn render_ts(
    schemas: &[String],
    documents: &[String],
    ws: &DiscoveredWorkspace,
    preset: InitPreset,
) -> String {
    let mut out = String::from("import type { CodegenConfig } from '@graphql-codegen/cli';\n\n");
    out.push_str("const config: CodegenConfig = {\n");
    out.push_str("  overwrite: true,\n");
    if schemas.len() == 1 {
        out.push_str(&format!("  schema: {},\n", ts_quote(&schemas[0])));
    } else {
        out.push_str("  schema: [\n");
        for s in schemas {
            out.push_str(&format!("    {},\n", ts_quote(s)));
        }
        out.push_str("  ],\n");
    }

    if preset != InitPreset::Resolvers {
        if documents.len() == 1 {
            out.push_str(&format!("  documents: {},\n", ts_quote(&documents[0])));
        } else {
            out.push_str("  documents: [\n");
            for d in documents {
                out.push_str(&format!("    {},\n", ts_quote(d)));
            }
            out.push_str("  ],\n");
        }
    }

    out.push_str("  generates: {\n");
    match preset {
        InitPreset::Client => {
            let target = if ws.has_src_dir { "src/gql/" } else { "gql/" };
            out.push_str(&format!("    {}: {{\n", ts_quote(target)));
            out.push_str("      preset: 'client',\n");
            out.push_str("    },\n");
        }
        InitPreset::NearOperationFile => {
            let base = near_op_base_dir(ws);
            let (types_target, preset_target) = if base == "." {
                ("types.ts".to_string(), "./".to_string())
            } else {
                (format!("{base}/types.ts"), format!("{base}/"))
            };
            out.push_str(&format!("    {}: {{\n", ts_quote(&types_target)));
            out.push_str("      plugins: ['typescript'],\n");
            out.push_str("    },\n");
            out.push_str(&format!("    {}: {{\n", ts_quote(&preset_target)));
            out.push_str("      preset: 'near-operation-file',\n");
            out.push_str("      presetConfig: {\n");
            out.push_str("        extension: '.generated.ts',\n");
            out.push_str("        baseTypesPath: 'types.ts',\n");
            out.push_str("      },\n");
            out.push_str("      plugins: ['typescript-operations', 'typed-document-node'],\n");
            out.push_str("    },\n");
        }
        InitPreset::Resolvers => {
            let target = if ws.has_src_dir {
                "src/resolvers-types.ts"
            } else {
                "resolvers-types.ts"
            };
            out.push_str(&format!("    {}: {{\n", ts_quote(target)));
            out.push_str("      plugins: ['typescript', 'typescript-resolvers'],\n");
            out.push_str("      config: {\n");
            out.push_str("        useIndexSignature: true,\n");
            out.push_str("      },\n");
            out.push_str("    },\n");
        }
    }
    out.push_str("  },\n");
    out.push_str("};\n\n");
    out.push_str("export default config;\n");
    out
}
