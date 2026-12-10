//! Clean-room Rust emitter matching `@graphql-codegen/typed-document-node@8.0.0`.
//!
//! Emits typed `TypedDocumentNode<TResult, TVariables>` runtime GraphQL AST JSON objects
//! (matching `graphql-js` `DocumentNode` + `@graphql-tools/optimize` byte-for-byte) or
//! `TypedDocumentString<TResult, TVariables>` wrappers in `documentMode: "string"`.

use crate::ast::{
    print_fragment, print_operation, Argument, Definition, Directive, Document, Field,
    FragmentDefinition, FragmentSpread, InlineFragment, OperationDefinition, Selection,
    SelectionSet, Type, Value, VariableDefinition,
};
use crate::config::{CodegenConfig, DocumentMode};
use crate::naming::{
    convert_name_with_opts, fragment_type_suffix, fragment_variable_name, operation_type_suffix,
    operation_variable_name,
};
use crate::schema::Schema;
use crate::{CodegenError, PluginOutput};
use serde_json::{json, Map as JsonMap, Value as JsonValue};
use std::collections::{HashMap, HashSet};

pub(crate) const TYPED_DOCUMENT_STRING_CLASS: &str =
    "export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}";

/// Emits the `@graphql-codegen/typed-document-node` plugin output.
pub fn typed_document_node_plugin(
    schema: &Schema,
    documents: &[Document],
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    typed_document_node_plugin_with_context(schema, documents, &[], None, cfg)
}

/// Emits `typed-document-node` output for a single file inside `near-operation-file` preset,
/// with access to external fragments from sibling files and the source document's file path.
pub(crate) fn typed_document_node_plugin_for_preset(
    schema: &Schema,
    documents: &[Document],
    external_fragments: &[&FragmentDefinition],
    single_source_path: Option<&str>,
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    typed_document_node_plugin_with_context(
        schema,
        documents,
        external_fragments,
        single_source_path,
        cfg,
    )
}

fn typed_document_node_plugin_with_context(
    schema: &Schema,
    documents: &[Document],
    external_fragments: &[&FragmentDefinition],
    single_source_path: Option<&str>,
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    let optimized_docs;
    let active_docs: &[Document] = if cfg.flatten_generated_types {
        optimized_docs = crate::optimize::optimize_documents(schema, documents, false)?;
        &optimized_docs
    } else {
        documents
    };
    let mut fragments_by_name: HashMap<String, &FragmentDefinition> = HashMap::new();
    let mut local_fragment_names: HashSet<String> = HashSet::new();
    let mut fragment_order: Vec<String> = Vec::new();
    let mut has_any_def = false;
    let mut has_any_op = false;

    for doc in active_docs {
        for def in &doc.definitions {
            has_any_def = true;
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
    let mode = cfg.typed_document_node_mode();
    let is_string_mode = mode == DocumentMode::String;
    let is_external_mode = mode == DocumentMode::External;

    let mut content_parts: Vec<String> = Vec::new();
    if is_string_mode {
        content_parts.push(TYPED_DOCUMENT_STRING_CLASS.to_string());
    }

    // Fragment declarations in DepGraph.overallOrder() (empty in `documentMode: "external"`)
    if is_external_mode {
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
                ));
            }
        }
        content_parts.push(frag_decls.join("\n"));
    }

    // Operation declarations in document definition order
    for doc in active_docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                if is_external_mode {
                    content_parts.push(String::new());
                } else {
                    content_parts.push(emit_operation_doc(
                        op,
                        &graph,
                        &fragments_by_name,
                        &fragment_order,
                        cfg,
                        false,
                    ));
                }
            }
        }
    }

    let prepend = if !has_any_def && !is_string_mode {
        Vec::new()
    } else {
        build_imports(cfg, has_any_op, single_source_path)
    };

    Ok(PluginOutput {
        prepend,
        content: content_parts.join("\n"),
        append: Vec::new(),
    })
}

pub(crate) fn clear_extension<'a>(path: &'a str, import_ext: &str) -> &'a str {
    let last_sep = path.rfind(['/', '\\']).map(|i| i + 1).unwrap_or(0);
    let file = &path[last_sep..];
    let Some(rel_dot) = file.rfind('.') else {
        return path;
    };
    if rel_dot == 0 {
        return path;
    }
    let ext = &file[rel_dot..];
    if !import_ext.is_empty() && ext == import_ext {
        return path;
    }
    if matches!(ext, ".ts" | ".tsx" | ".js" | ".jsx") {
        return &path[..last_sep + rel_dot];
    }
    path
}

pub(crate) fn parse_import_spec(spec: &str) -> (Option<&str>, Option<&str>) {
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

pub(crate) fn generate_import_line(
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

pub(crate) fn gql_tag_ident(cfg: &CodegenConfig) -> &str {
    let spec = cfg.gql_import.as_deref().unwrap_or("graphql-tag");
    let (_, prop) = parse_import_spec(spec);
    prop.unwrap_or("gql")
}

pub(crate) fn escape_gql_backslashes(s: &str) -> String {
    s.replace('\\', "\\\\")
}

fn build_imports(
    cfg: &CodegenConfig,
    has_any_op: bool,
    single_source_path: Option<&str>,
) -> Vec<String> {
    let mode = cfg.typed_document_node_mode();
    if mode == DocumentMode::External {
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
        return vec![format!("import * as Operations from '{cleaned}';")];
    }
    if mode == DocumentMode::PlainString {
        return Vec::new();
    }
    let import_kw = if cfg.use_type_imports {
        "import type"
    } else {
        "import"
    };
    if mode == DocumentMode::String {
        return vec![format!(
            "{import_kw} {{ DocumentTypeDecoration }} from '@graphql-typed-document-node/core';"
        )];
    }
    let mut imports: Vec<String> = Vec::new();
    let spec = cfg
        .document_node_import
        .as_deref()
        .unwrap_or("@graphql-typed-document-node/core#TypedDocumentNode");
    let (m, p) = parse_import_spec(spec);
    if let Some(line) = generate_import_line(m, p, "DocumentNode", true, cfg.use_type_imports) {
        imports.push(line);
    }
    if mode == DocumentMode::GraphQLTag {
        let gql_spec = cfg.gql_import.as_deref().unwrap_or("graphql-tag");
        let (gm, gp) = parse_import_spec(gql_spec);
        if let Some(line) = generate_import_line(gm, gp, "gql", false, cfg.use_type_imports) {
            if !imports.contains(&line) {
                imports.push(line);
            }
        }
    }
    imports
}

fn type_signature(cfg: &CodegenConfig, result_type: &str, vars_type: &str) -> String {
    let use_prefix = cfg.import_operation_types_from.is_some();
    let res_prefix = if use_prefix && result_type != "unknown" {
        "Types."
    } else {
        ""
    };
    let var_prefix = if use_prefix && vars_type != "unknown" {
        "Types."
    } else {
        ""
    };
    match cfg.typed_document_node_mode() {
        DocumentMode::String => {
            format!(" as unknown as TypedDocumentString<{res_prefix}{result_type}, {var_prefix}{vars_type}>")
        }
        DocumentMode::DocumentNode
        | DocumentMode::DocumentNodeImportFragments
        | DocumentMode::GraphQLTag => {
            format!(
                " as unknown as DocumentNode<{res_prefix}{result_type}, {var_prefix}{vars_type}>"
            )
        }
        DocumentMode::PlainString | DocumentMode::External => String::new(),
    }
}

pub(crate) fn escape_template_body(s: &str) -> String {
    s.replace('\\', "\\\\")
        .replace('`', "\\`")
        .replace("${", "\\${")
}

/// Exact port of npm `dependency-graph`'s `DepGraph` (`overallOrder` + `dependenciesOf`) so
/// fragment declaration and embedded definition ordering matches upstream byte-for-byte.
pub(crate) struct FragmentDepGraph {
    nodes: Vec<String>,
    outgoing: HashMap<String, Vec<String>>,
    incoming: HashMap<String, Vec<String>>,
}

impl FragmentDepGraph {
    pub(crate) fn build(
        order: &[String],
        fragments: &HashMap<String, &FragmentDefinition>,
    ) -> Self {
        let mut nodes = Vec::with_capacity(order.len());
        let mut outgoing: HashMap<String, Vec<String>> = HashMap::new();
        let mut incoming: HashMap<String, Vec<String>> = HashMap::new();
        for name in order {
            if !outgoing.contains_key(name) {
                nodes.push(name.clone());
                outgoing.insert(name.clone(), Vec::new());
                incoming.insert(name.clone(), Vec::new());
            }
        }
        for name in &nodes {
            if let Some(frag) = fragments.get(name) {
                let mut direct = Vec::new();
                collect_direct_spreads(&frag.selection_set, &mut direct);
                for dep in direct {
                    if outgoing.contains_key(&dep) {
                        if let Some(out_list) = outgoing.get_mut(name) {
                            if !out_list.contains(&dep) {
                                out_list.push(dep.clone());
                            }
                        }
                        if let Some(in_list) = incoming.get_mut(&dep) {
                            if !in_list.contains(name) {
                                in_list.push(name.clone());
                            }
                        }
                    }
                }
            }
        }
        FragmentDepGraph {
            nodes,
            outgoing,
            incoming,
        }
    }

    fn dfs_from(&self, start: &str, visited: &mut HashSet<String>, result: &mut Vec<String>) {
        if visited.contains(start) {
            return;
        }
        let mut in_path: HashSet<String> = HashSet::new();
        let mut stack: Vec<(String, bool)> = vec![(start.to_string(), false)];
        while let Some((node, processed)) = stack.last_mut() {
            if !*processed {
                let name = node.clone();
                if visited.contains(&name) || in_path.contains(&name) {
                    stack.pop();
                    continue;
                }
                in_path.insert(name.clone());
                *processed = true;
                if let Some(edges) = self.outgoing.get(&name) {
                    for dep in edges.iter().rev() {
                        stack.push((dep.clone(), false));
                    }
                }
            } else {
                let name = node.clone();
                stack.pop();
                in_path.remove(&name);
                visited.insert(name.clone());
                result.push(name);
            }
        }
    }

    /// Equivalent to `DepGraph.overallOrder()`.
    pub(crate) fn overall_order(&self) -> Vec<String> {
        let mut visited = HashSet::new();
        let mut result = Vec::with_capacity(self.nodes.len());
        for node in &self.nodes {
            if self.incoming.get(node).is_none_or(Vec::is_empty) {
                self.dfs_from(node, &mut visited, &mut result);
            }
        }
        for node in &self.nodes {
            if !visited.contains(node) {
                self.dfs_from(node, &mut visited, &mut result);
            }
        }
        result
    }

    /// Equivalent to `DepGraph.dependenciesOf(node)`.
    pub(crate) fn dependencies_of(&self, node: &str) -> Vec<String> {
        if !self.outgoing.contains_key(node) {
            return Vec::new();
        }
        let mut visited = HashSet::new();
        let mut result = Vec::new();
        self.dfs_from(node, &mut visited, &mut result);
        result.retain(|n| n != node);
        result
    }
}

pub(crate) fn collect_direct_spreads(set: &SelectionSet, out: &mut Vec<String>) {
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    collect_direct_spreads(sub, out);
                }
            }
            Selection::InlineFragment(i) => collect_direct_spreads(&i.selection_set, out),
            Selection::FragmentSpread(s) => {
                if !out.contains(&s.name) {
                    out.push(s.name.clone());
                }
            }
        }
    }
}

pub(crate) fn extract_fragments_recursive(
    set: &SelectionSet,
    fragments: &HashMap<String, &FragmentDefinition>,
    out: &mut Vec<String>,
    seen: &mut HashSet<String>,
) {
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    extract_fragments_recursive(sub, fragments, out, seen);
                }
            }
            Selection::InlineFragment(i) => {
                extract_fragments_recursive(&i.selection_set, fragments, out, seen);
            }
            Selection::FragmentSpread(s) => {
                if seen.insert(s.name.clone()) {
                    out.push(s.name.clone());
                    if let Some(frag) = fragments.get(&s.name) {
                        extract_fragments_recursive(&frag.selection_set, fragments, out, seen);
                    }
                }
            }
        }
    }
}

pub(crate) fn dependency_names_for(
    fragment_names: &[String],
    graph: &FragmentDepGraph,
) -> Vec<String> {
    let mut seen: HashSet<String> = HashSet::new();
    let mut out: Vec<String> = Vec::new();
    for name in fragment_names {
        for dep in graph.dependencies_of(name) {
            if seen.insert(dep.clone()) {
                out.push(dep);
            }
        }
    }
    for name in fragment_names {
        if seen.insert(name.clone()) {
            out.push(name.clone());
        }
    }
    out
}

/// Mirrors upstream `ClientSideBaseVisitor._findDeferredFields`, preserving encounter order.
pub(crate) fn find_deferred_fields(
    set: &SelectionSet,
    map: &HashMap<String, &FragmentDefinition>,
) -> Vec<(String, Vec<String>)> {
    let mut out: Vec<(String, Vec<String>)> = Vec::new();
    let mut queue: Vec<&Selection> = set.selections.iter().collect();
    let mut idx = 0;
    while idx < queue.len() {
        let Some(&sel) = queue.get(idx) else {
            break;
        };
        idx += 1;
        match sel {
            Selection::FragmentSpread(s) => {
                if s.directives.iter().any(|d| d.name == "defer") {
                    if let Some(frag) = map.get(&s.name) {
                        let fields: Vec<String> = frag
                            .selection_set
                            .selections
                            .iter()
                            .filter_map(|fs| match fs {
                                Selection::Field(f) => Some(f.name.clone()),
                                _ => None,
                            })
                            .collect();
                        if let Some((_, existing)) = out.iter_mut().find(|(k, _)| k == &s.name) {
                            *existing = fields;
                        } else {
                            out.push((s.name.clone(), fields));
                        }
                    }
                }
            }
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    queue.extend(sub.selections.iter());
                }
            }
            Selection::InlineFragment(_) => {}
        }
    }
    out
}

pub(crate) fn deferred_to_json_value(deferred: &[(String, Vec<String>)]) -> JsonValue {
    let mut map = JsonMap::new();
    for (k, v) in deferred {
        map.insert(k.clone(), json!(v));
    }
    JsonValue::Object(map)
}

fn add_typename_to_selection_set(set: &SelectionSet) -> SelectionSet {
    let mut selections: Vec<Selection> = set
        .selections
        .iter()
        .map(|sel| match sel {
            Selection::Field(f) => Selection::Field(Field {
                alias: f.alias.clone(),
                name: f.name.clone(),
                arguments: f.arguments.clone(),
                directives: f.directives.clone(),
                selection_set: f.selection_set.as_ref().map(add_typename_to_selection_set),
                span: f.span,
            }),
            Selection::InlineFragment(i) => Selection::InlineFragment(InlineFragment {
                type_condition: i.type_condition.clone(),
                directives: i.directives.clone(),
                selection_set: add_typename_to_selection_set(&i.selection_set),
                span: i.span,
                type_condition_span: i.type_condition_span,
            }),
            Selection::FragmentSpread(s) => Selection::FragmentSpread(s.clone()),
        })
        .collect();
    let has_typename_or_introspection = selections.iter().any(|sel| {
        matches!(
            sel,
            Selection::Field(f) if f.name == "__typename" || f.name.starts_with("__")
        )
    });
    if !has_typename_or_introspection {
        selections.push(Selection::Field(Field {
            alias: None,
            name: "__typename".to_string(),
            arguments: Vec::new(),
            directives: Vec::new(),
            selection_set: None,
            span: crate::ast::Span::default(),
        }));
    }
    SelectionSet { selections }
}

fn add_typename_to_operation(op: &OperationDefinition) -> OperationDefinition {
    // Upstream `TypeScriptDocumentNodesVisitor.SelectionSet` skips the OperationDefinition's own
    // root SelectionSet and appends `__typename` to every nested SelectionSet.
    let selections: Vec<Selection> = op
        .selection_set
        .selections
        .iter()
        .map(|sel| match sel {
            Selection::Field(f) => Selection::Field(Field {
                alias: f.alias.clone(),
                name: f.name.clone(),
                arguments: f.arguments.clone(),
                directives: f.directives.clone(),
                selection_set: f.selection_set.as_ref().map(add_typename_to_selection_set),
                span: f.span,
            }),
            Selection::InlineFragment(i) => Selection::InlineFragment(InlineFragment {
                type_condition: i.type_condition.clone(),
                directives: i.directives.clone(),
                selection_set: add_typename_to_selection_set(&i.selection_set),
                span: i.span,
                type_condition_span: i.type_condition_span,
            }),
            Selection::FragmentSpread(s) => Selection::FragmentSpread(s.clone()),
        })
        .collect();
    OperationDefinition {
        kind: op.kind,
        name: op.name.clone(),
        variable_definitions: op.variable_definitions.clone(),
        directives: op.directives.clone(),
        selection_set: SelectionSet { selections },
        span: op.span,
    }
}

pub(crate) fn emit_fragment_doc(
    frag: &FragmentDefinition,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
) -> String {
    let var_name = fragment_variable_name(cfg, &frag.name);
    let frag_suffix = fragment_type_suffix(cfg, &frag.name);
    let type_name = convert_name_with_opts(cfg, &frag.name, "", frag_suffix, true, true);
    let pure = if cfg.pure_magic_comment {
        " /*#__PURE__*/"
    } else {
        ""
    };
    let sig = type_signature(cfg, &type_name, "unknown");
    let optimize = cfg.optimize_document_node_enabled();

    match cfg.typed_document_node_mode() {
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
            format!("export const {var_name} ={pure} new TypedDocumentString(`{doc}`, {meta_str}){sig};")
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

/// Optional persisted-document hook options passed by `client-preset` when `persistedDocuments`
/// is enabled.
#[derive(Debug, Clone, Default)]
pub(crate) struct OperationMetaOptions<'a> {
    pub include_deferred_meta: bool,
    pub persisted_hash: Option<(&'a str, &'a str)>,
    pub omit_definitions: bool,
}

fn build_meta_json_str(
    persisted_hash: Option<(&str, &str)>,
    deferred: &[(String, Vec<String>)],
) -> Option<String> {
    if persisted_hash.is_none() && deferred.is_empty() {
        return None;
    }
    let mut parts: Vec<String> = Vec::new();
    if let Some((prop, val)) = persisted_hash {
        parts.push(format!("{}:{}", jstr(prop), jstr(val)));
    }
    if !deferred.is_empty() {
        parts.push(format!(
            "\"deferredFields\":{}",
            deferred_to_json_value(deferred)
        ));
    }
    Some(format!("{{{}}}", parts.join(",")))
}

/// Returns the operation's `Document` (the operation definition plus all transitively used
/// fragment definitions), used for persisted document normalization and hashing.
pub(crate) fn build_operation_document_ast(
    op: &OperationDefinition,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
) -> Document {
    let effective_op = if cfg.add_typename_to_selection_sets {
        add_typename_to_operation(op)
    } else {
        op.clone()
    };
    let mut fragment_names = Vec::new();
    let mut seen = HashSet::new();
    extract_fragments_recursive(
        &effective_op.selection_set,
        fragments_by_name,
        &mut fragment_names,
        &mut seen,
    );
    let mut definitions = vec![Definition::Operation(effective_op)];
    match cfg.typed_document_node_mode() {
        DocumentMode::DocumentNodeImportFragments
        | DocumentMode::GraphQLTag
        | DocumentMode::PlainString => {
            let dep_names = dependency_names_for(&fragment_names, graph);
            for dep in &dep_names {
                if let Some(dep_frag) = fragments_by_name.get(dep) {
                    definitions.push(Definition::Fragment((*dep_frag).clone()));
                }
            }
        }
        DocumentMode::String | DocumentMode::DocumentNode | DocumentMode::External => {
            let ref_set: HashSet<&str> = fragment_names.iter().map(String::as_str).collect();
            for name in fragment_order {
                if ref_set.contains(name.as_str()) {
                    if let Some(dep_frag) = fragments_by_name.get(name) {
                        definitions.push(Definition::Fragment((*dep_frag).clone()));
                    }
                }
            }
        }
    }
    Document { definitions }
}

pub(crate) fn emit_operation_doc(
    op: &OperationDefinition,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
    include_deferred_meta_in_doc_node: bool,
) -> String {
    emit_operation_doc_with_meta(
        op,
        graph,
        fragments_by_name,
        fragment_order,
        cfg,
        &OperationMetaOptions {
            include_deferred_meta: include_deferred_meta_in_doc_node,
            persisted_hash: None,
            omit_definitions: false,
        },
    )
}

pub(crate) fn emit_operation_doc_with_meta(
    op: &OperationDefinition,
    graph: &FragmentDepGraph,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
    meta_opts: &OperationMetaOptions<'_>,
) -> String {
    let Some(op_name) = op.name.as_deref() else {
        return String::new();
    };
    let var_name = operation_variable_name(cfg, op_name);
    let op_suffix = operation_type_suffix(cfg, op_name, op.kind.pascal());
    let result_suffix = format!("{op_suffix}{}", cfg.operation_result_suffix);
    let vars_suffix = format!("{op_suffix}Variables");
    let result_type = convert_name_with_opts(cfg, op_name, "", &result_suffix, true, true);
    let vars_type = convert_name_with_opts(cfg, op_name, "", &vars_suffix, true, true);
    let export_kw = if cfg.no_export { "" } else { "export" };
    let pure = if cfg.pure_magic_comment {
        " /*#__PURE__*/"
    } else {
        ""
    };
    let sig = type_signature(cfg, &result_type, &vars_type);
    let optimize = cfg.optimize_document_node_enabled();

    let transformed_op;
    let effective_op = if cfg.add_typename_to_selection_sets {
        transformed_op = add_typename_to_operation(op);
        &transformed_op
    } else {
        op
    };

    let mut fragment_names = Vec::new();
    let mut seen = HashSet::new();
    extract_fragments_recursive(
        &effective_op.selection_set,
        fragments_by_name,
        &mut fragment_names,
        &mut seen,
    );
    let ref_set: HashSet<&str> = fragment_names.iter().map(String::as_str).collect();
    let deferred = if meta_opts.include_deferred_meta {
        find_deferred_fields(&effective_op.selection_set, fragments_by_name)
    } else {
        Vec::new()
    };
    let meta_str = build_meta_json_str(meta_opts.persisted_hash, &deferred);

    match cfg.typed_document_node_mode() {
        DocumentMode::String => {
            let printed_op = escape_template_body(&print_operation(effective_op));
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
            let expr = match &meta_str {
                Some(meta) if meta_opts.omit_definitions => {
                    format!("{{\"__meta__\":{meta}}}")
                }
                Some(meta) => format!("new TypedDocumentString(`{doc}`, {meta})"),
                None => format!("new TypedDocumentString(`{doc}`)"),
            };
            format!("{export_kw} const {var_name} ={pure} {expr}{sig};")
        }
        DocumentMode::DocumentNode => {
            let mut defs = vec![operation_to_json_str(effective_op, optimize)];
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
            let mut defs = vec![operation_to_json_str(effective_op, optimize)];
            for dep in &dep_names {
                if let Some(dep_frag) = fragments_by_name.get(dep) {
                    defs.push(fragment_to_json_str(dep_frag, optimize));
                }
            }
            let defs_str = format!("[{}]", defs.join(","));
            let doc_str = match &meta_str {
                Some(meta) if meta_opts.omit_definitions => {
                    format!("{{\"__meta__\":{meta}}}")
                }
                Some(meta) => {
                    format!(
                        "{{\"__meta__\":{meta},\"kind\":\"Document\",\"definitions\":{defs_str}}}"
                    )
                }
                None => format!("{{\"kind\":\"Document\",\"definitions\":{defs_str}}}"),
            };
            format!("{export_kw} const {var_name} ={pure} {doc_str}{sig};")
        }
        DocumentMode::GraphQLTag => {
            let tag = gql_tag_ident(cfg);
            let printed = escape_gql_backslashes(&print_operation(effective_op));
            let included = fragment_names
                .iter()
                .map(|name| format!("${{{}}}", fragment_variable_name(cfg, name)))
                .collect::<Vec<_>>()
                .join("\n");
            let doc = format!("\n    {printed}\n    {included}");
            format!("{export_kw} const {var_name} ={pure} {tag}`{doc}`{sig};")
        }
        DocumentMode::PlainString => {
            let printed = escape_gql_backslashes(&print_operation(effective_op));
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

// ---------------------------------------------------------------------------------------------
// GraphQL AST -> graphql-js DocumentNode JSON serializer (preserving exact graphql-js property
// insertion order; omits empty optional arrays when `optimize == true` like @graphql-tools/optimize).
// ---------------------------------------------------------------------------------------------

fn jstr(value: &str) -> String {
    serde_json::to_string(value).unwrap_or_else(|_| "\"\"".to_string())
}

fn name_json_str(value: &str) -> String {
    format!("{{\"kind\":\"Name\",\"value\":{}}}", jstr(value))
}

fn join_json_array<T>(items: &[T], f: impl Fn(&T) -> String) -> String {
    let parts: Vec<String> = items.iter().map(f).collect();
    format!("[{}]", parts.join(","))
}

pub(crate) fn operation_to_json_str(op: &OperationDefinition, optimize: bool) -> String {
    // `graphql@17`'s `parse()` omits empty `variableDefinitions`, `directives`, and `arguments`
    // arrays directly (regardless of `optimizeDocumentNode`).
    let _ = optimize;
    let mut fields = vec![
        "\"kind\":\"OperationDefinition\"".to_string(),
        format!("\"operation\":{}", jstr(op.kind.as_str())),
    ];
    if let Some(name) = &op.name {
        fields.push(format!("\"name\":{}", name_json_str(name)));
    }
    if !op.variable_definitions.is_empty() {
        fields.push(format!(
            "\"variableDefinitions\":{}",
            join_json_array(&op.variable_definitions, |v| variable_def_to_json_str(
                v, optimize
            ))
        ));
    }
    if !op.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&op.directives, |d| directive_to_json_str(d, optimize))
        ));
    }
    fields.push(format!(
        "\"selectionSet\":{}",
        selection_set_to_json_str(&op.selection_set, optimize)
    ));
    format!("{{{}}}", fields.join(","))
}

pub(crate) fn fragment_to_json_str(frag: &FragmentDefinition, optimize: bool) -> String {
    let mut fields = vec![
        "\"kind\":\"FragmentDefinition\"".to_string(),
        format!("\"name\":{}", name_json_str(&frag.name)),
        format!(
            "\"typeCondition\":{{\"kind\":\"NamedType\",\"name\":{}}}",
            name_json_str(&frag.type_condition)
        ),
    ];
    if !frag.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&frag.directives, |d| directive_to_json_str(d, optimize))
        ));
    }
    fields.push(format!(
        "\"selectionSet\":{}",
        selection_set_to_json_str(&frag.selection_set, optimize)
    ));
    format!("{{{}}}", fields.join(","))
}

fn variable_def_to_json_str(v: &VariableDefinition, optimize: bool) -> String {
    let mut fields = vec![
        "\"kind\":\"VariableDefinition\"".to_string(),
        format!(
            "\"variable\":{{\"kind\":\"Variable\",\"name\":{}}}",
            name_json_str(&v.name)
        ),
        format!("\"type\":{}", type_to_json_str(&v.ty)),
    ];
    if let Some(def) = &v.default_value {
        fields.push(format!("\"defaultValue\":{}", value_to_json_str(def)));
    }
    if !v.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&v.directives, |d| directive_to_json_str(d, optimize))
        ));
    }
    format!("{{{}}}", fields.join(","))
}

fn type_to_json_str(ty: &Type) -> String {
    match ty {
        Type::Named(n) => format!("{{\"kind\":\"NamedType\",\"name\":{}}}", name_json_str(n)),
        Type::List(inner) => format!(
            "{{\"kind\":\"ListType\",\"type\":{}}}",
            type_to_json_str(inner)
        ),
        Type::NonNull(inner) => format!(
            "{{\"kind\":\"NonNullType\",\"type\":{}}}",
            type_to_json_str(inner)
        ),
    }
}

fn selection_set_to_json_str(set: &SelectionSet, optimize: bool) -> String {
    format!(
        "{{\"kind\":\"SelectionSet\",\"selections\":{}}}",
        join_json_array(&set.selections, |s| selection_to_json_str(s, optimize))
    )
}

fn selection_to_json_str(sel: &Selection, optimize: bool) -> String {
    match sel {
        Selection::Field(f) => field_to_json_str(f, optimize),
        Selection::FragmentSpread(s) => spread_to_json_str(s, optimize),
        Selection::InlineFragment(i) => inline_fragment_to_json_str(i, optimize),
    }
}

fn field_to_json_str(f: &Field, optimize: bool) -> String {
    let mut fields = vec!["\"kind\":\"Field\"".to_string()];
    if let Some(alias) = &f.alias {
        fields.push(format!("\"alias\":{}", name_json_str(alias)));
    }
    fields.push(format!("\"name\":{}", name_json_str(&f.name)));
    if !f.arguments.is_empty() {
        fields.push(format!(
            "\"arguments\":{}",
            join_json_array(&f.arguments, argument_to_json_str)
        ));
    }
    if !f.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&f.directives, |d| directive_to_json_str(d, optimize))
        ));
    }
    if let Some(sub) = &f.selection_set {
        fields.push(format!(
            "\"selectionSet\":{}",
            selection_set_to_json_str(sub, optimize)
        ));
    }
    format!("{{{}}}", fields.join(","))
}

fn spread_to_json_str(s: &FragmentSpread, optimize: bool) -> String {
    let mut fields = vec![
        "\"kind\":\"FragmentSpread\"".to_string(),
        format!("\"name\":{}", name_json_str(&s.name)),
    ];
    if !s.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&s.directives, |d| directive_to_json_str(d, optimize))
        ));
    }
    format!("{{{}}}", fields.join(","))
}

fn inline_fragment_to_json_str(i: &InlineFragment, optimize: bool) -> String {
    let mut fields = vec!["\"kind\":\"InlineFragment\"".to_string()];
    if let Some(tc) = &i.type_condition {
        fields.push(format!(
            "\"typeCondition\":{{\"kind\":\"NamedType\",\"name\":{}}}",
            name_json_str(tc)
        ));
    }
    if !i.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&i.directives, |d| directive_to_json_str(d, optimize))
        ));
    }
    fields.push(format!(
        "\"selectionSet\":{}",
        selection_set_to_json_str(&i.selection_set, optimize)
    ));
    format!("{{{}}}", fields.join(","))
}

fn argument_to_json_str(a: &Argument) -> String {
    format!(
        "{{\"kind\":\"Argument\",\"name\":{},\"value\":{}}}",
        name_json_str(&a.name),
        value_to_json_str(&a.value)
    )
}

fn directive_to_json_str(d: &Directive, _optimize: bool) -> String {
    let mut fields = vec![
        "\"kind\":\"Directive\"".to_string(),
        format!("\"name\":{}", name_json_str(&d.name)),
    ];
    if !d.arguments.is_empty() {
        fields.push(format!(
            "\"arguments\":{}",
            join_json_array(&d.arguments, argument_to_json_str)
        ));
    }
    format!("{{{}}}", fields.join(","))
}

fn value_to_json_str(v: &Value) -> String {
    match v {
        Value::Variable(name) => {
            format!("{{\"kind\":\"Variable\",\"name\":{}}}", name_json_str(name))
        }
        Value::Int(s) => format!("{{\"kind\":\"IntValue\",\"value\":{}}}", jstr(s)),
        Value::Float(s) => format!("{{\"kind\":\"FloatValue\",\"value\":{}}}", jstr(s)),
        Value::String { value, block } => format!(
            "{{\"kind\":\"StringValue\",\"value\":{},\"block\":{block}}}",
            jstr(value)
        ),
        Value::Boolean(b) => format!("{{\"kind\":\"BooleanValue\",\"value\":{b}}}"),
        Value::Null => "{\"kind\":\"NullValue\"}".to_string(),
        Value::Enum(s) => format!("{{\"kind\":\"EnumValue\",\"value\":{}}}", jstr(s)),
        Value::List(items) => format!(
            "{{\"kind\":\"ListValue\",\"values\":{}}}",
            join_json_array(items, value_to_json_str)
        ),
        Value::Object(fields) => {
            let parts: Vec<String> = fields
                .iter()
                .map(|(k, val)| {
                    format!(
                        "{{\"kind\":\"ObjectField\",\"name\":{},\"value\":{}}}",
                        name_json_str(k),
                        value_to_json_str(val)
                    )
                })
                .collect();
            format!(
                "{{\"kind\":\"ObjectValue\",\"fields\":[{}]}}",
                parts.join(",")
            )
        }
    }
}
