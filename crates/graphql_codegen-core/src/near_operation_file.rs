//! Clean-room Rust emitter matching `@graphql-codegen/near-operation-file-preset@6.0.2`.
//!
//! Emits a sibling `<name>.generated.ts` (configurable `extension`, `folder` subfolder,
//! `fileName`, `filePerOperation`, `baseTypesPath`, `importTypesNamespace`,
//! `importAllFragmentsFrom`, and `useTypeImports`) next to each document source file
//! (`.graphql`, `.gql`, `.ts`, `.tsx`, `.vue`), with a relative
//! `import [type ]* as <Namespace> from '<baseTypesPath>'` statement (only when types are
//! referenced, matching upstream `isUsingTypes`) and cross-directory relative fragment
//! type and document (`*FragmentDoc`) imports.

use crate::ast::{
    print_fragment, Definition, Document, FragmentDefinition, Selection, SelectionSet, Type,
};
use crate::config::{CodegenConfig, DocumentMode, InlineFragmentTypes};
use crate::extract::ExtractionWarning;
use crate::naming::{convert_name_with_opts, fragment_type_suffix, fragment_variable_name};
use crate::operations::operations_plugin_for_preset;
use crate::schema::{Schema, TypeDef};
use crate::typed_document_node::typed_document_node_plugin_for_preset;
use crate::validate::{validate_sourced_documents, SourcedDocument, ValidationOptions};
use crate::{assemble, CodegenError, Plugin, PluginOutput, Source};
use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};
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
    /// Optional fixed output filename stem overriding the source file stem (default: `""`).
    /// Multiple source files mapping to the same generated path are merged deterministically.
    pub file_name: String,
    /// Emit one file named after the first operation (or fragment) name in each document.
    pub file_per_operation: bool,
    /// Namespace identifier for imported base schema types (default: `"Types"` when
    /// `base_types_path` is non-empty).
    pub import_types_namespace: Option<String>,
    /// Optional override module path (e.g. `"~@org/fragments"`, `"~../all-frags"`, or relative
    /// path) from which to import all external fragments.
    pub import_all_fragments_from: Option<String>,
    /// Plugins to run per generated operation file (empty defaults to `[Plugin::TypescriptOperations]`).
    pub plugins: Vec<Plugin>,
}

impl Default for NearOperationFileConfig {
    fn default() -> Self {
        NearOperationFileConfig {
            extension: ".generated.ts".to_string(),
            base_types_path: String::new(),
            folder: String::new(),
            file_name: String::new(),
            file_per_operation: false,
            import_types_namespace: None,
            import_all_fragments_from: None,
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

#[derive(Debug, Clone, PartialEq, Eq)]
struct FragmentImportIdent {
    name: String,
    is_document: bool,
}

#[derive(Debug, Clone)]
struct FragmentImportGroup {
    /// Target path (either a generated sibling file path or an `importAllFragmentsFrom` override).
    path: String,
    /// Whether `path` came from `importAllFragmentsFrom` (resolved relative to `base_output_dir`
    /// unless starting with `~`), rather than an already-normalized sibling generated path.
    is_override_source: bool,
    identifiers: Vec<FragmentImportIdent>,
}

/// Computes the sibling generated file path for a source document file.
pub fn compute_sibling_path(source_path: &str, folder: &str, extension: &str) -> String {
    compute_output_path_with_name(source_path, folder, "", extension)
}

/// Computes the generated file path taking `folder`, `file_name`, `file_per_operation`, and
/// `extension` into account (matching upstream `defineFilepathSubfolder` + `appendFileNameToFilePath`).
pub(crate) fn compute_output_path_for_docs(
    source_path: &str,
    file_docs: &[Document],
    preset: &NearOperationFileConfig,
) -> String {
    let mut custom_name = preset.file_name.as_str();
    if preset.file_per_operation {
        let first_op = file_docs.iter().find_map(|doc| {
            doc.definitions.iter().find_map(|d| match d {
                Definition::Operation(op) => op.name.as_deref().filter(|s| !s.is_empty()),
                _ => None,
            })
        });
        let first_frag = file_docs.iter().find_map(|doc| {
            doc.definitions.iter().find_map(|d| match d {
                Definition::Fragment(f) if !f.name.is_empty() => Some(f.name.as_str()),
                _ => None,
            })
        });
        if let Some(name) = first_op.or(first_frag) {
            custom_name = name;
        }
    }
    compute_output_path_with_name(source_path, &preset.folder, custom_name, &preset.extension)
}

pub(crate) fn compute_output_path_for_fragment(
    source_path: &str,
    fragment_name: &str,
    preset: &NearOperationFileConfig,
) -> String {
    let custom_name = if preset.file_per_operation && !fragment_name.is_empty() {
        fragment_name
    } else {
        preset.file_name.as_str()
    };
    compute_output_path_with_name(source_path, &preset.folder, custom_name, &preset.extension)
}

fn compute_output_path_with_name(
    source_path: &str,
    folder: &str,
    custom_file_name: &str,
    extension: &str,
) -> String {
    let normalized = source_path.replace('\\', "/");
    let p = Path::new(&normalized);
    let parent = p.parent().unwrap_or_else(|| Path::new(""));
    let stem = if !custom_file_name.is_empty() {
        custom_file_name
    } else {
        p.file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("generated")
    };
    let mut out = PathBuf::from(parent);
    if !folder.is_empty() {
        out.push(folder);
    }
    out.push(format!("{stem}{extension}"));
    let cleaned = clean_path(&out);
    path_to_posix(&cleaned)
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
    let mut duplicate_fragments: Vec<String> = Vec::new();
    for (src_path, file_docs) in &per_file_docs {
        for doc in file_docs {
            for def in &doc.definitions {
                if let Definition::Fragment(f) = def {
                    if schema.get(&f.type_condition).is_none() {
                        return Err(CodegenError::Validation(format!(
                            "Fragment \"{}\" is set on non-existing type \"{}\"!",
                            f.name, f.type_condition
                        )));
                    }
                    let gen_path = compute_output_path_for_fragment(src_path, &f.name, preset);
                    if let Some(prev) = fragment_registry.get(&f.name) {
                        if print_fragment(f) != print_fragment(prev.def) {
                            duplicate_fragments.push(f.name.clone());
                        }
                    }
                    all_fragments.push(f);
                    let possible_types: Vec<String> = schema
                        .possible_types(&f.type_condition)
                        .into_iter()
                        .map(str::to_string)
                        .collect();
                    fragment_registry.insert(
                        f.name.clone(),
                        RegisteredFragment {
                            file_path: gen_path,
                            possible_types,
                            def: f,
                        },
                    );
                }
            }
        }
    }
    if !duplicate_fragments.is_empty() {
        return Err(CodegenError::Validation(format!(
            "Multiple fragments with the name(s) \"{}\" were found.",
            duplicate_fragments.join(", ")
        )));
    }

    // Group source documents by generated output filename (matching upstream `filePathsMap`
    // so `fileName` overrides deterministically merge multiple sources in the same directory).
    let mut out_path_order: Vec<String> = Vec::new();
    let mut grouped: HashMap<String, (String, Vec<Document>)> = HashMap::new();
    for (src_path, file_docs) in &per_file_docs {
        let out_path = compute_output_path_for_docs(src_path, file_docs, preset);
        if let Some((_, docs)) = grouped.get_mut(&out_path) {
            docs.extend(file_docs.iter().cloned());
        } else {
            out_path_order.push(out_path.clone());
            grouped.insert(out_path, (src_path.clone(), file_docs.clone()));
        }
    }

    let mut files = BTreeMap::new();
    for out_path in out_path_order {
        if let Some((first_src_path, combined_docs)) = grouped.remove(&out_path) {
            let (emitted_path, rendered) = emit_single_near_operation_file_at(
                schema,
                &first_src_path,
                &out_path,
                &combined_docs,
                &all_fragments,
                &fragment_registry,
                base_output_dir,
                config,
                preset,
            )?;
            files.insert(emitted_path, rendered);
        }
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
    let out_path = compute_output_path_for_docs(src_path, file_docs, preset);
    emit_single_near_operation_file_at(
        schema,
        src_path,
        &out_path,
        file_docs,
        all_fragments,
        fragment_registry,
        base_output_dir,
        config,
        preset,
    )
}

#[allow(clippy::too_many_arguments)]
fn emit_single_near_operation_file_at(
    schema: &Schema,
    src_path: &str,
    out_path: &str,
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

    let mut outputs: Vec<PluginOutput> = Vec::new();
    let import_ext = config.import_extension.as_deref().unwrap_or("");
    let import_kw = if config.use_type_imports {
        "import type"
    } else {
        "import"
    };

    let (ordered_external_fragments, fragment_groups) = resolve_file_fragment_imports(
        schema,
        out_path,
        file_docs,
        fragment_registry,
        &effective_cfg,
        preset,
    );

    if !config.global_namespace {
        if let Some(ns) = &namespace {
            if !preset.base_types_path.is_empty()
                && is_using_types(schema, file_docs, &ordered_external_fragments)
            {
                let raw_spec =
                    compute_base_types_import(out_path, base_output_dir, &preset.base_types_path);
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
    }

    let default_plugins = [Plugin::TypescriptOperations];
    let active_plugins: &[Plugin] = if preset.plugins.is_empty() {
        &default_plugins
    } else {
        &preset.plugins
    };
    let has_tdn = active_plugins.contains(&Plugin::TypedDocumentNode);

    let frag_type_imports = if !config.global_namespace
        && matches!(
            effective_cfg.inline_fragment_types,
            InlineFragmentTypes::Combine | InlineFragmentTypes::Mask
        ) {
        render_fragment_type_imports(
            out_path,
            base_output_dir,
            &fragment_groups,
            import_kw,
            import_ext,
        )
    } else {
        Vec::new()
    };

    let frag_doc_imports = if !config.global_namespace {
        render_fragment_document_imports(out_path, base_output_dir, &fragment_groups, import_ext)
    } else {
        Vec::new()
    };

    // Pass external fragments in `fragmentsInUse` spread encounter order (matching upstream
    // `externalFragments`), preserving any remaining fragments for completeness.
    let mut preset_fragments: Vec<&FragmentDefinition> = ordered_external_fragments.clone();
    let mut seen_ext: HashSet<&str> = ordered_external_fragments
        .iter()
        .map(|f| f.name.as_str())
        .collect();
    for f in all_fragments {
        if seen_ext.insert(f.name.as_str()) {
            preset_fragments.push(f);
        }
    }

    for plugin in active_plugins {
        match plugin {
            Plugin::TypescriptOperations => {
                let mut out = operations_plugin_for_preset(
                    schema,
                    file_docs,
                    &preset_fragments,
                    &effective_cfg,
                )?;
                if !frag_type_imports.is_empty() {
                    let mut combined = frag_type_imports.clone();
                    combined.extend(out.prepend);
                    out.prepend = combined;
                }
                outputs.push(out);
            }
            Plugin::TypedDocumentNode => {
                let mut out = typed_document_node_plugin_for_preset(
                    schema,
                    file_docs,
                    &preset_fragments,
                    Some(src_path),
                    &effective_cfg,
                )?;
                if effective_cfg.typed_document_node_mode() == DocumentMode::GraphQLTag
                    && !frag_doc_imports.is_empty()
                {
                    out.prepend.extend(frag_doc_imports.iter().cloned());
                }
                outputs.push(out);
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
                let mut out = crate::generic_sdk::generic_sdk_plugin_for_preset(
                    schema,
                    file_docs,
                    &preset_fragments,
                    Some(src_path),
                    &effective_cfg,
                )?;
                if effective_cfg.generic_sdk_document_mode() == DocumentMode::GraphQLTag
                    && !frag_doc_imports.is_empty()
                {
                    out.prepend.extend(frag_doc_imports.iter().cloned());
                }
                outputs.push(out);
            }
            Plugin::TypescriptGraphqlRequest => {
                let mut out = crate::graphql_request::graphql_request_plugin_for_preset(
                    schema,
                    file_docs,
                    &preset_fragments,
                    Some(src_path),
                    &effective_cfg,
                )?;
                if effective_cfg.graphql_request_document_mode() == DocumentMode::GraphQLTag
                    && !frag_doc_imports.is_empty()
                {
                    out.prepend.extend(frag_doc_imports.iter().cloned());
                }
                outputs.push(out);
            }
            Plugin::NamedOperationsObject => {
                outputs.push(
                    crate::named_operations_object::named_operations_object_plugin(
                        file_docs,
                        &effective_cfg,
                    )?,
                );
            }
            Plugin::TypescriptDocumentNodes => {
                let mut out = crate::document_nodes::document_nodes_plugin_for_preset(
                    schema,
                    file_docs,
                    &preset_fragments,
                    Some(src_path),
                    &effective_cfg,
                    Some(out_path),
                )?;
                if effective_cfg.document_nodes_mode() == DocumentMode::GraphQLTag
                    && !frag_doc_imports.is_empty()
                {
                    out.prepend.extend(frag_doc_imports.iter().cloned());
                }
                outputs.push(out);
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
    Ok((out_path.to_string(), assemble(&outputs)))
}

/// Mirrors `@graphql-codegen/plugin-helpers`'s `isUsingTypes(document, [], schema)`:
/// returns `true` iff any variable, leaf field, fragment spread, or nullable object field
/// references schema types (so `__typename`-only parameterless operations omit the unused
/// `import * as Types from '...'` line).
fn is_using_types(
    schema: &Schema,
    file_docs: &[Document],
    external_fragments: &[&FragmentDefinition],
) -> bool {
    for doc in file_docs {
        for def in &doc.definitions {
            match def {
                Definition::Operation(op) => {
                    if !op.variable_definitions.is_empty() {
                        return true;
                    }
                    if let Some(root) = schema.root_type(op.kind) {
                        if selection_set_uses_types(schema, root, &op.selection_set) {
                            return true;
                        }
                    }
                }
                Definition::Fragment(f)
                    if selection_set_uses_types(schema, &f.type_condition, &f.selection_set) =>
                {
                    return true;
                }
                _ => {}
            }
        }
    }
    for f in external_fragments {
        if selection_set_uses_types(schema, &f.type_condition, &f.selection_set) {
            return true;
        }
    }
    false
}

fn has_nullable_type_recursively(ty: &Type) -> bool {
    match ty {
        Type::Named(_) | Type::List(_) => true,
        Type::NonNull(inner) => match inner.as_ref() {
            Type::List(elem) => has_nullable_type_recursively(elem),
            Type::NonNull(nested) => has_nullable_type_recursively(nested),
            Type::Named(_) => false,
        },
    }
}

fn selection_set_uses_types(schema: &Schema, parent_type: &str, set: &SelectionSet) -> bool {
    let parent_is_object = schema
        .get(parent_type)
        .is_some_and(|t| matches!(t.def, TypeDef::Object(_)));
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if f.name.starts_with("__") {
                    continue;
                }
                match &f.selection_set {
                    None => return true,
                    Some(sub) => {
                        if sub.selections.is_empty()
                            || sub
                                .selections
                                .iter()
                                .any(|s| matches!(s, Selection::FragmentSpread(_)))
                        {
                            return true;
                        }
                        if let Some(fd) = schema.field(parent_type, &f.name) {
                            if parent_is_object && has_nullable_type_recursively(&fd.ty) {
                                return true;
                            }
                            if selection_set_uses_types(schema, fd.ty.named(), sub) {
                                return true;
                            }
                        }
                    }
                }
            }
            Selection::InlineFragment(i) => {
                let target = i.type_condition.as_deref().unwrap_or(parent_type);
                if selection_set_uses_types(schema, target, &i.selection_set) {
                    return true;
                }
            }
            Selection::FragmentSpread(_) => {}
        }
    }
    false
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

/// Collects all external fragments transitively reachable from operations in `file_docs`
/// (stepping through local fragments as well), matching upstream `collectOperationFragments`.
fn collect_operation_fragments(
    file_docs: &[Document],
    registry: &HashMap<String, RegisteredFragment<'_>>,
    local_fragment_defs: &HashMap<String, &FragmentDefinition>,
) -> HashSet<String> {
    let mut reachable: HashSet<String> = HashSet::new();
    let mut visited: HashSet<String> = HashSet::new();

    fn walk(
        set: &SelectionSet,
        registry: &HashMap<String, RegisteredFragment<'_>>,
        local_fragment_defs: &HashMap<String, &FragmentDefinition>,
        reachable: &mut HashSet<String>,
        visited: &mut HashSet<String>,
    ) {
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    if let Some(sub) = &f.selection_set {
                        walk(sub, registry, local_fragment_defs, reachable, visited);
                    }
                }
                Selection::InlineFragment(i) => {
                    walk(
                        &i.selection_set,
                        registry,
                        local_fragment_defs,
                        reachable,
                        visited,
                    );
                }
                Selection::FragmentSpread(s) => {
                    if registry.contains_key(&s.name) {
                        reachable.insert(s.name.clone());
                    }
                    if !visited.insert(s.name.clone()) {
                        continue;
                    }
                    if let Some(reg) = registry.get(&s.name) {
                        walk(
                            &reg.def.selection_set,
                            registry,
                            local_fragment_defs,
                            reachable,
                            visited,
                        );
                    } else if let Some(local) = local_fragment_defs.get(&s.name) {
                        walk(
                            &local.selection_set,
                            registry,
                            local_fragment_defs,
                            reachable,
                            visited,
                        );
                    }
                }
            }
        }
    }

    for doc in file_docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                walk(
                    &op.selection_set,
                    registry,
                    local_fragment_defs,
                    &mut reachable,
                    &mut visited,
                );
            }
        }
    }
    reachable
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

fn resolve_file_fragment_imports<'a>(
    schema: &Schema,
    generated_file_path: &str,
    file_docs: &'a [Document],
    registry: &HashMap<String, RegisteredFragment<'a>>,
    cfg: &CodegenConfig,
    preset: &NearOperationFileConfig,
) -> (Vec<&'a FragmentDefinition>, Vec<FragmentImportGroup>) {
    let mut local_fragments: BTreeSet<String> = BTreeSet::new();
    let mut local_fragment_defs: HashMap<String, &FragmentDefinition> = HashMap::new();
    for doc in file_docs {
        for def in &doc.definitions {
            if let Definition::Fragment(f) = def {
                local_fragments.insert(f.name.clone());
                local_fragment_defs.insert(f.name.clone(), f);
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

    let operation_fragments =
        collect_operation_fragments(file_docs, registry, &local_fragment_defs);
    let is_graphql_tag_mode =
        cfg.document_mode.unwrap_or(DocumentMode::GraphQLTag) == DocumentMode::GraphQLTag;

    let mut ordered_external_fragments: Vec<&'a FragmentDefinition> = Vec::new();
    let mut file_order: Vec<String> = Vec::new();
    let mut by_file: HashMap<String, Vec<FragmentImportIdent>> = HashMap::new();

    for (frag_name, level) in fragments_in_use {
        let Some(reg) = registry.get(&frag_name) else {
            continue;
        };
        ordered_external_fragments.push(reg.def);

        if reg.file_path == generated_file_path {
            continue;
        }
        let is_spread_directly = level == 0 || cfg.dedupe_fragments;
        let needs_document = if is_graphql_tag_mode {
            operation_fragments.contains(&frag_name)
        } else {
            is_spread_directly
        };

        let mut ids: Vec<FragmentImportIdent> = Vec::new();
        if needs_document {
            ids.push(FragmentImportIdent {
                name: fragment_variable_name(cfg, &frag_name),
                is_document: true,
            });
        }
        if is_spread_directly {
            let suffix = fragment_type_suffix(cfg, &frag_name);
            let type_ids: Vec<String> = if reg.possible_types.len() == 1 {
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
            for id in type_ids {
                ids.push(FragmentImportIdent {
                    name: id,
                    is_document: false,
                });
            }
        }
        if !ids.is_empty() {
            if !by_file.contains_key(&reg.file_path) {
                file_order.push(reg.file_path.clone());
            }
            let entry = by_file.entry(reg.file_path.clone()).or_default();
            entry.extend(ids);
        }
    }

    let raw_groups: Vec<FragmentImportGroup> = file_order
        .into_iter()
        .filter_map(|path| {
            let ids = by_file.remove(&path)?;
            if let Some(override_path) = preset
                .import_all_fragments_from
                .as_deref()
                .filter(|s| !s.is_empty())
            {
                Some(FragmentImportGroup {
                    path: override_path.to_string(),
                    is_override_source: true,
                    identifiers: ids,
                })
            } else {
                Some(FragmentImportGroup {
                    path,
                    is_override_source: false,
                    identifiers: ids,
                })
            }
        })
        .collect();

    // Merge multiple fragment imports that share the same import path (e.g. via
    // `importAllFragmentsFrom`), mirroring `near-operation-file-preset/esm/index.js` lines 92-120:
    // dedup by `(is_document, name)` and order document identifiers before type identifiers.
    let mut merged_order: Vec<String> = Vec::new();
    let mut merged_map: HashMap<String, FragmentImportGroup> = HashMap::new();
    for group in raw_groups {
        if let Some(existing) = merged_map.get_mut(&group.path) {
            let mut combined: Vec<FragmentImportIdent> = Vec::new();
            let mut seen_kind_name: HashSet<(bool, String)> = HashSet::new();
            for ident in existing.identifiers.iter().chain(group.identifiers.iter()) {
                let key = (ident.is_document, ident.name.clone());
                if seen_kind_name.insert(key) {
                    combined.push(ident.clone());
                }
            }
            let mut reordered: Vec<FragmentImportIdent> = Vec::with_capacity(combined.len());
            for ident in &combined {
                if ident.is_document {
                    reordered.push(ident.clone());
                }
            }
            for ident in &combined {
                if !ident.is_document {
                    reordered.push(ident.clone());
                }
            }
            existing.identifiers = reordered;
        } else {
            merged_order.push(group.path.clone());
            merged_map.insert(group.path.clone(), group);
        }
    }

    let merged_groups: Vec<FragmentImportGroup> = merged_order
        .into_iter()
        .filter_map(|p| merged_map.remove(&p))
        .collect();

    (ordered_external_fragments, merged_groups)
}

fn resolve_fragment_group_spec(
    generated_file_path: &str,
    base_output_dir: &str,
    group: &FragmentImportGroup,
) -> String {
    if group.is_override_source {
        return compute_base_types_import(generated_file_path, base_output_dir, &group.path);
    }
    let gen_dir = Path::new(generated_file_path)
        .parent()
        .unwrap_or_else(|| Path::new(""));
    let rel = relative_posix(gen_dir, Path::new(&group.path));
    clear_extension(&rel)
}

fn render_fragment_type_imports(
    generated_file_path: &str,
    base_output_dir: &str,
    groups: &[FragmentImportGroup],
    import_kw: &str,
    import_ext: &str,
) -> Vec<String> {
    let mut statements = Vec::new();
    for group in groups {
        let mut names: Vec<&str> = Vec::new();
        for ident in &group.identifiers {
            if !ident.is_document && !names.contains(&ident.name.as_str()) {
                names.push(&ident.name);
            }
        }
        if names.is_empty() {
            continue;
        }
        let spec = resolve_fragment_group_spec(generated_file_path, base_output_dir, group);
        let ext = if spec.starts_with('.') || spec.starts_with('/') {
            import_ext
        } else {
            ""
        };
        statements.push(format!(
            "{import_kw} {{ {} }} from '{spec}{ext}';",
            names.join(", ")
        ));
    }
    statements
}

/// Mirrors `@graphql-codegen/visitor-plugin-common`'s `unique(array, key)` helper:
/// `Object.values(array.reduce((acc, item) => ({ [key(item)]: item, ...acc }), {}))`.
fn upstream_unique_by_name(items: &[FragmentImportIdent]) -> Vec<FragmentImportIdent> {
    let mut acc: Vec<(String, FragmentImportIdent)> = Vec::new();
    for item in items {
        let mut next: Vec<(String, FragmentImportIdent)> = Vec::with_capacity(acc.len() + 1);
        next.push((item.name.clone(), item.clone()));
        for (ek, ev) in acc {
            if ek == item.name {
                if let Some(first) = next.first_mut() {
                    first.1 = ev;
                }
            } else {
                next.push((ek, ev));
            }
        }
        acc = next;
    }
    acc.into_iter().map(|(_, v)| v).collect()
}

fn render_fragment_document_imports(
    generated_file_path: &str,
    base_output_dir: &str,
    groups: &[FragmentImportGroup],
    import_ext: &str,
) -> Vec<String> {
    let mut statements = Vec::new();
    for group in groups {
        if !group.is_override_source && group.path == generated_file_path {
            continue;
        }
        let deduped = upstream_unique_by_name(&group.identifiers);
        let mut names: Vec<&str> = Vec::new();
        for ident in &deduped {
            if ident.is_document && !names.contains(&ident.name.as_str()) {
                names.push(&ident.name);
            }
        }
        if names.is_empty() {
            continue;
        }
        let spec = resolve_fragment_group_spec(generated_file_path, base_output_dir, group);
        let ext = if spec.starts_with('.') || spec.starts_with('/') {
            import_ext
        } else {
            ""
        };
        statements.push(format!(
            "import {{ {} }} from '{spec}{ext}';",
            names.join(", ")
        ));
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
    clear_extension(&rel)
}

/// Strips the last extension segment from a POSIX path, matching upstream `parse-filepath` +
/// `clearExtension` (`./types.ts` -> `./types`, `../user.generated.mts` -> `../user.generated`).
fn clear_extension(path: &str) -> String {
    let (dir, base) = match path.rsplit_once('/') {
        Some((d, b)) => (Some(d), b),
        None => (None, path),
    };
    let stem = match base.rsplit_once('.') {
        Some((s, _)) if !s.is_empty() => s,
        _ => base,
    };
    match dir {
        Some(d) => format!("{d}/{stem}"),
        None => stem.to_string(),
    }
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

fn clean_path(path: &Path) -> PathBuf {
    let comps = normalize_components(path);
    let mut out = PathBuf::new();
    for c in comps {
        out.push(c);
    }
    out
}

fn join_and_clean(base: &str, rel: &str) -> PathBuf {
    let p = Path::new(rel);
    let combined = if p.is_absolute() || base.is_empty() || base == "." {
        p.to_path_buf()
    } else {
        Path::new(base).join(p)
    };
    clean_path(&combined)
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
            compute_sibling_path("src/users/user.graphql", "../generated", ".gql.mts"),
            "src/generated/user.gql.mts"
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
        assert_eq!(clear_extension("./user.generated.mts"), "./user.generated");
        assert_eq!(clear_extension("../shared/user.d.ts"), "../shared/user.d");
        assert_eq!(clear_extension("./types"), "./types");
    }

    #[test]
    fn omits_base_types_import_for_typename_only_operation() {
        let schema = crate::build_schema(&[Source::new(
            "schema.graphql",
            "type Query { ping: String! }",
        )])
        .expect("schema");
        let docs = [Source::new(
            "users/health.graphql",
            "query OnlyTypename { __typename }",
        )];
        let preset = NearOperationFileConfig {
            base_types_path: "types.ts".to_string(),
            ..NearOperationFileConfig::default()
        };
        let out =
            generate_near_operation_files(&schema, &docs, "", &CodegenConfig::default(), &preset)
                .expect("generate");
        let content = out
            .files
            .get("users/health.generated.ts")
            .expect("health.generated.ts");
        assert!(
            !content.contains("import * as Types"),
            "unexpected Types import in:\n{content}"
        );
    }

    #[test]
    fn supports_import_all_fragments_from_and_file_name_merge() {
        let schema = crate::build_schema(&[Source::new(
            "schema.graphql",
            "type User { id: ID! name: String! email: String } type Query { user(id: ID!): User }",
        )])
        .expect("schema");
        let docs = [
            Source::new("shared/a.graphql", "fragment UserId on User { id }"),
            Source::new("shared/b.graphql", "fragment UserEmail on User { email }"),
            Source::new(
                "users/get.graphql",
                "query GetUser($id: ID!) { user(id: $id) { ...UserId ...UserEmail } }",
            ),
        ];
        let cfg = CodegenConfig {
            inline_fragment_types: InlineFragmentTypes::Combine,
            use_type_imports: true,
            ..CodegenConfig::default()
        };
        let preset = NearOperationFileConfig {
            base_types_path: "types.ts".to_string(),
            import_types_namespace: Some("SchemaTypes".to_string()),
            import_all_fragments_from: Some("~@org/fragments".to_string()),
            ..NearOperationFileConfig::default()
        };
        let out = generate_near_operation_files(&schema, &docs, "", &cfg, &preset).expect("gen");
        let get = out
            .files
            .get("users/get.generated.ts")
            .expect("get.generated.ts");
        assert!(get.contains("import type * as SchemaTypes from '../types';"));
        assert!(get
            .contains("import type { UserIdFragment, UserEmailFragment } from '@org/fragments';"));
    }
}
