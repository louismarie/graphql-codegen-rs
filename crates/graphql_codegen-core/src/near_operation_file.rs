//! Clean-room Rust emitter matching `@graphql-codegen/near-operation-file-preset@6.0.2`.
//!
//! Emits a sibling `<name>.generated.ts` (configurable `extension`, `folder` subfolder,
//! `importTypesNamespace`, and `useTypeImports`) next to each document source file
//! (`.graphql`, `.gql`, `.ts`, `.tsx`, `.vue`), with a relative
//! `import [type ]* as <Namespace> from '<baseTypesPath>'` statement and cross-directory
//! relative fragment imports (`../../shared/user.generated`).

use crate::ast::{Definition, Document, FragmentDefinition, Selection, SelectionSet};
use crate::config::{CodegenConfig, InlineFragmentTypes};
use crate::extract::ExtractionWarning;
use crate::naming::{convert_name_with_opts, fragment_type_suffix};
use crate::operations::operations_plugin_for_preset;
use crate::schema::Schema;
use crate::typed_document_node::typed_document_node_plugin_for_preset;
use crate::validate::{validate_sourced_documents, SourcedDocument, ValidationOptions};
use crate::{assemble, CodegenError, Plugin, PluginOutput, Source};
use std::collections::{BTreeMap, BTreeSet, HashMap};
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
    /// Plugins to run per generated operation file (empty defaults to `[Plugin::TypescriptOperations]`).
    pub plugins: Vec<Plugin>,
}

impl Default for NearOperationFileConfig {
    fn default() -> Self {
        NearOperationFileConfig {
            extension: ".generated.ts".to_string(),
            base_types_path: String::new(),
            folder: String::new(),
            import_types_namespace: None,
            plugins: Vec::new(),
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

/// Entry in the cross-file fragment registry built by `near-operation-file`.
pub(crate) struct RegisteredFragment<'a> {
    pub file_path: String,
    pub possible_types: Vec<String>,
    pub def: &'a FragmentDefinition,
}

/// Computes the sibling generated file path for a source document file.
pub fn compute_sibling_path(source_path: &str, folder: &str, extension: &str) -> String {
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
    let mut sourced_docs_owned: Vec<(String, Document)> = Vec::new();

    for item in crate::extract_and_parse_sources_parallel(&sorted)? {
        warnings.extend(item.warnings);
        let docs_for_file: Vec<Document> = item.docs.into_iter().map(|(_, d)| d).collect();
        if !docs_for_file.is_empty() {
            for d in &docs_for_file {
                sourced_docs_owned.push((item.source_name.clone(), d.clone()));
            }
            per_file_docs.push((item.source_name, docs_for_file));
        }
    }

    if !sourced_docs_owned.is_empty() {
        let sourced: Vec<SourcedDocument<'_>> = sourced_docs_owned
            .iter()
            .map(|(name, document)| SourcedDocument {
                source_name: name.as_str(),
                document,
            })
            .collect();
        let val_opts = ValidationOptions::for_codegen(config.skip_documents_validation.as_ref());
        validate_sourced_documents(schema, &sourced, &val_opts).into_codegen_result()?;
    }

    let mut fragment_registry: HashMap<String, RegisteredFragment<'_>> = HashMap::new();
    let mut all_fragments: Vec<&FragmentDefinition> = Vec::new();
    for (src_path, file_docs) in &per_file_docs {
        let gen_path = compute_sibling_path(src_path, &preset.folder, &preset.extension);
        for doc in file_docs {
            for def in &doc.definitions {
                if let Definition::Fragment(f) = def {
                    all_fragments.push(f);
                    let possible_types: Vec<String> = schema
                        .possible_types(&f.type_condition)
                        .into_iter()
                        .map(str::to_string)
                        .collect();
                    fragment_registry.insert(
                        f.name.clone(),
                        RegisteredFragment {
                            file_path: gen_path.clone(),
                            possible_types,
                            def: f,
                        },
                    );
                }
            }
        }
    }

    let mut files = BTreeMap::new();
    for (src_path, file_docs) in &per_file_docs {
        let (out_path, rendered) = emit_single_near_operation_file(
            schema,
            src_path,
            file_docs,
            &all_fragments,
            &fragment_registry,
            base_output_dir,
            config,
            preset,
        )?;
        files.insert(out_path, rendered);
    }

    Ok(NearOperationFileOutput { files, warnings })
}

/// Emits a single `near-operation-file` generated output using pre-parsed documents and the
/// shared cross-file fragment registry (used both by full generation and incremental `--watch`).
#[allow(clippy::too_many_arguments)]
pub(crate) fn emit_single_near_operation_file(
    schema: &Schema,
    src_path: &str,
    file_docs: &[Document],
    all_fragments: &[&FragmentDefinition],
    fragment_registry: &HashMap<String, RegisteredFragment<'_>>,
    base_output_dir: &str,
    config: &CodegenConfig,
    preset: &NearOperationFileConfig,
) -> Result<(String, String), CodegenError> {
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

    let out_path = compute_sibling_path(src_path, &preset.folder, &preset.extension);
    let mut outputs: Vec<PluginOutput> = Vec::new();
    let import_ext = config.import_extension.as_deref().unwrap_or("");
    let import_kw = if config.use_type_imports {
        "import type"
    } else {
        "import"
    };

    if !config.global_namespace {
        if let Some(ns) = &namespace {
            if !preset.base_types_path.is_empty() {
                let raw_spec =
                    compute_base_types_import(&out_path, base_output_dir, &preset.base_types_path);
                let ext = if raw_spec.starts_with('.') || raw_spec.starts_with('/') {
                    import_ext
                } else {
                    ""
                };
                outputs.push(PluginOutput {
                    prepend: vec![format!("{import_kw} * as {ns} from '{raw_spec}{ext}';\n")],
                    content: String::new(),
                    append: Vec::new(),
                });
            }
        }

        if matches!(
            effective_cfg.inline_fragment_types,
            InlineFragmentTypes::Combine | InlineFragmentTypes::Mask
        ) {
            let frag_imports = build_fragment_import_statements(
                schema,
                &out_path,
                file_docs,
                fragment_registry,
                &effective_cfg,
                import_kw,
                import_ext,
            );
            if !frag_imports.is_empty() {
                outputs.push(PluginOutput {
                    prepend: frag_imports,
                    content: String::new(),
                    append: Vec::new(),
                });
            }
        }
    }

    let default_plugins = [Plugin::TypescriptOperations];
    let active_plugins: &[Plugin] = if preset.plugins.is_empty() {
        &default_plugins
    } else {
        &preset.plugins
    };
    let has_tdn = active_plugins.contains(&Plugin::TypedDocumentNode);
    for plugin in active_plugins {
        match plugin {
            Plugin::TypescriptOperations => {
                outputs.push(operations_plugin_for_preset(
                    schema,
                    file_docs,
                    all_fragments,
                    &effective_cfg,
                )?);
            }
            Plugin::TypedDocumentNode => {
                outputs.push(typed_document_node_plugin_for_preset(
                    schema,
                    file_docs,
                    all_fragments,
                    Some(src_path),
                    &effective_cfg,
                )?);
            }
            Plugin::TypescriptVueApollo => {
                outputs.push(crate::vue_apollo::vue_apollo_plugin(
                    schema,
                    file_docs,
                    &effective_cfg,
                    !has_tdn,
                )?);
            }
            Plugin::TypescriptReactApollo => {
                outputs.push(crate::react_apollo::react_apollo_plugin(
                    schema,
                    file_docs,
                    &effective_cfg,
                    !has_tdn,
                )?);
            }
            Plugin::TypescriptGenericSdk => {
                outputs.push(crate::generic_sdk::generic_sdk_plugin_for_preset(
                    schema,
                    file_docs,
                    all_fragments,
                    Some(src_path),
                    &effective_cfg,
                )?);
            }
            Plugin::TypescriptGraphqlRequest => {
                outputs.push(crate::graphql_request::graphql_request_plugin_for_preset(
                    schema,
                    file_docs,
                    all_fragments,
                    Some(src_path),
                    &effective_cfg,
                )?);
            }
            Plugin::Add(add_cfg) => {
                outputs.push(crate::add_plugin(add_cfg)?);
            }
            other => {
                return Err(CodegenError::Unsupported(format!(
                    "plugin \"{}\" is not supported inside near-operation-file preset",
                    other.name()
                )));
            }
        }
    }
    Ok((out_path, assemble(&outputs)))
}

fn has_conditional_or_incremental_directive(directives: &[crate::ast::Directive]) -> bool {
    directives
        .iter()
        .any(|d| matches!(d.name.as_str(), "include" | "skip" | "defer" | "stream"))
}

fn extract_external_fragments_in_use(
    set: &SelectionSet,
    registry: &HashMap<String, RegisteredFragment<'_>>,
    local_fragments: &BTreeSet<String>,
    result: &mut Vec<(String, usize)>,
    levels: &mut HashMap<String, usize>,
    level: usize,
) {
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    extract_external_fragments_in_use(
                        sub,
                        registry,
                        local_fragments,
                        result,
                        levels,
                        level,
                    );
                }
            }
            Selection::InlineFragment(i) => {
                extract_external_fragments_in_use(
                    &i.selection_set,
                    registry,
                    local_fragments,
                    result,
                    levels,
                    level,
                );
            }
            Selection::FragmentSpread(s) => {
                if !local_fragments.contains(&s.name) {
                    let should_visit = match levels.get(&s.name) {
                        None => {
                            levels.insert(s.name.clone(), level);
                            result.push((s.name.clone(), level));
                            true
                        }
                        Some(&prev) if level < prev => {
                            levels.insert(s.name.clone(), level);
                            for (name, lvl) in result.iter_mut() {
                                if name == &s.name {
                                    *lvl = level;
                                }
                            }
                            true
                        }
                        _ => false,
                    };
                    if should_visit {
                        if let Some(reg) = registry.get(&s.name) {
                            let next_level =
                                if has_conditional_or_incremental_directive(&s.directives) {
                                    level
                                } else {
                                    level + 1
                                };
                            extract_external_fragments_in_use(
                                &reg.def.selection_set,
                                registry,
                                local_fragments,
                                result,
                                levels,
                                next_level,
                            );
                        }
                    }
                }
            }
        }
    }
}

fn analyze_used_fragment_types_in_set(
    schema: &Schema,
    set: &SelectionSet,
    current_type: &str,
    local_fragments: &BTreeSet<String>,
    registry: &HashMap<String, RegisteredFragment<'_>>,
    used_types: &mut HashMap<String, Vec<String>>,
) {
    for sel in &set.selections {
        match sel {
            Selection::FragmentSpread(s) => {
                if local_fragments.contains(&s.name) {
                    continue;
                }
                let Some(reg) = registry.get(&s.name) else {
                    continue;
                };
                if reg.possible_types.len() <= 1 {
                    continue;
                }
                let current_possible = schema.possible_types(current_type);
                let matching: Vec<String> = current_possible
                    .into_iter()
                    .filter(|p| reg.possible_types.iter().any(|r| r == p))
                    .map(str::to_string)
                    .collect();
                if !matching.is_empty() {
                    let entry = used_types.entry(s.name.clone()).or_default();
                    for m in matching {
                        if !entry.contains(&m) {
                            entry.push(m);
                        }
                    }
                }
            }
            Selection::InlineFragment(i) => {
                let next_type = i.type_condition.as_deref().unwrap_or(current_type);
                analyze_used_fragment_types_in_set(
                    schema,
                    &i.selection_set,
                    next_type,
                    local_fragments,
                    registry,
                    used_types,
                );
            }
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    if let Some(fd) = schema.field(current_type, &f.name) {
                        analyze_used_fragment_types_in_set(
                            schema,
                            sub,
                            fd.ty.named(),
                            local_fragments,
                            registry,
                            used_types,
                        );
                    }
                }
            }
        }
    }
}

fn build_fragment_import_statements(
    schema: &Schema,
    generated_file_path: &str,
    file_docs: &[Document],
    registry: &HashMap<String, RegisteredFragment<'_>>,
    cfg: &CodegenConfig,
    import_kw: &str,
    import_ext: &str,
) -> Vec<String> {
    let mut local_fragments: BTreeSet<String> = BTreeSet::new();
    for doc in file_docs {
        for def in &doc.definitions {
            if let Definition::Fragment(f) = def {
                local_fragments.insert(f.name.clone());
            }
        }
    }

    let mut fragments_in_use: Vec<(String, usize)> = Vec::new();
    let mut levels: HashMap<String, usize> = HashMap::new();
    let mut used_types: HashMap<String, Vec<String>> = HashMap::new();

    for doc in file_docs {
        for def in &doc.definitions {
            match def {
                Definition::Operation(op) => {
                    extract_external_fragments_in_use(
                        &op.selection_set,
                        registry,
                        &local_fragments,
                        &mut fragments_in_use,
                        &mut levels,
                        0,
                    );
                    if let Some(root) = schema.root_type(op.kind) {
                        analyze_used_fragment_types_in_set(
                            schema,
                            &op.selection_set,
                            root,
                            &local_fragments,
                            registry,
                            &mut used_types,
                        );
                    }
                }
                Definition::Fragment(f) => {
                    extract_external_fragments_in_use(
                        &f.selection_set,
                        registry,
                        &local_fragments,
                        &mut fragments_in_use,
                        &mut levels,
                        0,
                    );
                    analyze_used_fragment_types_in_set(
                        schema,
                        &f.selection_set,
                        &f.type_condition,
                        &local_fragments,
                        registry,
                        &mut used_types,
                    );
                }
                _ => {}
            }
        }
    }

    // Group imported identifiers by target generated file path in encounter order.
    let mut file_order: Vec<String> = Vec::new();
    let mut by_file: HashMap<String, Vec<String>> = HashMap::new();

    for (frag_name, level) in fragments_in_use {
        let Some(reg) = registry.get(&frag_name) else {
            continue;
        };
        if reg.file_path == generated_file_path {
            continue;
        }
        let is_spread_directly = level == 0 || cfg.dedupe_fragments;
        if !is_spread_directly {
            continue;
        }
        let suffix = fragment_type_suffix(cfg, &frag_name);
        let ids: Vec<String> = if reg.possible_types.len() == 1 {
            vec![convert_name_with_opts(
                cfg, &frag_name, "", suffix, true, true,
            )]
        } else if !reg.possible_types.is_empty() {
            let types_to_import: &[String] = used_types
                .get(&frag_name)
                .filter(|v| !v.is_empty())
                .map(Vec::as_slice)
                .unwrap_or(&reg.possible_types);
            types_to_import
                .iter()
                .map(|tn| {
                    let s = if suffix.is_empty() {
                        format!("_{tn}")
                    } else {
                        format!("_{tn}_{suffix}")
                    };
                    convert_name_with_opts(cfg, &frag_name, "", &s, true, true)
                })
                .collect()
        } else {
            Vec::new()
        };
        if !ids.is_empty() {
            if !by_file.contains_key(&reg.file_path) {
                file_order.push(reg.file_path.clone());
            }
            let entry = by_file.entry(reg.file_path.clone()).or_default();
            for id in ids {
                if !entry.contains(&id) {
                    entry.push(id);
                }
            }
        }
    }

    let gen_dir = Path::new(generated_file_path)
        .parent()
        .unwrap_or_else(|| Path::new(""));
    let mut statements = Vec::with_capacity(file_order.len());
    for target_file in file_order {
        if let Some(ids) = by_file.get(&target_file) {
            if ids.is_empty() {
                continue;
            }
            let rel = relative_posix(gen_dir, Path::new(&target_file));
            let spec = strip_ts_extension(&rel);
            statements.push(format!(
                "{import_kw} {{ {} }} from '{spec}{import_ext}';",
                ids.join(", ")
            ));
        }
    }
    statements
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
            compute_sibling_path("src/users/user.graphql", "__generated__", ".types.ts"),
            "src/users/__generated__/user.types.ts"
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
