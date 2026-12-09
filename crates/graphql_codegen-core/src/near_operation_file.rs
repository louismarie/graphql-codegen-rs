//! Clean-room Rust emitter matching `@graphql-codegen/near-operation-file-preset@6.0.2`.
//!
//! Emits a sibling `<name>.generated.ts` (configurable extension & subfolder) next to each
//! document source file, with a relative `import [type ]* as Types from '<baseTypesPath>'`
//! statement and cross-file fragment resolution.

use crate::ast::{Definition, Document, FragmentDefinition};
use crate::config::CodegenConfig;
use crate::extract::{extract_documents, is_extractable_code_file, ExtractionWarning};
use crate::operations::operations_plugin_with_external_fragments;
use crate::parser::parse_document;
use crate::schema::Schema;
use crate::validate::validate_documents;
use crate::{assemble, CodegenError, PluginOutput, Source};
use std::collections::BTreeMap;
use std::path::{Component, Path, PathBuf};

/// Configuration for the `near-operation-file` preset (`presetConfig` in `codegen.yml`).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct NearOperationFileConfig {
    /// Output filename suffix (default: `".generated.ts"`).
    pub extension: String,
    /// Path to the base schema types file relative to the preset's `base_output_dir` (or
    /// prefixed with `~` for a package specifier).
    pub base_types_path: String,
    /// Optional subfolder placed next to each operation file (default: `""`).
    pub folder: String,
    /// Namespace identifier for imported base schema types (default: `"Types"` when
    /// `base_types_path` is non-empty).
    pub import_types_namespace: Option<String>,
}

impl Default for NearOperationFileConfig {
    fn default() -> Self {
        NearOperationFileConfig {
            extension: ".generated.ts".to_string(),
            base_types_path: String::new(),
            folder: String::new(),
            import_types_namespace: None,
        }
    }
}

/// Generated output map for `near-operation-file` preset.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct NearOperationFileOutput {
    /// Map of generated sibling file path -> TypeScript contents.
    pub files: BTreeMap<String, String>,
    /// Any extraction warnings from dynamic template literals in `.ts`/`.tsx`/`.vue` sources.
    pub warnings: Vec<ExtractionWarning>,
}

/// Generates sibling `<name><extension>` files for each operation/fragment source file.
pub fn generate_near_operation_files(
    schema: &Schema,
    sources: &[Source],
    base_output_dir: &str,
    config: &CodegenConfig,
    preset: &NearOperationFileConfig,
) -> Result<NearOperationFileOutput, CodegenError> {
    config.validate()?;

    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));

    let mut warnings = Vec::new();
    let mut per_file_docs: Vec<(String, Vec<Document>)> = Vec::new();
    let mut all_docs: Vec<Document> = Vec::new();

    for src in sorted {
        let mut docs_for_file = Vec::new();
        if is_extractable_code_file(&src.name) {
            let mut extracted = extract_documents(&src.name, &src.body);
            warnings.append(&mut extracted.warnings);
            for item in extracted.documents {
                if item.body.trim().is_empty() {
                    continue;
                }
                let parsed = parse_document(&item.body).map_err(|e| CodegenError::InSource {
                    source_name: format!("{}:{}", item.source_name, item.line),
                    error: Box::new(e),
                })?;
                docs_for_file.push(parsed);
            }
        } else if !src.body.trim().is_empty() {
            let parsed = parse_document(&src.body).map_err(|e| CodegenError::InSource {
                source_name: src.name.clone(),
                error: Box::new(e),
            })?;
            docs_for_file.push(parsed);
        }

        if !docs_for_file.is_empty() {
            all_docs.extend(docs_for_file.iter().cloned());
            per_file_docs.push((src.name.clone(), docs_for_file));
        }
    }

    if !all_docs.is_empty() {
        validate_documents(schema, &all_docs)?;
    }

    let all_fragments: Vec<&FragmentDefinition> = all_docs
        .iter()
        .flat_map(|d| d.definitions.iter())
        .filter_map(|def| match def {
            Definition::Fragment(f) => Some(f),
            _ => None,
        })
        .collect();

    let namespace = preset.import_types_namespace.clone().or_else(|| {
        if preset.base_types_path.is_empty() {
            None
        } else {
            Some("Types".to_string())
        }
    });

    let mut effective_cfg = config.clone();
    effective_cfg.namespaced_import_name = namespace.clone();
    effective_cfg.export_fragment_spread_sub_types = true;

    let mut files = BTreeMap::new();
    for (src_path, file_docs) in &per_file_docs {
        let out_path = compute_sibling_path(src_path, &preset.folder, &preset.extension);
        let ops_out = operations_plugin_with_external_fragments(
            schema,
            file_docs,
            &all_fragments,
            &effective_cfg,
        )?;

        let mut outputs: Vec<PluginOutput> = Vec::new();
        if let Some(ns) = &namespace {
            if !preset.base_types_path.is_empty() {
                let import_spec =
                    compute_base_types_import(&out_path, base_output_dir, &preset.base_types_path);
                let import_kw = if config.use_type_imports {
                    "import type"
                } else {
                    "import"
                };
                outputs.push(PluginOutput {
                    prepend: Vec::new(),
                    content: format!("{import_kw} * as {ns} from '{import_spec}';\n"),
                });
            }
        }
        outputs.push(ops_out);

        files.insert(out_path, assemble(&outputs));
    }

    Ok(NearOperationFileOutput { files, warnings })
}

fn compute_sibling_path(source_path: &str, folder: &str, extension: &str) -> String {
    let normalized = source_path.replace('\\', "/");
    let p = Path::new(&normalized);
    let parent = p.parent().unwrap_or_else(|| Path::new(""));
    let stem = p
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("generated");
    let mut out = PathBuf::from(parent);
    if !folder.is_empty() {
        out.push(folder);
    }
    out.push(format!("{stem}{extension}"));
    path_to_posix(&out)
}

fn compute_base_types_import(
    generated_file: &str,
    base_output_dir: &str,
    base_types_path: &str,
) -> String {
    if let Some(pkg) = base_types_path.strip_prefix('~') {
        return pkg.to_string();
    }
    let target_full = join_and_clean(base_output_dir, base_types_path);
    let gen_dir = Path::new(generated_file)
        .parent()
        .unwrap_or_else(|| Path::new(""));
    let rel = relative_posix(gen_dir, &target_full);
    strip_ts_extension(&rel)
}

fn strip_ts_extension(path: &str) -> String {
    for ext in [".d.ts", ".tsx", ".ts", ".jsx", ".js"] {
        if let Some(stripped) = path.strip_suffix(ext) {
            return stripped.to_string();
        }
    }
    path.to_string()
}

fn normalize_components(path: &Path) -> Vec<String> {
    let mut stack: Vec<String> = Vec::new();
    for comp in path.components() {
        match comp {
            Component::CurDir => {}
            Component::ParentDir => {
                if stack.last().is_some_and(|s| s != ".." && s != "/") {
                    stack.pop();
                } else {
                    stack.push("..".to_string());
                }
            }
            Component::RootDir => stack.push("/".to_string()),
            Component::Normal(s) => stack.push(s.to_string_lossy().to_string()),
            Component::Prefix(p) => stack.push(p.as_os_str().to_string_lossy().to_string()),
        }
    }
    stack
}

fn join_and_clean(base: &str, rel: &str) -> PathBuf {
    let p = Path::new(rel);
    let combined = if p.is_absolute() || base.is_empty() || base == "." {
        p.to_path_buf()
    } else {
        Path::new(base).join(p)
    };
    let comps = normalize_components(&combined);
    let mut out = PathBuf::new();
    for c in comps {
        out.push(c);
    }
    out
}

fn relative_posix(from_dir: &Path, to_file: &Path) -> String {
    let from = normalize_components(from_dir);
    let to = normalize_components(to_file);
    let mut common = 0usize;
    while common < from.len() && common < to.len() && from[common] == to[common] {
        common += 1;
    }
    let mut parts: Vec<String> = Vec::new();
    for _ in common..from.len() {
        parts.push("..".to_string());
    }
    for seg in &to[common..] {
        parts.push(seg.clone());
    }
    let joined = parts.join("/");
    if joined.starts_with('.') || joined.starts_with('/') {
        joined
    } else {
        format!("./{joined}")
    }
}

fn path_to_posix(p: &Path) -> String {
    p.to_string_lossy().replace('\\', "/")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn computes_sibling_and_relative_imports() {
        assert_eq!(
            compute_sibling_path("src/users/user.graphql", "", ".generated.ts"),
            "src/users/user.generated.ts"
        );
        assert_eq!(
            compute_base_types_import("src/users/user.generated.ts", "src/", "types.ts"),
            "../types"
        );
        assert_eq!(
            compute_base_types_import("src/user.generated.ts", "src/", "types.ts"),
            "./types"
        );
        assert_eq!(
            compute_base_types_import("src/users/user.generated.ts", "src/", "~@pkg/types"),
            "@pkg/types"
        );
    }
}
