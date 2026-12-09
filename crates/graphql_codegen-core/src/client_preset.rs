//! Clean-room Rust emitter matching `@graphql-codegen/client-preset@7.0.1`.
//!
//! Emits the standard 4-file `client-preset` directory:
//! - `graphql.ts`: operation/fragment types (with fragment masking) + typed document wrappers
//!   (`TypedDocumentNode` JSON AST or `TypedDocumentString<TResult, TVariables>`)
//! - `gql.ts`: overloaded `graphql(source: "...")` function and `documents` registry map
//! - `fragment-masking.ts`: `FragmentType`, `useFragment`, `makeFragmentData`, `isFragmentReady`
//! - `index.ts`: barrel re-exports

use crate::ast::{
    print_fragment, print_operation, Argument, Definition, Directive, Document, Field,
    FragmentDefinition, FragmentSpread, InlineFragment, OperationDefinition, Selection,
    SelectionSet, Type, Value, VariableDefinition,
};
use crate::config::{CodegenConfig, DocumentMode, InlineFragmentTypes};
use crate::extract::{extract_documents, is_extractable_code_file, ExtractionWarning};
use crate::naming::convert_name;
use crate::operations::operations_plugin;
use crate::parser::parse_document;
use crate::schema::Schema;
use crate::validate::validate_documents;
use crate::{assemble, CodegenError, PluginOutput, Source};
use serde_json::{json, Map as JsonMap, Value as JsonValue};
use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};

/// Configuration for the `client` preset (`presetConfig` in `codegen.yml`).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ClientPresetConfig {
    /// Function name exported from `gql.ts` (default: `"graphql"`).
    pub gql_tag_name: String,
    /// Emit `fragment-masking.ts` and mask fragment spreads in `graphql.ts` (default: `true`).
    pub fragment_masking: bool,
    /// Unmask helper function name in `fragment-masking.ts` (default: `"useFragment"`).
    pub unmask_function_name: String,
    /// Omit `index.ts` barrel file (default: `false`).
    pub skip_index_file: bool,
    /// Optional relative import extension (e.g. `".js"`, default: `""`).
    pub import_extension: String,
}

impl Default for ClientPresetConfig {
    fn default() -> Self {
        ClientPresetConfig {
            gql_tag_name: "graphql".to_string(),
            fragment_masking: true,
            unmask_function_name: "useFragment".to_string(),
            skip_index_file: false,
            import_extension: String::new(),
        }
    }
}

/// Generated `client-preset` directory output.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct ClientPresetOutput {
    /// Map of filename relative to preset output directory (e.g. `"graphql.ts"`) -> contents.
    pub files: BTreeMap<String, String>,
    /// Any extraction warnings from dynamic template literals in `.ts`/`.tsx`/`.vue` sources.
    pub warnings: Vec<ExtractionWarning>,
}

struct LoadedSource {
    raw_sdl: String,
    document: Document,
}

struct SourceWithOps {
    raw_sdl: String,
    first_var_name: String,
}

/// Generates all `client-preset` files for the given schema and document sources (`.graphql`,
/// `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`).
pub fn generate_client_preset(
    schema: &Schema,
    sources: &[Source],
    config: &CodegenConfig,
    preset: &ClientPresetConfig,
) -> Result<ClientPresetOutput, CodegenError> {
    config.validate()?;

    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));

    let mut warnings = Vec::new();
    let mut loaded: Vec<LoadedSource> = Vec::new();

    for src in sorted {
        if is_extractable_code_file(&src.name) {
            let mut extracted = extract_documents(&src.name, &src.body);
            warnings.append(&mut extracted.warnings);
            for doc_item in extracted.documents {
                if doc_item.body.trim().is_empty() {
                    continue;
                }
                let parsed =
                    parse_document(&doc_item.body).map_err(|e| CodegenError::InSource {
                        source_name: format!("{}:{}", doc_item.source_name, doc_item.line),
                        error: Box::new(e),
                    })?;
                loaded.push(LoadedSource {
                    raw_sdl: doc_item.raw_sdl,
                    document: parsed,
                });
            }
        } else {
            let trimmed = src.body.trim();
            if trimmed.is_empty() {
                continue;
            }
            let parsed = parse_document(&src.body).map_err(|e| CodegenError::InSource {
                source_name: src.name.clone(),
                error: Box::new(e),
            })?;
            loaded.push(LoadedSource {
                raw_sdl: src.body.replace("\r\n", "\n"),
                document: parsed,
            });
        }
    }

    let docs: Vec<Document> = loaded.iter().map(|l| l.document.clone()).collect();
    if !docs.is_empty() {
        validate_documents(schema, &docs)?;
    }

    let mut effective_cfg = config.clone();
    if preset.fragment_masking {
        effective_cfg.inline_fragment_types = InlineFragmentTypes::Mask;
    }

    // Collect deduplicated fragments in definition order, plus dependency ordering.
    let mut fragments_by_name: HashMap<String, &FragmentDefinition> = HashMap::new();
    let mut fragment_order: Vec<String> = Vec::new();
    for doc in &docs {
        for def in &doc.definitions {
            if let Definition::Fragment(f) = def {
                if !fragments_by_name.contains_key(&f.name) {
                    fragments_by_name.insert(f.name.clone(), f);
                    fragment_order.push(f.name.clone());
                }
            }
        }
    }

    // Build sourcesWithOperations for gql.ts
    let mut sources_with_ops: Vec<SourceWithOps> = Vec::new();
    for item in &loaded {
        let mut first_var: Option<String> = None;
        for def in &item.document.definitions {
            match def {
                Definition::Fragment(f) => {
                    first_var = Some(fragment_var_name(&f.name));
                    break;
                }
                Definition::Operation(op) => {
                    if let Some(name) = &op.name {
                        first_var = Some(operation_var_name(name));
                        break;
                    }
                }
                _ => {}
            }
        }
        if let Some(first_var_name) = first_var {
            sources_with_ops.push(SourceWithOps {
                raw_sdl: item.raw_sdl.clone(),
                first_var_name,
            });
        }
    }

    let graphql_ts = emit_graphql_ts(
        schema,
        &docs,
        &effective_cfg,
        &fragments_by_name,
        &fragment_order,
    )?;
    let gql_ts = emit_gql_ts(&sources_with_ops, &effective_cfg, preset);

    let mut files = BTreeMap::new();
    files.insert("graphql.ts".to_string(), graphql_ts);
    files.insert("gql.ts".to_string(), gql_ts);

    let mut reexports: Vec<&str> = vec!["gql"];
    if preset.fragment_masking {
        reexports.push("fragment-masking");
        let fm_ts = emit_fragment_masking_ts(&effective_cfg, preset);
        files.insert("fragment-masking.ts".to_string(), fm_ts);
    }

    if !preset.skip_index_file {
        reexports.sort();
        let mut idx = String::from("/* eslint-disable */\n");
        for (i, module_name) in reexports.iter().enumerate() {
            if i > 0 {
                idx.push('\n');
            }
            idx.push_str(&format!(
                "export * from \"./{module_name}{}\";",
                preset.import_extension
            ));
        }
        files.insert("index.ts".to_string(), idx);
    }

    Ok(ClientPresetOutput { files, warnings })
}

fn fragment_var_name(name: &str) -> String {
    convert_name(&format!("{name}FragmentDoc"))
}

fn operation_var_name(name: &str) -> String {
    convert_name(&format!("{name}Document"))
}

fn emit_graphql_ts(
    schema: &Schema,
    docs: &[Document],
    cfg: &CodegenConfig,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
) -> Result<String, CodegenError> {
    let ops_out = operations_plugin(schema, docs, cfg)?;
    let is_string_mode = cfg.document_mode == DocumentMode::String;
    let import_kw = if cfg.use_type_imports {
        "import type"
    } else {
        "import"
    };

    let mut tdn_prepend = Vec::new();
    if is_string_mode {
        tdn_prepend.push(format!(
            "{import_kw} {{ DocumentTypeDecoration }} from '@graphql-typed-document-node/core';"
        ));
    } else {
        tdn_prepend.push(format!(
            "{import_kw} {{ TypedDocumentNode as DocumentNode }} from '@graphql-typed-document-node/core';"
        ));
    }

    let mut tdn_parts: Vec<String> = Vec::new();
    if is_string_mode {
        tdn_parts.push(TYPED_DOCUMENT_STRING_CLASS.to_string());
    }

    // Topological order of fragments (dependencies before dependents), matching DepGraph.overallOrder().
    let topo_frags = topological_fragments(fragment_order, fragments_by_name);
    let mut frag_decls = Vec::new();
    for frag_name in &topo_frags {
        if let Some(frag) = fragments_by_name.get(frag_name) {
            frag_decls.push(emit_fragment_doc(frag, fragments_by_name, cfg));
        }
    }
    if !frag_decls.is_empty() {
        tdn_parts.push(frag_decls.join("\n"));
    }

    for doc in docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                if let Some(decl) = emit_operation_doc(op, fragments_by_name, fragment_order, cfg) {
                    tdn_parts.push(decl);
                }
            }
        }
    }

    let add_out = PluginOutput {
        prepend: vec!["/* eslint-disable */".to_string()],
        content: String::new(),
    };
    let tdn_out = PluginOutput {
        prepend: tdn_prepend,
        content: tdn_parts.join("\n"),
    };
    Ok(assemble(&[add_out, ops_out, tdn_out]))
}

fn topological_fragments(
    order: &[String],
    map: &HashMap<String, &FragmentDefinition>,
) -> Vec<String> {
    let mut visited = HashSet::new();
    let mut result = Vec::with_capacity(order.len());
    fn dfs(
        name: &str,
        map: &HashMap<String, &FragmentDefinition>,
        visited: &mut HashSet<String>,
        result: &mut Vec<String>,
    ) {
        if !visited.insert(name.to_string()) {
            return;
        }
        if let Some(frag) = map.get(name) {
            let mut deps = Vec::new();
            collect_direct_spreads(&frag.selection_set, &mut deps);
            for dep in deps {
                dfs(&dep, map, visited, result);
            }
        }
        result.push(name.to_string());
    }
    for name in order {
        dfs(name, map, &mut visited, &mut result);
    }
    result
}

fn collect_direct_spreads(set: &SelectionSet, out: &mut Vec<String>) {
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

fn collect_transitive_spreads(
    set: &SelectionSet,
    map: &HashMap<String, &FragmentDefinition>,
) -> Vec<String> {
    let mut direct = Vec::new();
    collect_direct_spreads(set, &mut direct);
    let mut deps = Vec::new();
    let mut seen = HashSet::new();
    fn visit(
        name: &str,
        map: &HashMap<String, &FragmentDefinition>,
        seen: &mut HashSet<String>,
        out: &mut Vec<String>,
    ) {
        if !seen.insert(name.to_string()) {
            return;
        }
        if let Some(frag) = map.get(name) {
            let mut children = Vec::new();
            collect_direct_spreads(&frag.selection_set, &mut children);
            for child in children {
                visit(&child, map, seen, out);
            }
        }
        out.push(name.to_string());
    }
    for d in direct {
        visit(&d, map, &mut seen, &mut deps);
    }
    deps
}

fn find_deferred_fields(
    set: &SelectionSet,
    map: &HashMap<String, &FragmentDefinition>,
) -> BTreeMap<String, Vec<String>> {
    let mut out = BTreeMap::new();
    let mut queue: Vec<&Selection> = set.selections.iter().collect();
    let mut idx = 0;
    while idx < queue.len() {
        let sel = queue[idx];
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
                        out.insert(s.name.clone(), fields);
                    }
                }
            }
            Selection::Field(f) => {
                if let Some(sub) = &f.selection_set {
                    queue.extend(sub.selections.iter());
                }
            }
            Selection::InlineFragment(i) => {
                queue.extend(i.selection_set.selections.iter());
            }
        }
    }
    out
}

fn escape_template_body(s: &str) -> String {
    s.replace('\\', "\\\\")
        .replace('`', "\\`")
        .replace("${", "\\${")
}

fn emit_fragment_doc(
    frag: &FragmentDefinition,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    cfg: &CodegenConfig,
) -> String {
    let var_name = fragment_var_name(&frag.name);
    let type_name = convert_name(&format!("{}Fragment", frag.name));
    if cfg.document_mode == DocumentMode::String {
        let printed = escape_template_body(&print_fragment(frag));
        let doc = format!("\n    {printed}\n    ");
        let mut meta = JsonMap::new();
        meta.insert(
            "fragmentName".to_string(),
            JsonValue::String(frag.name.clone()),
        );
        let deferred = find_deferred_fields(&frag.selection_set, fragments_by_name);
        if !deferred.is_empty() {
            meta.insert("deferredFields".to_string(), json!(deferred));
        }
        let meta_str = JsonValue::Object(meta).to_string();
        format!(
            "export const {var_name} = new TypedDocumentString(`{doc}`, {meta_str}) as unknown as TypedDocumentString<{type_name}, unknown>;"
        )
    } else {
        let mut defs = vec![fragment_to_json_str(frag)];
        let dep_names = collect_transitive_spreads(&frag.selection_set, fragments_by_name);
        for dep in dep_names {
            if dep != frag.name {
                if let Some(dep_frag) = fragments_by_name.get(&dep) {
                    defs.push(fragment_to_json_str(dep_frag));
                }
            }
        }
        let doc_json = format!(
            "{{\"kind\":\"Document\",\"definitions\":[{}]}}",
            defs.join(",")
        );
        format!(
            "export const {var_name} = {doc_json} as unknown as DocumentNode<{type_name}, unknown>;"
        )
    }
}

fn emit_operation_doc(
    op: &OperationDefinition,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    cfg: &CodegenConfig,
) -> Option<String> {
    let op_name = op.name.as_deref()?;
    let var_name = operation_var_name(op_name);
    let suffix = op.kind.pascal();
    let result_type = convert_name(&format!("{op_name}{suffix}"));
    let vars_type = convert_name(&format!("{op_name}{suffix}Variables"));

    let dep_names = collect_transitive_spreads(&op.selection_set, fragments_by_name);
    let dep_set: HashSet<&str> = dep_names.iter().map(String::as_str).collect();

    if cfg.document_mode == DocumentMode::String {
        let printed_op = escape_template_body(&print_operation(op));
        let included_frags: Vec<String> = fragment_order
            .iter()
            .filter(|name| dep_set.contains(name.as_str()))
            .filter_map(|name| fragments_by_name.get(name))
            .map(|f| escape_template_body(&print_fragment(f)))
            .collect();
        let doc = if included_frags.is_empty() {
            format!("\n    {printed_op}\n    ")
        } else {
            format!("\n    {printed_op}\n    {}", included_frags.join("\n"))
        };
        let deferred = find_deferred_fields(&op.selection_set, fragments_by_name);
        let expr = if !deferred.is_empty() {
            let meta_str = json!({ "deferredFields": deferred }).to_string();
            format!("new TypedDocumentString(`{doc}`, {meta_str})")
        } else {
            format!("new TypedDocumentString(`{doc}`)")
        };
        Some(format!(
            "export const {var_name} = {expr} as unknown as TypedDocumentString<{result_type}, {vars_type}>;"
        ))
    } else {
        let mut defs = vec![operation_to_json_str(op)];
        for dep in &dep_names {
            if let Some(dep_frag) = fragments_by_name.get(dep) {
                defs.push(fragment_to_json_str(dep_frag));
            }
        }
        let defs_str = format!("[{}]", defs.join(","));
        let deferred = find_deferred_fields(&op.selection_set, fragments_by_name);
        let doc_str = if !deferred.is_empty() {
            let meta_str = json!({ "deferredFields": deferred }).to_string();
            format!("{{\"__meta__\":{meta_str},\"kind\":\"Document\",\"definitions\":{defs_str}}}")
        } else {
            format!("{{\"kind\":\"Document\",\"definitions\":{defs_str}}}")
        };
        Some(format!(
            "export const {var_name} = {doc_str} as unknown as DocumentNode<{result_type}, {vars_type}>;"
        ))
    }
}

fn emit_gql_ts(
    sources: &[SourceWithOps],
    cfg: &CodegenConfig,
    preset: &ClientPresetConfig,
) -> String {
    let tag = &preset.gql_tag_name;
    let ext = &preset.import_extension;
    let is_string = cfg.document_mode == DocumentMode::String;
    let import_kw = if cfg.use_type_imports {
        "import type"
    } else {
        "import"
    };

    let registry = build_document_registry_chunk(sources);

    if is_string {
        let mut sections: Vec<String> = Vec::new();
        sections.push(format!("import * as types from './graphql{ext}';\n"));
        sections.push("\n".to_string());
        if sources.is_empty() {
            sections.push("const documents = {}".to_string());
        } else {
            sections.push(registry);
            let mut overloads = String::new();
            let mut seen = BTreeSet::new();
            for s in sources {
                let key = serde_json::to_string(&s.raw_sdl).unwrap_or_default();
                let line = format!(
                    "/**\n * The {tag} function is used to parse GraphQL queries into a document that can be used by GraphQL clients.\n */\nexport function {tag}(source: {key}): typeof import('./graphql{ext}').{};\n",
                    s.first_var_name
                );
                if seen.insert(line.clone()) {
                    overloads.push_str(&line);
                }
            }
            overloads.push('\n');
            sections.push(overloads);
        }
        sections.push(format!(
            "export function {tag}(source: string) {{\n  return (documents as any)[source] ?? {{}};\n}}\n"
        ));
        return format!("/* eslint-disable */\n{}", sections.join("\n"));
    }

    let mut body = String::new();
    body.push_str("/* eslint-disable */\n");
    body.push_str(&format!("import * as types from './graphql{ext}';\n"));
    body.push_str(&format!(
        "{import_kw} {{ TypedDocumentNode as DocumentNode }} from '@graphql-typed-document-node/core';\n\n"
    ));
    if sources.is_empty() {
        body.push_str("const documents = {};");
    } else {
        body.push_str(&registry);
    }
    body.push_str(&format!(
        "\n/**\n * The {tag} function is used to parse GraphQL queries into a document that can be used by GraphQL clients.\n *\n *\n * @example\n * ```ts\n * const query = {tag}(`query GetUser($id: ID!) {{ user(id: $id) {{ name }} }}`);\n * ```\n *\n * The query argument is unknown!\n * Please regenerate the types.\n */\nexport function {tag}(source: string): unknown;\n\n"
    ));
    if !sources.is_empty() {
        let mut seen = BTreeSet::new();
        for s in sources {
            let key = serde_json::to_string(&s.raw_sdl).unwrap_or_default();
            let line = format!(
                "/**\n * The {tag} function is used to parse GraphQL queries into a document that can be used by GraphQL clients.\n */\nexport function {tag}(source: {key}): (typeof documents)[{key}];\n"
            );
            if seen.insert(line.clone()) {
                body.push_str(&line);
            }
        }
        body.push('\n');
    }
    body.push_str(&format!(
        "export function {tag}(source: string) {{\n  return (documents as any)[source] ?? {{}};\n}}\n\nexport type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;"
    ));
    body
}

fn build_document_registry_chunk(sources: &[SourceWithOps]) -> String {
    let mut out = String::from(
        "/**\n * Map of all GraphQL operations in the project.\n *\n * This map has several performance disadvantages:\n * 1. It is not tree-shakeable, so it will include all operations in the project.\n * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.\n * 3. It does not support dead code elimination, so it will add unused operations.\n *\n * Therefore it is highly recommended to use the babel or swc plugin for production.\n * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size\n */\ntype Documents = {\n",
    );
    let mut seen = HashSet::new();
    for s in sources {
        let key = serde_json::to_string(&s.raw_sdl).unwrap_or_default();
        let line = format!("    {key}: typeof types.{},\n", s.first_var_name);
        if seen.insert(line.clone()) {
            out.push_str(&line);
        }
    }
    out.push_str("};\nconst documents: Documents = {\n");
    for s in sources {
        let key = serde_json::to_string(&s.raw_sdl).unwrap_or_default();
        let line = format!("    {key}: types.{},\n", s.first_var_name);
        if seen.insert(line.clone()) {
            out.push_str(&line);
        }
    }
    out.push_str("};\n");
    out
}

fn emit_fragment_masking_ts(cfg: &CodegenConfig, preset: &ClientPresetConfig) -> String {
    let import_kw = if cfg.use_type_imports {
        "import type"
    } else {
        "import"
    };
    let is_string = cfg.document_mode == DocumentMode::String;
    let ext = &preset.import_extension;
    let fn_name = &preset.unmask_function_name;

    let doc_node_import = format!(
        "{import_kw} {{ ResultOf, DocumentTypeDecoration{} }} from '@graphql-typed-document-node/core';\n",
        if is_string {
            ""
        } else {
            ", TypedDocumentNode"
        }
    );
    let frag_def_import = if is_string {
        String::new()
    } else {
        format!("{import_kw} {{ FragmentDefinitionNode }} from 'graphql';\n")
    };
    let graphql_import = format!(
        "{import_kw} {{ Incremental{} }} from './graphql{ext}';\n",
        if is_string {
            ", TypedDocumentString"
        } else {
            ""
        }
    );

    let is_fragment_ready = if is_string {
        IS_FRAGMENT_READY_STRING
    } else {
        IS_FRAGMENT_READY_DOC_NODE
    };

    format!(
        "/* eslint-disable */\n{doc_node_import}{frag_def_import}{graphql_import}\n\n{FRAGMENT_TYPE_HELPER}\n\n{unmask}\n\n\n{MAKE_FRAGMENT_DATA_HELPER}\n{is_fragment_ready}",
        unmask = create_unmask_function(fn_name),
    )
}

fn create_unmask_function(fn_name: &str) -> String {
    format!(
        "// return non-nullable if `fragmentType` is non-nullable
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: FragmentType<DocumentTypeDecoration<TType, any>>
): TType;
// return nullable if `fragmentType` is undefined
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: FragmentType<DocumentTypeDecoration<TType, any>> | undefined
): TType | undefined;
// return nullable if `fragmentType` is nullable
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: FragmentType<DocumentTypeDecoration<TType, any>> | null
): TType | null;
// return nullable if `fragmentType` is nullable or undefined
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: FragmentType<DocumentTypeDecoration<TType, any>> | null | undefined
): TType | null | undefined;
// return array of non-nullable if `fragmentType` is array of non-nullable
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: Array<FragmentType<DocumentTypeDecoration<TType, any>>>
): Array<TType>;
// return array of nullable if `fragmentType` is array of nullable
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: Array<FragmentType<DocumentTypeDecoration<TType, any>>> | null | undefined
): Array<TType> | null | undefined;
// return readonly array of non-nullable if `fragmentType` is array of non-nullable
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: ReadonlyArray<FragmentType<DocumentTypeDecoration<TType, any>>>
): ReadonlyArray<TType>;
// return readonly array of nullable if `fragmentType` is array of nullable
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: ReadonlyArray<FragmentType<DocumentTypeDecoration<TType, any>>> | null | undefined
): ReadonlyArray<TType> | null | undefined;
export function {fn_name}<TType>(
  _documentNode: DocumentTypeDecoration<TType, any>,
  fragmentType: FragmentType<DocumentTypeDecoration<TType, any>> | Array<FragmentType<DocumentTypeDecoration<TType, any>>> | ReadonlyArray<FragmentType<DocumentTypeDecoration<TType, any>>> | null | undefined
): TType | Array<TType> | ReadonlyArray<TType> | null | undefined {{
  return fragmentType as any;
}}"
    )
}

const FRAGMENT_TYPE_HELPER: &str = "export type FragmentType<TDocumentType extends DocumentTypeDecoration<any, any>> = TDocumentType extends DocumentTypeDecoration<
  infer TType,
  any
>
  ? [TType] extends [{ ' $fragmentName'?: infer TKey }]
    ? TKey extends string
      ? { ' $fragmentRefs'?: { [key in TKey]: TType } }
      : never
    : never
  : never;";

const MAKE_FRAGMENT_DATA_HELPER: &str = "export function makeFragmentData<
  F extends DocumentTypeDecoration<any, any>,
  FT extends ResultOf<F>
>(data: FT, _fragment: F): FragmentType<F> {
  return data as FragmentType<F>;
}";

const IS_FRAGMENT_READY_STRING: &str = "export function isFragmentReady<TQuery, TFrag>(
  queryNode: TypedDocumentString<TQuery, any>,
  fragmentNode: TypedDocumentString<TFrag, any>,
  data: FragmentType<TypedDocumentString<Incremental<TFrag>, any>> | null | undefined
): data is FragmentType<typeof fragmentNode> {
  const deferredFields = queryNode.__meta__?.deferredFields as Record<string, (keyof TFrag)[]>;
  const fragName = fragmentNode.__meta__?.fragmentName as string | undefined;

  if (!deferredFields || !fragName) return true;

  const fields = deferredFields[fragName] ?? [];
  return fields.length > 0 && fields.every(field => data && field in data);
}
";

const IS_FRAGMENT_READY_DOC_NODE: &str = "export function isFragmentReady<TQuery, TFrag>(
  queryNode: DocumentTypeDecoration<TQuery, any>,
  fragmentNode: TypedDocumentNode<TFrag>,
  data: FragmentType<TypedDocumentNode<Incremental<TFrag>, any>> | null | undefined
): data is FragmentType<typeof fragmentNode> {
  const deferredFields = (queryNode as { __meta__?: { deferredFields: Record<string, (keyof TFrag)[]> } }).__meta__
    ?.deferredFields;

  if (!deferredFields) return true;

  const fragDef = fragmentNode.definitions[0] as FragmentDefinitionNode | undefined;
  const fragName = fragDef?.name?.value;

  const fields = (fragName && deferredFields[fragName]) || [];
  return fields.length > 0 && fields.every(field => data && field in data);
}
";

const TYPED_DOCUMENT_STRING_CLASS: &str = "export class TypedDocumentString<TResult, TVariables>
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

// ---------------------------------------------------------------------------------------------
// GraphQL AST -> graphql-js DocumentNode JSON serializer (preserving exact graphql-js property
// insertion order, omitting empty optional arrays just like @graphql-tools/optimize).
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

fn operation_to_json_str(op: &OperationDefinition) -> String {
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
            join_json_array(&op.variable_definitions, variable_def_to_json_str)
        ));
    }
    if !op.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&op.directives, directive_to_json_str)
        ));
    }
    fields.push(format!(
        "\"selectionSet\":{}",
        selection_set_to_json_str(&op.selection_set)
    ));
    format!("{{{}}}", fields.join(","))
}

fn fragment_to_json_str(frag: &FragmentDefinition) -> String {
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
            join_json_array(&frag.directives, directive_to_json_str)
        ));
    }
    fields.push(format!(
        "\"selectionSet\":{}",
        selection_set_to_json_str(&frag.selection_set)
    ));
    format!("{{{}}}", fields.join(","))
}

fn variable_def_to_json_str(v: &VariableDefinition) -> String {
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
            join_json_array(&v.directives, directive_to_json_str)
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

fn selection_set_to_json_str(set: &SelectionSet) -> String {
    format!(
        "{{\"kind\":\"SelectionSet\",\"selections\":{}}}",
        join_json_array(&set.selections, selection_to_json_str)
    )
}

fn selection_to_json_str(sel: &Selection) -> String {
    match sel {
        Selection::Field(f) => field_to_json_str(f),
        Selection::FragmentSpread(s) => spread_to_json_str(s),
        Selection::InlineFragment(i) => inline_fragment_to_json_str(i),
    }
}

fn field_to_json_str(f: &Field) -> String {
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
            join_json_array(&f.directives, directive_to_json_str)
        ));
    }
    if let Some(sub) = &f.selection_set {
        fields.push(format!(
            "\"selectionSet\":{}",
            selection_set_to_json_str(sub)
        ));
    }
    format!("{{{}}}", fields.join(","))
}

fn spread_to_json_str(s: &FragmentSpread) -> String {
    let mut fields = vec![
        "\"kind\":\"FragmentSpread\"".to_string(),
        format!("\"name\":{}", name_json_str(&s.name)),
    ];
    if !s.directives.is_empty() {
        fields.push(format!(
            "\"directives\":{}",
            join_json_array(&s.directives, directive_to_json_str)
        ));
    }
    format!("{{{}}}", fields.join(","))
}

fn inline_fragment_to_json_str(i: &InlineFragment) -> String {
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
            join_json_array(&i.directives, directive_to_json_str)
        ));
    }
    fields.push(format!(
        "\"selectionSet\":{}",
        selection_set_to_json_str(&i.selection_set)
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

fn directive_to_json_str(d: &Directive) -> String {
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
