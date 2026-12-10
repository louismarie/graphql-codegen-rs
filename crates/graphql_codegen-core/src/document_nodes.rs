//! Clean-room Rust emitter matching `@graphql-codegen/typescript-document-nodes@7.0.0`.
//!
//! Emits `gql`-tagged (or `documentMode`-selected) `DocumentNode` constants per GraphQL
//! operation and fragment using `ClientSideBaseVisitor` semantics, with `namePrefix`,
//! `nameSuffix`, `fragmentPrefix`, `fragmentSuffix`, `gqlImport`, `namingConvention`,
//! `documentMode`, `pureMagicComment`, `noExport`, `useTypeImports`,
//! `inlineReferencedFragmentsInFragmentDocuments`, and `near-operation-file` integration.

use crate::ast::{
    print_fragment, print_operation, Definition, Document, FragmentDefinition, OperationDefinition,
};
use crate::config::{CodegenConfig, DocumentMode};
use crate::naming::{fragment_variable_name, operation_variable_name};
use crate::schema::Schema;
use crate::typed_document_node::{
    clear_extension, collect_direct_spreads, deferred_to_json_value, dependency_names_for,
    escape_gql_backslashes, escape_template_body, extract_fragments_recursive,
    find_deferred_fields, fragment_to_json_str, generate_import_line, gql_tag_ident,
    operation_to_json_str, parse_import_spec, FragmentDepGraph,
};
use crate::{CodegenError, PluginOutput};
use serde_json::{Map as JsonMap, Value as JsonValue};
use std::collections::{HashMap, HashSet};

/// Emits `@graphql-codegen/typescript-document-nodes` output for the provided documents.
pub fn document_nodes_plugin(
    schema: &Schema,
    documents: &[Document],
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    document_nodes_plugin_with_context(schema, documents, &[], None, cfg, output_path)
}

/// Emits `typescript-document-nodes` output for a single file inside `near-operation-file` preset,
/// with access to external fragments from sibling files and the source document's file path.
pub(crate) fn document_nodes_plugin_for_preset(
    schema: &Schema,
    documents: &[Document],
    external_fragments: &[&FragmentDefinition],
    single_source_path: Option<&str>,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    document_nodes_plugin_with_context(
        schema,
        documents,
        external_fragments,
        single_source_path,
        cfg,
        output_path,
    )
}

fn effective_config(cfg: &CodegenConfig) -> CodegenConfig {
    // Matches `TypeScriptDocumentNodesVisitor` constructor:
    // `additionalConfig` always overrides `documentVariablePrefix`/`Suffix` and
    // `fragmentVariablePrefix`/`Suffix` from `namePrefix`/`nameSuffix`/`fragmentPrefix`/`fragmentSuffix`
    // (defaulting each to `""`).
    let mut eff = cfg.clone();
    eff.document_variable_prefix = cfg.name_prefix.clone().unwrap_or_default();
    eff.document_variable_suffix = Some(cfg.name_suffix.clone().unwrap_or_default());
    eff.fragment_variable_prefix = cfg.fragment_prefix.clone().unwrap_or_default();
    eff.fragment_variable_suffix = Some(cfg.fragment_suffix.clone().unwrap_or_default());
    eff
}

fn document_nodes_plugin_with_context(
    schema: &Schema,
    documents: &[Document],
    external_fragments: &[&FragmentDefinition],
    single_source_path: Option<&str>,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    if let Some(path) = output_path {
        if !path.ends_with(".ts") {
            return Err(CodegenError::Config(
                "Plugin \"typescript-document-nodes\" requires extension to be \".ts\"!".into(),
            ));
        }
    }

    let eff = effective_config(cfg);
    let optimized_docs;
    let active_docs: &[Document] = if eff.flatten_generated_types {
        optimized_docs = crate::optimize::optimize_documents(schema, documents, false)?;
        &optimized_docs
    } else {
        documents
    };

    let mut fragments_by_name: HashMap<String, &FragmentDefinition> = HashMap::new();
    let mut local_fragment_names: HashSet<String> = HashSet::new();
    let mut fragment_order: Vec<String> = Vec::new();
    let mut has_any_op = false;

    for doc in active_docs {
        for def in &doc.definitions {
            match def {
                Definition::Fragment(f) => {
                    local_fragment_names.insert(f.name.clone());
                    if let Some(prev) = fragments_by_name.get(&f.name) {
                        if print_fragment(prev) != print_fragment(f) {
                            return Err(CodegenError::Validation(format!(
                                "Duplicated fragment called '{}'!",
                                f.name
                            )));
                        }
                    } else {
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
    let mode = eff.document_nodes_mode();
    let is_external_mode = mode == DocumentMode::External;

    let mut content_parts: Vec<String> = Vec::new();

    // `visitor.fragments` in DepGraph.overallOrder() (empty in `documentMode: "external"`)
    if is_external_mode || fragments_by_name.is_empty() {
        content_parts.push(String::new());
    } else {
        let ordered_frags = graph.overall_order();
        let mut frag_decls: Vec<String> = Vec::with_capacity(ordered_frags.len());
        for name in &ordered_frags {
            if !local_fragment_names.contains(name) {
                continue;
            }
            if let Some(frag) = fragments_by_name.get(name) {
                frag_decls.push(emit_fragment_node(
                    frag,
                    &graph,
                    &fragments_by_name,
                    &fragment_order,
                    &eff,
                    mode,
                ));
            }
        }
        content_parts.push(frag_decls.join("\n"));
    }

    // Operation definitions in document order (matching `oldVisit(allAst, { leave: visitor })`)
    for doc in active_docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                if is_external_mode {
                    content_parts.push(String::new());
                } else {
                    content_parts.push(emit_operation_node(
                        op,
                        &graph,
                        &fragments_by_name,
                        &fragment_order,
                        &eff,
                        mode,
                    ));
                }
            }
        }
    }

    let prepend = build_document_nodes_imports(&eff, mode, has_any_op, single_source_path);

    Ok(PluginOutput {
        prepend,
        content: content_parts.join("\n"),
        append: Vec::new(),
    })
}

fn build_document_nodes_imports(
    cfg: &CodegenConfig,
    mode: DocumentMode,
    has_any_op: bool,
    single_source_path: Option<&str>,
) -> Vec<String> {
    match mode {
        DocumentMode::DocumentNode | DocumentMode::DocumentNodeImportFragments => {
            let spec = cfg
                .document_node_import
                .as_deref()
                .unwrap_or("graphql#DocumentNode");
            let (m, p) = parse_import_spec(spec);
            generate_import_line(m, p, "DocumentNode", true, cfg.use_type_imports)
                .into_iter()
                .collect()
        }
        DocumentMode::GraphQLTag => {
            let spec = cfg.gql_import.as_deref().unwrap_or("graphql-tag");
            let (m, p) = parse_import_spec(spec);
            generate_import_line(m, p, "gql", false, cfg.use_type_imports)
                .into_iter()
                .collect()
        }
        DocumentMode::External => {
            if !has_any_op {
                return Vec::new();
            }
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
                    return vec![format!("import * as Operations from '{doc_path}';")];
                }
            }
            let cleaned = clear_extension(external_from, import_ext);
            vec![format!("import * as Operations from '{cleaned}';")]
        }
        DocumentMode::String | DocumentMode::PlainString => Vec::new(),
    }
}

fn doc_node_signature(mode: DocumentMode) -> &'static str {
    match mode {
        DocumentMode::DocumentNode | DocumentMode::DocumentNodeImportFragments => {
            " as unknown as DocumentNode"
        }
        DocumentMode::GraphQLTag
        | DocumentMode::String
        | DocumentMode::PlainString
        | DocumentMode::External => "",
    }
}

fn emit_fragment_node(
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
        DocumentMode::String => {
            let mut ref_names = Vec::new();
            let mut seen = HashSet::new();
            extract_fragments_recursive(
                &frag.selection_set,
                fragments_by_name,
                &mut ref_names,
                &mut seen,
            );
            let ref_set: HashSet<&str> = ref_names.iter().map(String::as_str).collect();
            let printed = escape_template_body(&print_fragment(frag));
            let included_frags: Vec<String> = fragment_order
                .iter()
                .filter(|name| ref_set.contains(name.as_str()))
                .filter_map(|name| fragments_by_name.get(name))
                .map(|f| escape_template_body(&print_fragment(f)))
                .collect();
            let doc = if included_frags.is_empty() {
                format!("\n    {printed}\n    ")
            } else {
                format!("\n    {printed}\n    {}", included_frags.join("\n"))
            };
            let mut meta = JsonMap::new();
            meta.insert(
                "fragmentName".to_string(),
                JsonValue::String(frag.name.clone()),
            );
            let deferred = find_deferred_fields(&frag.selection_set, fragments_by_name);
            if !deferred.is_empty() {
                meta.insert(
                    "deferredFields".to_string(),
                    deferred_to_json_value(&deferred),
                );
            }
            let meta_str = JsonValue::Object(meta).to_string();
            format!(
                "export const {var_name} ={pure} new TypedDocumentString(`{doc}`, {meta_str}){sig};"
            )
        }
        DocumentMode::PlainString => {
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
        DocumentMode::External => String::new(),
    }
}

fn emit_operation_node(
    op: &OperationDefinition,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
    mode: DocumentMode,
) -> String {
    let raw_name = op.name.as_deref().unwrap_or("");
    let var_name = operation_variable_name(cfg, raw_name);
    if var_name.is_empty() {
        return String::new();
    }
    let export_kw = if cfg.no_export { "" } else { "export" };
    let pure = if cfg.pure_magic_comment {
        " /*#__PURE__*/"
    } else {
        ""
    };
    let sig = doc_node_signature(mode);
    let optimize = cfg.optimize_document_node_enabled();

    let mut fragment_names = Vec::new();
    let mut seen = HashSet::new();
    extract_fragments_recursive(
        &op.selection_set,
        fragments_by_name,
        &mut fragment_names,
        &mut seen,
    );
    let ref_set: HashSet<&str> = fragment_names.iter().map(String::as_str).collect();

    match mode {
        DocumentMode::GraphQLTag => {
            let tag = gql_tag_ident(cfg);
            let printed = escape_gql_backslashes(&print_operation(op));
            let included = fragment_names
                .iter()
                .map(|name| format!("${{{}}}", fragment_variable_name(cfg, name)))
                .collect::<Vec<_>>()
                .join("\n");
            let doc = format!("\n    {printed}\n    {included}");
            format!("{export_kw} const {var_name} ={pure} {tag}`{doc}`{sig};")
        }
        DocumentMode::DocumentNode => {
            let mut defs = vec![operation_to_json_str(op, optimize)];
            for name in fragment_order {
                if ref_set.contains(name.as_str()) {
                    if let Some(dep_frag) = fragments_by_name.get(name) {
                        defs.push(fragment_to_json_str(dep_frag, optimize));
                    }
                }
            }
            let doc_json = format!(
                "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
                defs.join(",")
            );
            format!("{export_kw} const {var_name} ={pure} {doc_json}{sig};")
        }
        DocumentMode::DocumentNodeImportFragments => {
            let dep_names = dependency_names_for(&fragment_names, graph);
            let mut defs = vec![operation_to_json_str(op, optimize)];
            for dep in &dep_names {
                if let Some(dep_frag) = fragments_by_name.get(dep) {
                    defs.push(fragment_to_json_str(dep_frag, optimize));
                }
            }
            let doc_json = format!(
                "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
                defs.join(",")
            );
            format!("{export_kw} const {var_name} ={pure} {doc_json}{sig};")
        }
        DocumentMode::String => {
            let printed_op = escape_template_body(&print_operation(op));
            let included_frags: Vec<String> = fragment_order
                .iter()
                .filter(|name| ref_set.contains(name.as_str()))
                .filter_map(|name| fragments_by_name.get(name))
                .map(|f| escape_template_body(&print_fragment(f)))
                .collect();
            let doc = if included_frags.is_empty() {
                format!("\n    {printed_op}\n    ")
            } else {
                format!("\n    {printed_op}\n    {}", included_frags.join("\n"))
            };
            format!("{export_kw} const {var_name} ={pure} new TypedDocumentString(`{doc}`){sig};")
        }
        DocumentMode::PlainString => {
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
            format!("{export_kw} const {var_name} ={pure} `{doc}`{sig};")
        }
        DocumentMode::External => String::new(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::parser::parse_document;
    use crate::{assemble, build_schema, Source};

    #[test]
    fn emits_default_gql_tagged_nodes_with_transitive_fragments() {
        let schema = build_schema(&[Source::new(
            "schema.graphql",
            "type User { id: ID!, name: String! }\ntype Query { user(id: ID!): User }",
        )])
        .expect("schema");
        let doc = parse_document(
            r#"
            fragment UserFields on User { id name }
            query GetUser($id: ID!) { user(id: $id) { ...UserFields } }
            "#,
        )
        .expect("doc");
        let out =
            document_nodes_plugin(&schema, &[doc], &CodegenConfig::default(), Some("docs.ts"))
                .expect("emit");
        let rendered = assemble(&[out]);
        assert_eq!(
            rendered,
            "import gql from 'graphql-tag';\nexport const UserFields = gql`\n    fragment UserFields on User {\n  id\n  name\n}\n    `;\nexport const GetUser = gql`\n    query GetUser($id: ID!) {\n  user(id: $id) {\n    ...UserFields\n  }\n}\n    ${UserFields}`;"
        );
    }

    #[test]
    fn supports_name_prefix_suffix_fragment_prefix_suffix_and_gql_import() {
        let schema = build_schema(&[Source::new(
            "schema.graphql",
            "type User { id: ID! }\ntype Query { user: User }",
        )])
        .expect("schema");
        let doc = parse_document(
            "fragment UserCore on User { id }\nquery get_user { user { ...UserCore } }",
        )
        .expect("doc");
        let cfg = CodegenConfig {
            name_prefix: Some("gql_".to_string()),
            name_suffix: Some("_Doc".to_string()),
            fragment_prefix: Some("frag_".to_string()),
            fragment_suffix: Some("_F".to_string()),
            gql_import: Some("@apollo/client#gql".to_string()),
            naming_convention: Some(crate::NamingConvention::Single("keep".to_string())),
            pure_magic_comment: true,
            ..CodegenConfig::default()
        };
        let out = document_nodes_plugin(&schema, &[doc], &cfg, Some("docs.ts")).expect("emit");
        let rendered = assemble(&[out]);
        assert!(rendered.starts_with("import { gql } from '@apollo/client';\n"));
        assert!(rendered.contains("export const frag_UserCore_F = /*#__PURE__*/ gql`"));
        assert!(rendered.contains("export const gql_get_user_Doc = /*#__PURE__*/ gql`"));
        assert!(rendered.contains("${frag_UserCore_F}"));
    }

    #[test]
    fn rejects_non_ts_output_extension() {
        let schema = build_schema(&[Source::new("schema.graphql", "type Query { ok: Boolean }")])
            .expect("schema");
        let err = document_nodes_plugin(&schema, &[], &CodegenConfig::default(), Some("docs.tsx"))
            .expect_err("must reject .tsx");
        assert!(err
            .to_string()
            .contains("Plugin \"typescript-document-nodes\" requires extension to be \".ts\"!"));
    }
}
