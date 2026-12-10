//! Clean-room Rust emitter matching `@graphql-codegen/client-preset@7.0.1`.
//!
//! Emits the standard 4-file `client-preset` directory:
//! - `graphql.ts`: operation/fragment types (with fragment masking) + typed document wrappers
//!   (`TypedDocumentNode` JSON AST or `TypedDocumentString<TResult, TVariables>`)
//! - `gql.ts`: overloaded `graphql(source: "...")` function and `documents` registry map
//! - `fragment-masking.ts`: `FragmentType`, `useFragment`, `makeFragmentData`, `isFragmentReady`
//! - `index.ts`: barrel re-exports

use crate::ast::{
    print_executable_document, Argument, Definition, Directive, Document, Field,
    FragmentDefinition, FragmentSpread, InlineFragment, OperationDefinition, OperationKind,
    Selection, SelectionSet,
};
use crate::cache::{sha1_hex, sha256_hex};
use crate::config::{CodegenConfig, DocumentMode, InlineFragmentTypes};
use crate::extract::ExtractionWarning;
use crate::naming::{fragment_variable_name, operation_variable_name};
use crate::operations::operations_plugin_for_preset;
use crate::schema::Schema;
use crate::typed_document_node::{
    build_operation_document_ast, emit_fragment_doc, emit_operation_doc_with_meta,
    FragmentDepGraph, OperationMetaOptions, TYPED_DOCUMENT_STRING_CLASS,
};
use crate::validate::{validate_sourced_documents, SourcedDocument, ValidationOptions};
use crate::{assemble, CodegenError, PluginOutput, Source};
use std::collections::{BTreeMap, BTreeSet, HashMap, HashSet};

/// Mode for `client-preset` persisted documents (`presetConfig.persistedDocuments.mode`).
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum PersistedDocumentsMode {
    /// Keep the full document alongside `__meta__: { hash }` (default).
    #[default]
    EmbedHashInDocument,
    /// Replace the document AST/string with `{ "__meta__": { hash } }`.
    ReplaceDocumentWithHash,
}

/// Configuration for `presetConfig.persistedDocuments` matching `@graphql-codegen/client-preset@7.0.1`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct PersistedDocumentsConfig {
    /// Property name on `__meta__` (default: `"hash"`).
    pub hash_property_name: String,
    /// Whether to keep definitions or replace with hash only.
    pub mode: PersistedDocumentsMode,
    /// Hash algorithm (`"sha256"` default, or `"sha1"`).
    pub hash_algorithm: String,
}

impl Default for PersistedDocumentsConfig {
    fn default() -> Self {
        Self {
            hash_property_name: "hash".to_string(),
            mode: PersistedDocumentsMode::EmbedHashInDocument,
            hash_algorithm: "sha256".to_string(),
        }
    }
}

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
    /// Optional persisted documents manifest (`persisted-documents.json`) & hash metadata.
    pub persisted_documents: Option<PersistedDocumentsConfig>,
}

impl Default for ClientPresetConfig {
    fn default() -> Self {
        ClientPresetConfig {
            gql_tag_name: "graphql".to_string(),
            fragment_masking: true,
            unmask_function_name: "useFragment".to_string(),
            skip_index_file: false,
            import_extension: String::new(),
            persisted_documents: None,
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

pub(crate) struct LoadedSource {
    pub(crate) source_name: String,
    pub(crate) raw_sdl: String,
    pub(crate) document: Document,
}

struct SourceWithOps {
    raw_sdl: String,
    first_var_name: String,
}

/// Insertion-ordered map matching JavaScript `Map` insertion order for `persisted-documents.json`.
#[derive(Default)]
struct PersistedManifest {
    order: Vec<String>,
    entries: HashMap<String, String>,
}

impl PersistedManifest {
    fn insert(&mut self, hash: String, doc: String) {
        if !self.entries.contains_key(&hash) {
            self.order.push(hash.clone());
        }
        self.entries.insert(hash, doc);
    }

    fn to_json_pretty(&self) -> String {
        if self.order.is_empty() {
            return "{}".to_string();
        }
        let mut out = String::from("{\n");
        for (i, hash) in self.order.iter().enumerate() {
            if let Some(doc) = self.entries.get(hash) {
                let k = serde_json::to_string(hash).unwrap_or_else(|_| "\"\"".to_string());
                let v = serde_json::to_string(doc).unwrap_or_else(|_| "\"\"".to_string());
                out.push_str(&format!("  {k}: {v}"));
                if i + 1 < self.order.len() {
                    out.push(',');
                }
                out.push('\n');
            }
        }
        out.push('}');
        out
    }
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

    let mut effective_preset = preset.clone();
    if effective_preset.import_extension.is_empty() {
        if let Some(ext) = &config.import_extension {
            effective_preset.import_extension = ext.clone();
        }
    }

    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));

    let mut warnings = Vec::new();
    let mut loaded: Vec<LoadedSource> = Vec::new();

    for item in crate::extract_and_parse_sources_parallel(&sorted)? {
        warnings.extend(item.warnings);
        for (raw_sdl, document) in item.docs {
            loaded.push(LoadedSource {
                source_name: item.source_name.clone(),
                raw_sdl,
                document,
            });
        }
    }

    generate_client_preset_from_loaded(schema, loaded, warnings, config, preset)
}

pub(crate) fn generate_client_preset_from_loaded(
    schema: &Schema,
    loaded: Vec<LoadedSource>,
    warnings: Vec<ExtractionWarning>,
    config: &CodegenConfig,
    preset: &ClientPresetConfig,
) -> Result<ClientPresetOutput, CodegenError> {
    config.validate()?;

    let mut effective_preset = preset.clone();
    if effective_preset.import_extension.is_empty() {
        if let Some(ext) = &config.import_extension {
            effective_preset.import_extension = ext.clone();
        }
    }

    let docs: Vec<Document> = loaded.iter().map(|l| l.document.clone()).collect();
    if !loaded.is_empty() {
        let sourced: Vec<SourcedDocument<'_>> = loaded
            .iter()
            .map(|l| SourcedDocument {
                source_name: l.source_name.as_str(),
                document: &l.document,
            })
            .collect();
        let val_opts = ValidationOptions::for_codegen(config.skip_documents_validation.as_ref());
        validate_sourced_documents(schema, &sourced, &val_opts).into_codegen_result()?;
    }

    let mut effective_cfg = config.clone();
    if effective_preset.fragment_masking {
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

    let mut persisted_manifest = PersistedManifest::default();
    let graphql_ts = emit_graphql_ts(
        schema,
        &docs,
        &effective_cfg,
        &effective_preset,
        &fragments_by_name,
        &fragment_order,
        &mut persisted_manifest,
    )?;
    let gql_ts = emit_gql_ts(&sources_with_ops, &effective_cfg, &effective_preset);

    let mut files = BTreeMap::new();
    files.insert("graphql.ts".to_string(), graphql_ts);
    files.insert("gql.ts".to_string(), gql_ts);

    if effective_preset.persisted_documents.is_some() {
        files.insert(
            "persisted-documents.json".to_string(),
            persisted_manifest.to_json_pretty(),
        );
    }

    let mut reexports: Vec<&str> = vec!["gql"];
    if effective_preset.fragment_masking {
        reexports.push("fragment-masking");
        let fm_ts = emit_fragment_masking_ts(&effective_cfg, &effective_preset);
        files.insert("fragment-masking.ts".to_string(), fm_ts);
    }

    if !effective_preset.skip_index_file {
        reexports.sort();
        let mut idx = String::from("/* eslint-disable */\n");
        for (i, module_name) in reexports.iter().enumerate() {
            if i > 0 {
                idx.push('\n');
            }
            idx.push_str(&format!(
                "export * from \"./{module_name}{}\";",
                effective_preset.import_extension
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
    preset: &ClientPresetConfig,
    fragments_by_name: &HashMap<String, &FragmentDefinition>,
    fragment_order: &[String],
    persisted_manifest: &mut PersistedManifest,
) -> Result<String, CodegenError> {
    let ops_out = operations_plugin_for_preset(schema, docs, &[], cfg)?;
    let is_string_mode = cfg.document_mode == Some(DocumentMode::String);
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
                let decl = if let Some(pd) = &preset.persisted_documents {
                    if op.name.is_some() {
                        let op_doc = build_operation_document_ast(
                            op,
                            &graph,
                            fragments_by_name,
                            fragment_order,
                            cfg,
                        );
                        let normalized = normalize_and_print_document_node(&op_doc);
                        let hash = generate_document_hash(&normalized, &pd.hash_algorithm)?;
                        persisted_manifest.insert(hash.clone(), normalized);
                        emit_operation_doc_with_meta(
                            op,
                            &graph,
                            fragments_by_name,
                            fragment_order,
                            cfg,
                            &OperationMetaOptions {
                                include_deferred_meta: true,
                                persisted_hash: Some((&pd.hash_property_name, &hash)),
                                omit_definitions: pd.mode
                                    == PersistedDocumentsMode::ReplaceDocumentWithHash,
                            },
                        )
                    } else {
                        String::new()
                    }
                } else {
                    emit_operation_doc_with_meta(
                        op,
                        &graph,
                        fragments_by_name,
                        fragment_order,
                        cfg,
                        &OperationMetaOptions {
                            include_deferred_meta: true,
                            persisted_hash: None,
                            omit_definitions: false,
                        },
                    )
                };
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

// ---------------------------------------------------------------------------------------------
// Persisted document normalization & hashing (exact port of `@graphql-codegen/client-preset`
// `persisted-documents.js` + `@graphql-tools/documents` `printExecutableGraphQLDocument`).
// ---------------------------------------------------------------------------------------------

/// Generates a persisted-document hash matching upstream `generateDocumentHash()`.
pub fn generate_document_hash(operation: &str, algorithm: &str) -> Result<String, CodegenError> {
    match algorithm {
        "sha256" => Ok(format!("sha256:{}", sha256_hex(operation.as_bytes()))),
        "sha1" => Ok(sha1_hex(operation.as_bytes())),
        other => Err(CodegenError::Config(format!(
            "unsupported persistedDocuments.hashAlgorithm \"{other}\" (supported: \"sha256\", \"sha1\")"
        ))),
    }
}

/// Generates a deterministic Apollo/Relay-compatible Automatic Persisted Queries (APQ)
/// `hash -> canonical printed executable document` manifest from GraphQL document sources
/// (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`).
///
/// When `schema` is provided, executable documents are validated against the schema first
/// (honoring `config.skip_documents_validation`). Each operation is paired with all of its
/// transitively referenced fragments, normalized via [`normalize_and_print_document_node`],
/// and hashed deterministically using `sha256` or `sha1`.
pub fn generate_persisted_query_manifest(
    schema: Option<&Schema>,
    sources: &[Source],
    config: &CodegenConfig,
    algorithm: &str,
    raw_hash: bool,
) -> Result<BTreeMap<String, String>, CodegenError> {
    if !matches!(algorithm, "sha256" | "sha1") {
        return Err(CodegenError::Config(format!(
            "unsupported hash algorithm \"{algorithm}\" (supported: \"sha256\", \"sha1\")"
        )));
    }
    config.validate()?;

    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));

    let mut loaded: Vec<(String, Document)> = Vec::new();
    for item in crate::extract_and_parse_sources_parallel(&sorted)? {
        for (_, doc) in item.docs {
            loaded.push((item.source_name.clone(), doc));
        }
    }

    if let Some(s) = schema {
        if !loaded.is_empty() {
            let sourced: Vec<SourcedDocument<'_>> = loaded
                .iter()
                .map(|(name, doc)| SourcedDocument {
                    source_name: name.as_str(),
                    document: doc,
                })
                .collect();
            let val_opts =
                ValidationOptions::for_codegen(config.skip_documents_validation.as_ref());
            validate_sourced_documents(s, &sourced, &val_opts).into_codegen_result()?;
        }
    }

    let docs: Vec<Document> = loaded.into_iter().map(|(_, d)| d).collect();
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

    let graph = FragmentDepGraph::build(&fragment_order, &fragments_by_name);
    let mut manifest = BTreeMap::new();
    for doc in &docs {
        for def in &doc.definitions {
            if let Definition::Operation(op) = def {
                let op_doc = build_operation_document_ast(
                    op,
                    &graph,
                    &fragments_by_name,
                    &fragment_order,
                    config,
                );
                let normalized = normalize_and_print_document_node(&op_doc);
                let hash = if raw_hash {
                    match algorithm {
                        "sha256" => sha256_hex(normalized.as_bytes()),
                        "sha1" => sha1_hex(normalized.as_bytes()),
                        other => {
                            return Err(CodegenError::Config(format!(
                                "unsupported hash algorithm \"{other}\" (supported: \"sha256\", \"sha1\")"
                            )))
                        }
                    }
                } else {
                    generate_document_hash(&normalized, algorithm)?
                };
                manifest.insert(hash, normalized);
            }
        }
    }
    Ok(manifest)
}

/// Normalizes and prints an executable document matching upstream
/// `@graphql-codegen/client-preset` `normalizeAndPrintDocumentNode()` +
/// `@graphql-tools/documents` `printExecutableGraphQLDocument()`.
pub fn normalize_and_print_document_node(doc: &Document) -> String {
    let sanitized = sanitize_client_directives(doc);
    let sorted = sort_executable_document(&sanitized);
    let printed = print_executable_document(&sorted);
    normalize_whitespace(&printed)
}

fn normalize_whitespace(s: &str) -> String {
    s.split_whitespace().collect::<Vec<_>>().join(" ")
}

fn has_directive(directives: &[Directive], name: &str) -> bool {
    directives.iter().any(|d| d.name == name)
}

fn strip_connection_directives(directives: &[Directive]) -> Vec<Directive> {
    directives
        .iter()
        .filter(|d| d.name != "connection")
        .cloned()
        .collect()
}

fn sanitize_selection_set(set: &SelectionSet) -> SelectionSet {
    let mut selections = Vec::with_capacity(set.selections.len());
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                if has_directive(&f.directives, "client") {
                    continue;
                }
                selections.push(Selection::Field(Field {
                    alias: f.alias.clone(),
                    name: f.name.clone(),
                    arguments: f.arguments.clone(),
                    directives: strip_connection_directives(&f.directives),
                    selection_set: f.selection_set.as_ref().map(sanitize_selection_set),
                    span: f.span,
                }));
            }
            Selection::FragmentSpread(s) => {
                if has_directive(&s.directives, "client") {
                    continue;
                }
                selections.push(Selection::FragmentSpread(FragmentSpread {
                    name: s.name.clone(),
                    directives: strip_connection_directives(&s.directives),
                    span: s.span,
                }));
            }
            Selection::InlineFragment(i) => {
                if has_directive(&i.directives, "client") {
                    continue;
                }
                selections.push(Selection::InlineFragment(InlineFragment {
                    type_condition: i.type_condition.clone(),
                    directives: strip_connection_directives(&i.directives),
                    selection_set: sanitize_selection_set(&i.selection_set),
                    span: i.span,
                    type_condition_span: i.type_condition_span,
                }));
            }
        }
    }
    SelectionSet { selections }
}

fn sanitize_client_directives(doc: &Document) -> Document {
    let definitions = doc
        .definitions
        .iter()
        .map(|def| match def {
            Definition::Operation(op) => Definition::Operation(OperationDefinition {
                kind: op.kind,
                name: op.name.clone(),
                variable_definitions: op
                    .variable_definitions
                    .iter()
                    .map(|v| {
                        let mut v2 = v.clone();
                        v2.directives = strip_connection_directives(&v.directives);
                        v2
                    })
                    .collect(),
                directives: strip_connection_directives(&op.directives),
                selection_set: sanitize_selection_set(&op.selection_set),
                span: op.span,
            }),
            Definition::Fragment(f) => Definition::Fragment(FragmentDefinition {
                name: f.name.clone(),
                type_condition: f.type_condition.clone(),
                directives: strip_connection_directives(&f.directives),
                selection_set: sanitize_selection_set(&f.selection_set),
                span: f.span,
                type_condition_span: f.type_condition_span,
            }),
            other => other.clone(),
        })
        .collect();
    Document { definitions }
}

fn sort_directive_args(d: &Directive) -> Directive {
    let mut args: Vec<(usize, Argument)> = d.arguments.iter().cloned().enumerate().collect();
    args.sort_by(|(ia, a), (ib, b)| a.name.cmp(&b.name).then_with(|| ia.cmp(ib)));
    Directive {
        name: d.name.clone(),
        arguments: args.into_iter().map(|(_, a)| a).collect(),
    }
}

fn sort_directives(directives: &[Directive]) -> Vec<Directive> {
    let mut items: Vec<(usize, Directive)> = directives
        .iter()
        .map(sort_directive_args)
        .enumerate()
        .collect();
    items.sort_by(|(ia, a), (ib, b)| a.name.cmp(&b.name).then_with(|| ia.cmp(ib)));
    items.into_iter().map(|(_, d)| d).collect()
}

fn collect_mutation_ignored_fragments(set: &SelectionSet, out: &mut BTreeSet<String>) {
    for sel in &set.selections {
        match sel {
            Selection::FragmentSpread(s) => {
                out.insert(s.name.clone());
            }
            Selection::InlineFragment(i) => {
                collect_mutation_ignored_fragments(&i.selection_set, out);
            }
            Selection::Field(_) => {}
        }
    }
}

fn sort_selection_key(sel: &Selection) -> String {
    match sel {
        Selection::Field(f) => format!("0{}", f.name),
        Selection::FragmentSpread(s) => format!("1{}", s.name),
        Selection::InlineFragment(i) => {
            let tc = i.type_condition.as_deref().unwrap_or("");
            let sub = sort_selection_set(&i.selection_set, false);
            let dummy = OperationDefinition {
                kind: OperationKind::Query,
                name: None,
                variable_definitions: Vec::new(),
                directives: Vec::new(),
                selection_set: sub,
                span: crate::ast::Span::default(),
            };
            let printed = crate::ast::print_operation(&dummy);
            // Strip outer `{` and `}` so we print just the sorted selections joined by space,
            // matching `buildInlineFragmentSelectionSetKey`.
            let inner = printed
                .strip_prefix('{')
                .and_then(|s| s.strip_suffix('}'))
                .unwrap_or(&printed);
            format!("2{tc}{}", normalize_whitespace(inner))
        }
    }
}

fn sort_selection_set(set: &SelectionSet, preserve_order: bool) -> SelectionSet {
    let mapped: Vec<Selection> = set
        .selections
        .iter()
        .map(|sel| match sel {
            Selection::Field(f) => Selection::Field(Field {
                alias: f.alias.clone(),
                name: f.name.clone(),
                arguments: f.arguments.clone(),
                directives: f.directives.iter().map(sort_directive_args).collect(),
                selection_set: f
                    .selection_set
                    .as_ref()
                    .map(|sub| sort_selection_set(sub, false)),
                span: f.span,
            }),
            Selection::FragmentSpread(s) => Selection::FragmentSpread(FragmentSpread {
                name: s.name.clone(),
                directives: sort_directives(&s.directives),
                span: s.span,
            }),
            Selection::InlineFragment(i) => Selection::InlineFragment(InlineFragment {
                type_condition: i.type_condition.clone(),
                directives: if preserve_order {
                    i.directives.iter().map(sort_directive_args).collect()
                } else {
                    sort_directives(&i.directives)
                },
                selection_set: sort_selection_set(&i.selection_set, preserve_order),
                span: i.span,
                type_condition_span: i.type_condition_span,
            }),
        })
        .collect();

    if preserve_order {
        return SelectionSet { selections: mapped };
    }

    let mut keyed: Vec<(usize, String, Selection)> = mapped
        .into_iter()
        .enumerate()
        .map(|(idx, sel)| {
            let key = sort_selection_key(&sel);
            (idx, key, sel)
        })
        .collect();
    keyed.sort_by(|(ia, ka, _), (ib, kb, _)| ka.cmp(kb).then_with(|| ia.cmp(ib)));
    SelectionSet {
        selections: keyed.into_iter().map(|(_, _, s)| s).collect(),
    }
}

fn sort_executable_document(doc: &Document) -> Document {
    // First collect mutation root ignored fragments in original order.
    let mut ignored_fragments: BTreeSet<String> = BTreeSet::new();
    for def in &doc.definitions {
        if let Definition::Operation(op) = def {
            if op.kind == OperationKind::Mutation {
                collect_mutation_ignored_fragments(&op.selection_set, &mut ignored_fragments);
            }
        }
    }

    // Sort top-level definitions by (kind_str, name, original_index) matching `sortExecutableNodes`.
    fn def_kind(d: &Definition) -> &'static str {
        match d {
            Definition::Fragment(_) => "FragmentDefinition",
            Definition::Operation(_) => "OperationDefinition",
            _ => "Other",
        }
    }
    fn def_name(d: &Definition) -> Option<&str> {
        match d {
            Definition::Fragment(f) => Some(f.name.as_str()),
            Definition::Operation(op) => op.name.as_deref(),
            _ => None,
        }
    }
    let mut indexed_defs: Vec<(usize, Definition)> =
        doc.definitions.iter().cloned().enumerate().collect();
    indexed_defs.sort_by(|(ia, a), (ib, b)| {
        let kind_cmp = def_kind(a).cmp(def_kind(b));
        if kind_cmp != std::cmp::Ordering::Equal {
            return kind_cmp;
        }
        let name_cmp = match (def_name(a), def_name(b)) {
            (None, None) => std::cmp::Ordering::Equal,
            (None, Some(_)) => std::cmp::Ordering::Greater,
            (Some(_), None) => std::cmp::Ordering::Less,
            (Some(na), Some(nb)) => na.cmp(nb),
        };
        if name_cmp != std::cmp::Ordering::Equal {
            return name_cmp;
        }
        ia.cmp(ib)
    });

    let definitions = indexed_defs
        .into_iter()
        .map(|(_, def)| match def {
            Definition::Operation(op) => {
                let mut vars: Vec<(usize, crate::ast::VariableDefinition)> =
                    op.variable_definitions.into_iter().enumerate().collect();
                vars.sort_by(|(ia, a), (ib, b)| a.name.cmp(&b.name).then_with(|| ia.cmp(ib)));
                let is_mutation = op.kind == OperationKind::Mutation;
                Definition::Operation(OperationDefinition {
                    kind: op.kind,
                    name: op.name,
                    variable_definitions: vars
                        .into_iter()
                        .map(|(_, mut v)| {
                            v.directives = v.directives.iter().map(sort_directive_args).collect();
                            v
                        })
                        .collect(),
                    directives: op.directives.iter().map(sort_directive_args).collect(),
                    selection_set: sort_selection_set(&op.selection_set, is_mutation),
                    span: op.span,
                })
            }
            Definition::Fragment(f) => {
                let preserve = ignored_fragments.contains(&f.name);
                Definition::Fragment(FragmentDefinition {
                    name: f.name,
                    type_condition: f.type_condition,
                    directives: if preserve {
                        f.directives.iter().map(sort_directive_args).collect()
                    } else {
                        sort_directives(&f.directives)
                    },
                    selection_set: sort_selection_set(&f.selection_set, preserve),
                    span: f.span,
                    type_condition_span: f.type_condition_span,
                })
            }
            other => other,
        })
        .collect();

    Document { definitions }
}

fn emit_gql_ts(
    sources: &[SourceWithOps],
    cfg: &CodegenConfig,
    preset: &ClientPresetConfig,
) -> String {
    let tag = &preset.gql_tag_name;
    let ext = &preset.import_extension;
    let is_string = cfg.document_mode == Some(DocumentMode::String);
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
    let is_string = cfg.document_mode == Some(DocumentMode::String);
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
