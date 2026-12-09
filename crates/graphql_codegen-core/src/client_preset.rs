//! Clean-room Rust emitter matching `@graphql-codegen/client-preset@7.0.1`.
//!
//! Emits the standard 4-file `client-preset` directory:
//! - `graphql.ts`: operation/fragment types (with fragment masking) + typed document wrappers
//!   (`TypedDocumentNode` JSON AST or `TypedDocumentString<TResult, TVariables>`)
//! - `gql.ts`: overloaded `graphql(source: "...")` function and `documents` registry map
//! - `fragment-masking.ts`: `FragmentType`, `useFragment`, `makeFragmentData`, `isFragmentReady`
//! - `index.ts`: barrel re-exports

use crate::ast::{Definition, Document, FragmentDefinition};
use crate::config::{CodegenConfig, DocumentMode, InlineFragmentTypes};
use crate::extract::ExtractionWarning;
use crate::naming::{fragment_variable_name, operation_variable_name};
use crate::operations::operations_plugin_for_preset;
use crate::schema::Schema;
use crate::typed_document_node::{
    emit_fragment_doc, emit_operation_doc, FragmentDepGraph, TYPED_DOCUMENT_STRING_CLASS,
};
use crate::validate::validate_documents;
use crate::{assemble, CodegenError, PluginOutput, Source};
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

    for item in crate::extract_and_parse_sources_parallel(&sorted)? {
        warnings.extend(item.warnings);
        for (raw_sdl, document) in item.docs {
            loaded.push(LoadedSource { raw_sdl, document });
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
                    first_var = Some(fragment_var_name(&f.name, &effective_cfg));
                    break;
                }
                Definition::Operation(op) => {
                    if let Some(name) = &op.name {
                        first_var = Some(operation_var_name(name, &effective_cfg));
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

fn fragment_var_name(name: &str, cfg: &CodegenConfig) -> String {
    fragment_variable_name(cfg, name)
}

fn operation_var_name(name: &str, cfg: &CodegenConfig) -> String {
    operation_variable_name(cfg, name)
}

fn emit_graphql_ts(
    schema: &Schema,
    docs: &[Document],
    cfg: &CodegenConfig,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
) -> Result<String, CodegenError> {
    let ops_out = operations_plugin_for_preset(schema, docs, &[], cfg)?;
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
    let graph = FragmentDepGraph::build(fragment_order, fragments_by_name);
    let topo_frags = graph.overall_order();
    let mut frag_decls = Vec::new();
    for frag_name in &topo_frags {
        if let Some(frag) = fragments_by_name.get(frag_name) {
            frag_decls.push(emit_fragment_doc(
                frag,
                &graph,
                fragments_by_name,
                fragment_order,
                cfg,
            ));
        }
    }
    // Upstream `typed-document-node` always emits the (possibly empty) fragments chunk first,
    // so documents without fragments get an extra blank line before the operation documents.
    tdn_parts.push(frag_decls.join("\n"));

    for doc in docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                let decl =
                    emit_operation_doc(op, &graph, fragments_by_name, fragment_order, cfg, true);
                if !decl.is_empty() {
                    tdn_parts.push(decl);
                }
            }
        }
    }

    let add_out = PluginOutput {
        prepend: vec!["/* eslint-disable */".to_string()],
        content: String::new(),
        append: Vec::new(),
    };
    let tdn_out = PluginOutput {
        prepend: tdn_prepend,
        content: tdn_parts.join("\n"),
        append: Vec::new(),
    };
    Ok(assemble(&[add_out, ops_out, tdn_out]))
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
