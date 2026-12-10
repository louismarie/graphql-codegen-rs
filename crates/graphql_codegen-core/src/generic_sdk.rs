//! Clean-room Rust emitter matching `@graphql-codegen/typescript-generic-sdk@6.0.1`.
//!
//! Emits strictly typed GraphQL SDK wrappers (`Requester<C[, E]>`, `getSdk(requester)`,
//! `export type Sdk = ReturnType<typeof getSdk>`) with full support for `rawRequest`,
//! `documentMode` (`graphQLTag`, `documentNode`, `documentNodeImportFragments`, `plainString`,
//! `string` -> `plainString`, `external`), `usingObservableFrom`, `@live` queries, subscriptions,
//! custom `gqlImport` / `documentNodeImport`, and `importOperationTypesFrom`.

use crate::ast::{
    print_fragment, print_operation, Definition, Document, FragmentDefinition, OperationDefinition,
    OperationKind,
};
use crate::config::{CodegenConfig, DocumentMode};
use crate::naming::{
    convert_name_with_opts, fragment_variable_name, operation_type_suffix, operation_variable_name,
};
use crate::schema::Schema;
use crate::typed_document_node::{
    clear_extension, collect_direct_spreads, dependency_names_for, extract_fragments_recursive,
    fragment_to_json_str, operation_to_json_str, FragmentDepGraph,
};
use crate::{CodegenError, PluginOutput};
use std::collections::{HashMap, HashSet};
use std::path::Path;

fn is_stream_operation(op: &OperationDefinition) -> bool {
    op.kind == OperationKind::Subscription
        || (op.kind == OperationKind::Query && op.directives.iter().any(|d| d.name == "live"))
}

fn has_optional_variables(op: &OperationDefinition) -> bool {
    op.variable_definitions.is_empty()
        || op
            .variable_definitions
            .iter()
            .all(|v| !v.ty.is_non_null() || v.default_value.is_some())
}

fn parse_import_spec(spec: &str) -> (Option<&str>, Option<&str>) {
    if spec == "gql" {
        return (None, Some("gql"));
    }
    if spec.contains(".gql") {
        return (None, Some(spec));
    }
    match spec.split_once('#') {
        Some((module_name, prop_name)) => (
            if module_name.is_empty() {
                None
            } else {
                Some(module_name)
            },
            if prop_name.is_empty() {
                None
            } else {
                Some(prop_name)
            },
        ),
        None => (if spec.is_empty() { None } else { Some(spec) }, None),
    }
}

fn generate_import_line(
    module_name: Option<&str>,
    prop_name: Option<&str>,
    var_name: &str,
    is_type_import: bool,
    use_type_imports: bool,
) -> Option<String> {
    let module_name = module_name?;
    let import_kw = if is_type_import && use_type_imports {
        "import type"
    } else {
        "import"
    };
    match prop_name {
        Some(prop) => {
            if prop == var_name {
                Some(format!("{import_kw} {{ {prop} }} from '{module_name}';"))
            } else {
                Some(format!(
                    "{import_kw} {{ {prop} as {var_name} }} from '{module_name}';"
                ))
            }
        }
        None => Some(format!("{import_kw} {var_name} from '{module_name}';")),
    }
}

fn push_unique(list: &mut Vec<String>, item: String) {
    if !item.is_empty() && !list.contains(&item) {
        list.push(item);
    }
}

fn escape_gql_backslashes(s: &str) -> String {
    s.replace('\\', "\\\\")
}

fn validate_generic_sdk_output(output_path: Option<&str>) -> Result<(), CodegenError> {
    let Some(path) = output_path else {
        return Ok(());
    };
    if path == "-" {
        return Ok(());
    }
    let ext = Path::new(path)
        .extension()
        .and_then(|e| e.to_str())
        .map(|e| format!(".{e}"))
        .unwrap_or_default();
    if ext != ".ts" {
        return Err(CodegenError::Config(
            "Plugin \"typescript-generic-sdk\" requires extension to be \".ts\"!".into(),
        ));
    }
    Ok(())
}

fn build_imports(
    cfg: &CodegenConfig,
    mode: DocumentMode,
    has_any_op: bool,
    single_source_path: Option<&str>,
) -> Vec<String> {
    let mut imports: Vec<String> = Vec::new();

    if let Some(obs) = cfg
        .using_observable_from
        .as_deref()
        .filter(|s| !s.is_empty())
    {
        push_unique(&mut imports, obs.to_string());
    }

    let import_kw = if cfg.use_type_imports {
        "import type"
    } else {
        "import"
    };
    if mode != DocumentMode::PlainString {
        let extra = if cfg.raw_request {
            ", ExecutionResult"
        } else {
            ""
        };
        push_unique(
            &mut imports,
            format!("{import_kw} {{ DocumentNode{extra} }} from 'graphql';"),
        );
    } else if cfg.raw_request {
        push_unique(
            &mut imports,
            format!("{import_kw} {{ ExecutionResult }} from 'graphql';"),
        );
    }

    match mode {
        DocumentMode::DocumentNode | DocumentMode::DocumentNodeImportFragments => {
            let spec = cfg
                .document_node_import
                .as_deref()
                .unwrap_or("graphql#DocumentNode");
            let (m, p) = parse_import_spec(spec);
            if let Some(line) =
                generate_import_line(m, p, "DocumentNode", true, cfg.use_type_imports)
            {
                push_unique(&mut imports, line);
            }
        }
        DocumentMode::GraphQLTag => {
            let spec = cfg.gql_import.as_deref().unwrap_or("graphql-tag");
            let (m, p) = parse_import_spec(spec);
            if let Some(line) = generate_import_line(m, p, "gql", false, cfg.use_type_imports) {
                push_unique(&mut imports, line);
            }
        }
        DocumentMode::External => {
            if has_any_op {
                let import_ext = cfg.import_extension.as_deref().unwrap_or("");
                let external_from = cfg
                    .import_document_node_externally_from
                    .as_deref()
                    .unwrap_or("");
                if external_from == "near-operation-file" {
                    if let Some(src_path) = single_source_path {
                        let normalized = src_path.replace('\\', "/");
                        let base = normalized.rsplit('/').next().unwrap_or(&normalized);
                        let mut doc_path = format!("./{}", clear_extension(base, import_ext));
                        doc_path.push_str(import_ext);
                        push_unique(
                            &mut imports,
                            format!("import * as Operations from '{doc_path}';"),
                        );
                    } else {
                        let cleaned = clear_extension(external_from, import_ext);
                        push_unique(
                            &mut imports,
                            format!("import * as Operations from '{cleaned}';"),
                        );
                    }
                } else {
                    let cleaned = clear_extension(external_from, import_ext);
                    push_unique(
                        &mut imports,
                        format!("import * as Operations from '{cleaned}';"),
                    );
                }
            }
        }
        DocumentMode::PlainString | DocumentMode::String => {}
    }

    imports
}

fn doc_node_signature(mode: DocumentMode) -> &'static str {
    match mode {
        DocumentMode::DocumentNode | DocumentMode::DocumentNodeImportFragments => {
            " as unknown as DocumentNode"
        }
        DocumentMode::GraphQLTag
        | DocumentMode::PlainString
        | DocumentMode::String
        | DocumentMode::External => "",
    }
}

fn gql_tag_ident(cfg: &CodegenConfig) -> &str {
    let spec = cfg.gql_import.as_deref().unwrap_or("graphql-tag");
    let (_, prop) = parse_import_spec(spec);
    prop.unwrap_or("gql")
}

fn emit_fragment_doc(
    frag: &FragmentDefinition,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
    mode: DocumentMode,
) -> String {
    let var_name = fragment_variable_name(cfg, &frag.name);
    let pure = if cfg.pure_magic_comment {
        " /*#__PURE__*/"
    } else {
        ""
    };
    let sig = doc_node_signature(mode);
    let optimize = cfg.optimize_document_node_enabled();

    match mode {
        DocumentMode::DocumentNode => {
            let mut ref_names = Vec::new();
            let mut seen = HashSet::new();
            extract_fragments_recursive(
                &frag.selection_set,
                fragments_by_name,
                &mut ref_names,
                &mut seen,
            );
            let ref_set: HashSet<&str> = ref_names.iter().map(String::as_str).collect();
            let mut defs = vec![fragment_to_json_str(frag, optimize)];
            for name in fragment_order {
                if name != &frag.name && ref_set.contains(name.as_str()) {
                    if let Some(dep_frag) = fragments_by_name.get(name) {
                        defs.push(fragment_to_json_str(dep_frag, optimize));
                    }
                }
            }
            let doc_json = format!(
                "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
                defs.join(",")
            );
            format!("export const {var_name} ={pure} {doc_json}{sig};")
        }
        DocumentMode::DocumentNodeImportFragments => {
            let mut direct = Vec::new();
            collect_direct_spreads(&frag.selection_set, &mut direct);
            let dep_names = dependency_names_for(&direct, graph);
            let mut defs = vec![fragment_to_json_str(frag, optimize)];
            for dep in dep_names {
                if dep != frag.name {
                    if let Some(dep_frag) = fragments_by_name.get(&dep) {
                        defs.push(fragment_to_json_str(dep_frag, optimize));
                    }
                }
            }
            let doc_json = format!(
                "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
                defs.join(",")
            );
            format!("export const {var_name} ={pure} {doc_json}{sig};")
        }
        DocumentMode::PlainString | DocumentMode::String => {
            let mut ref_names = Vec::new();
            let mut seen = HashSet::new();
            extract_fragments_recursive(
                &frag.selection_set,
                fragments_by_name,
                &mut ref_names,
                &mut seen,
            );
            let ref_set: HashSet<&str> = ref_names.iter().map(String::as_str).collect();
            let printed = escape_gql_backslashes(&print_fragment(frag));
            let included_frags: Vec<String> = fragment_order
                .iter()
                .filter(|name| ref_set.contains(name.as_str()))
                .filter_map(|name| fragments_by_name.get(name))
                .map(|f| print_fragment(f))
                .collect();
            let doc = if included_frags.is_empty() {
                format!("\n    {printed}\n    ")
            } else {
                format!("\n    {printed}\n    {}", included_frags.join("\n"))
            };
            format!("export const {var_name} ={pure} `{doc}`{sig};")
        }
        DocumentMode::GraphQLTag => {
            let tag = gql_tag_ident(cfg);
            let printed = escape_gql_backslashes(&print_fragment(frag));
            let included = if cfg.inline_referenced_fragments_in_fragment_documents {
                let mut direct = Vec::new();
                collect_direct_spreads(&frag.selection_set, &mut direct);
                direct
                    .iter()
                    .map(|name| format!("${{{}}}", fragment_variable_name(cfg, name)))
                    .collect::<Vec<_>>()
                    .join("\n")
            } else {
                String::new()
            };
            let doc = format!("\n    {printed}\n    {included}");
            format!("export const {var_name} ={pure} {tag}`{doc}`{sig};")
        }
        DocumentMode::External => String::new(),
    }
}

fn emit_operation_doc(
    op: &OperationDefinition,
    doc_var_name: &str,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
    mode: DocumentMode,
) -> String {
    if mode == DocumentMode::External || doc_var_name.is_empty() {
        return String::new();
    }
    let export_prefix = if cfg.no_export { "" } else { "export" };
    let pure = if cfg.pure_magic_comment {
        " /*#__PURE__*/"
    } else {
        ""
    };
    let sig = doc_node_signature(mode);
    let optimize = cfg.optimize_document_node_enabled();

    match mode {
        DocumentMode::DocumentNode => {
            let mut ref_names = Vec::new();
            let mut seen = HashSet::new();
            extract_fragments_recursive(
                &op.selection_set,
                fragments_by_name,
                &mut ref_names,
                &mut seen,
            );
            let ref_set: HashSet<&str> = ref_names.iter().map(String::as_str).collect();
            let mut defs = vec![operation_to_json_str(op, optimize)];
            for name in fragment_order {
                if ref_set.contains(name.as_str()) {
                    if let Some(frag) = fragments_by_name.get(name) {
                        defs.push(fragment_to_json_str(frag, optimize));
                    }
                }
            }
            let doc_json = format!(
                "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
                defs.join(",")
            );
            format!("{export_prefix} const {doc_var_name} ={pure} {doc_json}{sig};")
        }
        DocumentMode::DocumentNodeImportFragments => {
            let mut direct = Vec::new();
            collect_direct_spreads(&op.selection_set, &mut direct);
            let dep_names = dependency_names_for(&direct, graph);
            let mut defs = vec![operation_to_json_str(op, optimize)];
            for dep in dep_names {
                if let Some(frag) = fragments_by_name.get(&dep) {
                    defs.push(fragment_to_json_str(frag, optimize));
                }
            }
            let doc_json = format!(
                "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
                defs.join(",")
            );
            format!("{export_prefix} const {doc_var_name} ={pure} {doc_json}{sig};")
        }
        DocumentMode::PlainString | DocumentMode::String => {
            let mut ref_names = Vec::new();
            let mut seen = HashSet::new();
            extract_fragments_recursive(
                &op.selection_set,
                fragments_by_name,
                &mut ref_names,
                &mut seen,
            );
            let ref_set: HashSet<&str> = ref_names.iter().map(String::as_str).collect();
            let printed = escape_gql_backslashes(&print_operation(op));
            let included_frags: Vec<String> = fragment_order
                .iter()
                .filter(|name| ref_set.contains(name.as_str()))
                .filter_map(|name| fragments_by_name.get(name))
                .map(|f| print_fragment(f))
                .collect();
            let doc = if included_frags.is_empty() {
                format!("\n    {printed}\n    ")
            } else {
                format!("\n    {printed}\n    {}", included_frags.join("\n"))
            };
            format!("{export_prefix} const {doc_var_name} ={pure} `{doc}`{sig};")
        }
        DocumentMode::GraphQLTag => {
            let tag = gql_tag_ident(cfg);
            let mut ref_names = Vec::new();
            let mut seen = HashSet::new();
            extract_fragments_recursive(
                &op.selection_set,
                fragments_by_name,
                &mut ref_names,
                &mut seen,
            );
            let printed = escape_gql_backslashes(&print_operation(op));
            let included = ref_names
                .iter()
                .map(|name| format!("${{{}}}", fragment_variable_name(cfg, name)))
                .collect::<Vec<_>>()
                .join("\n");
            let doc = format!("\n    {printed}\n    {included}");
            format!("{export_prefix} const {doc_var_name} ={pure} {tag}`{doc}`{sig};")
        }
        DocumentMode::External => String::new(),
    }
}

struct SdkAction {
    operation_name: String,
    document_var: String,
    result_type: String,
    variables_type: String,
    optional_variables: bool,
    is_stream: bool,
}

fn emit_sdk_content(actions: &[SdkAction], cfg: &CodegenConfig, mode: DocumentMode) -> String {
    let using_observable = cfg
        .using_observable_from
        .as_deref()
        .is_some_and(|s| !s.is_empty());
    let stream_wrapper = if using_observable {
        "Observable"
    } else {
        "AsyncIterable"
    };
    let document_node_type = if mode == DocumentMode::PlainString {
        "string"
    } else {
        "DocumentNode"
    };

    let mut action_blocks: Vec<String> = Vec::with_capacity(actions.len());
    for action in actions {
        let opt_q = if action.optional_variables { "?" } else { "" };
        let return_wrapper = if action.is_stream {
            stream_wrapper
        } else {
            "Promise"
        };
        let result_data = if cfg.raw_request {
            format!("ExecutionResult<{}, E>", action.result_type)
        } else {
            action.result_type.clone()
        };
        let block = format!(
            "    {}(variables{}: {}, options?: C): {}<{}> {{\n      return requester<{}, {}>({}, variables, options) as {}<{}>;\n    }}",
            action.operation_name,
            opt_q,
            action.variables_type,
            return_wrapper,
            result_data,
            action.result_type,
            action.variables_type,
            action.document_var,
            return_wrapper,
            result_data,
        );
        action_blocks.push(block);
    }

    let joined_actions = action_blocks.join(",\n");
    if cfg.raw_request {
        format!(
            "export type Requester<C = {{}}, E = unknown> = <R, V>(doc: {document_node_type}, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | {stream_wrapper}<ExecutionResult<R, E>>\nexport function getSdk<C, E>(requester: Requester<C, E>) {{\n  return {{\n{joined_actions}\n  }};\n}}\nexport type Sdk = ReturnType<typeof getSdk>;"
        )
    } else {
        format!(
            "export type Requester<C = {{}}> = <R, V>(doc: {document_node_type}, vars?: V, options?: C) => Promise<R> | {stream_wrapper}<R>\nexport function getSdk<C>(requester: Requester<C>) {{\n  return {{\n{joined_actions}\n  }};\n}}\nexport type Sdk = ReturnType<typeof getSdk>;"
        )
    }
}

/// Emits the `@graphql-codegen/typescript-generic-sdk` plugin output.
pub fn generic_sdk_plugin(
    schema: &Schema,
    documents: &[Document],
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    generic_sdk_plugin_with_context(schema, documents, &[], None, cfg, output_path)
}

/// Emits `typescript-generic-sdk` output inside `near-operation-file` preset.
pub(crate) fn generic_sdk_plugin_for_preset(
    schema: &Schema,
    documents: &[Document],
    external_fragments: &[&FragmentDefinition],
    single_source_path: Option<&str>,
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    generic_sdk_plugin_with_context(
        schema,
        documents,
        external_fragments,
        single_source_path,
        cfg,
        None,
    )
}

fn generic_sdk_plugin_with_context(
    schema: &Schema,
    documents: &[Document],
    external_fragments: &[&FragmentDefinition],
    single_source_path: Option<&str>,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    validate_generic_sdk_output(output_path)?;

    let optimized_docs;
    let active_docs: &[Document] = if cfg.flatten_generated_types {
        optimized_docs = crate::optimize::optimize_documents(schema, documents, false)?;
        &optimized_docs
    } else {
        documents
    };

    let mode = cfg.generic_sdk_document_mode();

    let mut fragments_by_name: HashMap<String, &FragmentDefinition> = HashMap::new();
    let mut local_fragment_names: HashSet<String> = HashSet::new();
    let mut fragment_order: Vec<String> = Vec::new();
    let mut has_any_op = false;

    for doc in active_docs {
        for def in &doc.definitions {
            match def {
                Definition::Fragment(f) => {
                    local_fragment_names.insert(f.name.clone());
                    if !fragments_by_name.contains_key(&f.name) {
                        fragments_by_name.insert(f.name.clone(), f);
                        fragment_order.push(f.name.clone());
                    }
                }
                Definition::Operation(_) => {
                    has_any_op = true;
                }
                _ => {}
            }
        }
    }
    for f in external_fragments {
        if !fragments_by_name.contains_key(&f.name) {
            fragments_by_name.insert(f.name.clone(), f);
            fragment_order.push(f.name.clone());
        }
    }

    let graph = FragmentDepGraph::build(&fragment_order, &fragments_by_name);

    let mut content_parts: Vec<String> = Vec::new();
    if mode == DocumentMode::External || local_fragment_names.is_empty() {
        content_parts.push(String::new());
    } else {
        let ordered_frags = graph.overall_order();
        let mut frag_decls: Vec<String> = Vec::with_capacity(ordered_frags.len());
        for name in &ordered_frags {
            if !local_fragment_names.contains(name) {
                continue;
            }
            if let Some(frag) = fragments_by_name.get(name) {
                frag_decls.push(emit_fragment_doc(
                    frag,
                    &graph,
                    &fragments_by_name,
                    &fragment_order,
                    cfg,
                    mode,
                ));
            }
        }
        content_parts.push(frag_decls.join("\n"));
    }

    let external_prefix = match cfg
        .import_operation_types_from
        .as_deref()
        .filter(|s| !s.is_empty())
    {
        Some(ns) => format!("{ns}."),
        None => String::new(),
    };

    let mut actions: Vec<SdkAction> = Vec::new();
    for doc in active_docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                let Some(op_name) = op.name.as_deref() else {
                    return Err(CodegenError::Config(format!(
                        "Plugin 'generic-sdk' cannot generate SDK for unnamed operation.\n\n{}",
                        print_operation(op)
                    )));
                };
                let doc_var_name = operation_variable_name(cfg, op_name);
                let op_suffix = operation_type_suffix(cfg, op_name, op.kind.pascal());
                let result_suffix = format!("{op_suffix}{}", cfg.operation_result_suffix);
                let vars_suffix = format!("{op_suffix}Variables");
                let result_type = format!(
                    "{external_prefix}{}",
                    convert_name_with_opts(cfg, op_name, "", &result_suffix, true, true)
                );
                let variables_type = format!(
                    "{external_prefix}{}",
                    convert_name_with_opts(cfg, op_name, "", &vars_suffix, true, true)
                );
                let document_var = if mode == DocumentMode::External {
                    format!("Operations.{doc_var_name}")
                } else {
                    doc_var_name.clone()
                };

                content_parts.push(emit_operation_doc(
                    op,
                    &doc_var_name,
                    &graph,
                    &fragments_by_name,
                    &fragment_order,
                    cfg,
                    mode,
                ));

                actions.push(SdkAction {
                    operation_name: op_name.to_string(),
                    document_var,
                    result_type,
                    variables_type,
                    optional_variables: has_optional_variables(op),
                    is_stream: is_stream_operation(op),
                });
            }
        }
    }

    content_parts.push(emit_sdk_content(&actions, cfg, mode));

    let prepend = build_imports(cfg, mode, has_any_op, single_source_path);
    Ok(PluginOutput {
        prepend,
        content: content_parts.join("\n"),
        append: Vec::new(),
    })
}
