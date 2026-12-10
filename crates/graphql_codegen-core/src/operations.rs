//! Port of the `@graphql-codegen/typescript-operations` plugin (v7, standalone mode with the
//! default `inlineFragmentTypes: 'inline'` / pre-resolved types).
//!
//! The selection-set algorithm follows visitor-plugin-common `SelectionSetToObject` step by
//! step (type maps, conditional/incremental selections, fragment spread usages, selection set
//! merging and the per-selection-set type cache) so that the emitted result types are
//! byte-identical to upstream, including its ordering quirks.

use crate::ast::{
    print_directive, Definition, Directive, Document, Field, FragmentDefinition, FragmentSpread,
    OperationDefinition, Selection, SelectionSet, Type, VariableDefinition,
};
use crate::config::{scalar_table_parsed, CodegenConfig, InlineFragmentTypes, ParsedScalarRow};
use crate::emit::{indent, node_comment, Decl};
use crate::mappers::{build_type_import, get_enums_imports, parse_enum_values, ParsedEnumValue};
use crate::naming::{
    convert_enum_type_name, convert_name_with_opts, convert_type_name, fragment_type_suffix,
    operation_type_suffix,
};
use crate::schema::{InputValue, NamedType, Schema, TypeDef, BUILT_IN_SCALARS};
use crate::typescript::{
    const_object_enum, native_enum, numeric_enum, string_literal_enum_with_map,
};
use crate::{CodegenError, PluginOutput};
use std::cell::{Cell, RefCell};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::rc::Rc;

/// Upper bound on selection-set processing steps (guards against exponential documents).
pub const WORK_BUDGET: u64 = 20_000_000;

fn nullable_suffix(pattern: &str) -> String {
    pattern.replacen('T', "", 1)
}

fn build_fragment_type_name(
    cfg: &CodegenConfig,
    name: &str,
    suffix: &str,
    type_name: Option<&str>,
) -> String {
    let fragment_suffix = match (type_name, suffix.is_empty()) {
        (Some(tn), false) => format!("_{tn}_{suffix}"),
        (Some(tn), true) => format!("_{tn}"),
        (None, _) => suffix.to_string(),
    };
    convert_name_with_opts(cfg, name, "", &fragment_suffix, true, true)
}

// ---------------------------------------------------------------------------------------------
// Selection model
// ---------------------------------------------------------------------------------------------

#[derive(Clone)]
enum SelSet<'a> {
    Ast(&'a SelectionSet),
    Merged(Rc<Vec<Sel<'a>>>),
}

impl<'a> SelSet<'a> {
    fn loc(&self) -> Option<usize> {
        match self {
            SelSet::Ast(s) => Some(*s as *const SelectionSet as usize),
            SelSet::Merged(_) => None,
        }
    }

    fn items(&self) -> Vec<Sel<'a>> {
        match self {
            SelSet::Ast(s) => s.selections.iter().map(Sel::from_ast).collect(),
            SelSet::Merged(v) => v.as_ref().clone(),
        }
    }
}

#[derive(Clone)]
struct FieldSel<'a> {
    field: &'a Field,
    selection_set: Option<SelSet<'a>>,
    fragment_directives: Rc<Vec<&'a Directive>>,
}

#[derive(Clone)]
struct InlineSel<'a> {
    type_condition: Option<&'a str>,
    directives: Rc<Vec<&'a Directive>>,
    selections: SelSet<'a>,
}

#[derive(Clone)]
enum Sel<'a> {
    Field(FieldSel<'a>),
    Inline(InlineSel<'a>),
    Spread(&'a FragmentSpread),
}

impl<'a> Sel<'a> {
    fn from_ast(sel: &'a Selection) -> Sel<'a> {
        match sel {
            Selection::Field(f) => Sel::Field(FieldSel {
                field: f,
                selection_set: f.selection_set.as_ref().map(SelSet::Ast),
                fragment_directives: Rc::new(Vec::new()),
            }),
            Selection::InlineFragment(i) => Sel::Inline(InlineSel {
                type_condition: i.type_condition.as_deref(),
                directives: Rc::new(i.directives.iter().collect()),
                selections: SelSet::Ast(&i.selection_set),
            }),
            Selection::FragmentSpread(s) => Sel::Spread(s),
        }
    }
}

struct Usage<'a> {
    type_name: String,
    on_type: &'a str,
    selection_nodes: Vec<Sel<'a>>,
    fragment_directives: Vec<&'a Directive>,
}

#[derive(Clone)]
enum Node<'a> {
    Field(FieldSel<'a>),
    Directive(&'a Directive),
    Usage(Rc<Usage<'a>>),
}

impl Node<'_> {
    /// `'fragmentDirectives' in node`: every node except bare directive nodes.
    fn has_fragment_directives_prop(&self) -> bool {
        !matches!(self, Node::Directive(_))
    }

    fn fragment_directives(&self) -> &[&Directive] {
        match self {
            Node::Field(f) => &f.fragment_directives,
            Node::Usage(u) => &u.fragment_directives,
            Node::Directive(_) => &[],
        }
    }
}

/// Insertion-ordered map with JS `Map#set` semantics (update keeps position).
#[derive(Default)]
struct OrderedMap<K, V> {
    keys: Vec<K>,
    values: HashMap<K, V>,
}

impl<K: std::hash::Hash + Eq + Clone, V> OrderedMap<K, V> {
    fn new() -> Self {
        OrderedMap {
            keys: Vec::new(),
            values: HashMap::new(),
        }
    }

    fn entry_or_default(&mut self, key: K) -> &mut V
    where
        V: Default,
    {
        if !self.values.contains_key(&key) {
            self.keys.push(key.clone());
        }
        self.values.entry(key).or_default()
    }

    fn set(&mut self, key: K, value: V) {
        if !self.values.contains_key(&key) {
            self.keys.push(key.clone());
        }
        self.values.insert(key, value);
    }

    fn get(&self, key: &K) -> Option<&V> {
        self.values.get(key)
    }

    fn get_mut(&mut self, key: &K) -> Option<&mut V> {
        self.values.get_mut(key)
    }

    fn iter(&self) -> impl Iterator<Item = (&K, &V)> {
        self.keys
            .iter()
            .filter_map(move |k| self.values.get(k).map(|v| (k, v)))
    }

    fn len(&self) -> usize {
        self.keys.len()
    }

    fn is_empty(&self) -> bool {
        self.keys.is_empty()
    }
}

type TypeMap<'a> = OrderedMap<&'a str, Vec<Node<'a>>>;

fn append<'a>(types: &mut TypeMap<'a>, type_name: &'a str, nodes: Option<&[Node<'a>]>) {
    let entry = types.entry_or_default(type_name);
    if let Some(nodes) = nodes {
        entry.extend(nodes.iter().cloned());
    }
}

fn has_conditional(directives: &[&Directive]) -> bool {
    directives
        .iter()
        .any(|d| d.name == "skip" || d.name == "include")
}

fn has_conditional_ast(directives: &[Directive]) -> bool {
    directives
        .iter()
        .any(|d| d.name == "skip" || d.name == "include")
}

fn has_incremental(directives: &[&Directive]) -> bool {
    directives.iter().any(|d| d.name == "defer")
}

/// `printTypeScriptMaybeType`.
fn maybe(ty: String, suffix: &str) -> String {
    if ty == "any" || ty == "unknown" || ty.ends_with(suffix) {
        ty
    } else {
        ty + suffix
    }
}

/// `wrapTypeWithModifiers` with configurable `maybeValue` and `Array<T>` / `ReadonlyArray<T>`.
fn wrap_output(base: String, ty: &Type, immutable: bool, output_suffix: &str) -> String {
    enum M {
        Opt,
        Arr,
    }
    let list_wrapper = if immutable { "ReadonlyArray" } else { "Array" };
    let mut modifiers = Vec::new();
    let mut current = ty;
    loop {
        if let Type::NonNull(inner) = current {
            current = inner;
        } else {
            modifiers.push(M::Opt);
        }
        if let Type::List(inner) = current {
            modifiers.push(M::Arr);
            current = inner;
        } else {
            break;
        }
    }
    let mut result = base;
    for m in modifiers.iter().rev() {
        result = match m {
            M::Opt => maybe(result, output_suffix),
            M::Arr => format!("{list_wrapper}<{result}>"),
        };
    }
    result
}

fn format_union(members: &[String]) -> String {
    if members.len() > 1 {
        let inner: Vec<String> = members.iter().map(|m| m.replace('\n', "\n  ")).collect();
        format!("\n  | {}\n", inner.join("\n  | "))
    } else {
        members.join(" | ")
    }
}

#[derive(Clone)]
struct DependentType {
    name: String,
    content: String,
}

struct SelectionSetResult {
    merged_type_string: String,
    dependent_types: Vec<DependentType>,
}

type TypeInfoField = (String, String);
type SelectionSetParts = (Option<TypeInfoField>, Vec<String>, Vec<DependentType>);
type GroupedSelections = (OrderedMap<String, Vec<Entry>>, bool, Vec<DependentType>);
type MergedGroupEntry = (Vec<String>, Vec<TypeInfoField>);

fn sha256_base64_ident(input: &str) -> String {
    const TABLE: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let digest = crate::cache::sha256_bytes(input.as_bytes());
    let mut out = String::with_capacity(44);
    for chunk in digest.chunks(3) {
        let b0 = *chunk.first().unwrap_or(&0) as u32;
        let b1 = *chunk.get(1).unwrap_or(&0) as u32;
        let b2 = *chunk.get(2).unwrap_or(&0) as u32;
        let n = (b0 << 16) | (b1 << 8) | b2;
        let idx = [
            ((n >> 18) & 0x3f) as usize,
            ((n >> 12) & 0x3f) as usize,
            ((n >> 6) & 0x3f) as usize,
            (n & 0x3f) as usize,
        ];
        let count = match chunk.len() {
            1 => 2,
            2 => 3,
            _ => 4,
        };
        for &i in idx.iter().take(count) {
            if let Some(&ch) = TABLE.get(i) {
                if ch != b'+' && ch != b'/' {
                    out.push(ch as char);
                }
            }
        }
    }
    out
}

fn selection_set_string_from_pieces(pieces: &[String]) -> Option<String> {
    match pieces.len() {
        0 => None,
        1 => pieces.first().cloned(),
        _ => Some(format!("(\n  {}\n)", pieces.join("\n  & "))),
    }
}

fn exact_transformer(block: String) -> String {
    if block == "{}" {
        "Exact<{ [key: string]: never; }>".to_string()
    } else {
        format!("Exact<{block}>")
    }
}

#[derive(Clone)]
enum Entry {
    Str(String),
    Union(Vec<String>),
}

impl Entry {
    fn truthy(&self) -> bool {
        match self {
            Entry::Str(s) => !s.is_empty(),
            Entry::Union(_) => true,
        }
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum UsedKind {
    Enum,
    Input,
    Scalar {
        variables: bool,
        input: bool,
        output: bool,
    },
}

struct LinkEntry<'a> {
    field: FieldSel<'a>,
    ty: &'a Type,
    selection: SelSet<'a>,
}

struct Ctx<'a> {
    schema: &'a Schema,
    cfg: &'a CodegenConfig,
    fragments: Vec<&'a FragmentDefinition>,
    scalars: HashMap<String, (String, String)>,
    scalar_rows: Vec<ParsedScalarRow>,
    enum_values: BTreeMap<String, ParsedEnumValue>,
    nullable_output: String,
    nullable_input: String,
    cache: RefCell<HashMap<(usize, String), String>>,
    seen_field_names: RefCell<HashMap<String, String>>,
    key_memo: RefCell<HashMap<usize, Rc<String>>>,
    work: Cell<u64>,
}

/// Emits the `typescript-operations` plugin output.
pub fn operations_plugin(
    schema: &Schema,
    documents: &[Document],
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    operations_plugin_with_external_fragments(schema, documents, &[], cfg)
}

/// Emits the `typescript-operations` plugin output for `documents`, allowing spreads to resolve
/// against `external_fragments` (used by `near-operation-file` preset).
pub fn operations_plugin_with_external_fragments<'a>(
    schema: &'a Schema,
    documents: &'a [Document],
    external_fragments: &[&'a FragmentDefinition],
    cfg: &'a CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    operations_plugin_impl(schema, documents, external_fragments, cfg, false)
}

/// Same as [`operations_plugin_with_external_fragments`] for outputs generated by a preset
/// (`client`, `near-operation-file`). Upstream rebuilds those schemas from the sorted SDL
/// AST, so introspection types follow graphql-js type-map discovery order instead of
/// lexicographic order.
pub(crate) fn operations_plugin_for_preset<'a>(
    schema: &'a Schema,
    documents: &'a [Document],
    external_fragments: &[&'a FragmentDefinition],
    cfg: &'a CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    operations_plugin_impl(schema, documents, external_fragments, cfg, true)
}

fn operations_plugin_impl<'a>(
    schema: &'a Schema,
    documents: &'a [Document],
    external_fragments: &[&'a FragmentDefinition],
    cfg: &'a CodegenConfig,
    preset_schema: bool,
) -> Result<PluginOutput, CodegenError> {
    let optimized_docs;
    let active_docs: &[Document] = if cfg.flatten_generated_types {
        let mut all_docs: Vec<Document> = documents.to_vec();
        if !external_fragments.is_empty() {
            all_docs.push(Document {
                definitions: external_fragments
                    .iter()
                    .map(|f| Definition::Fragment((*f).clone()))
                    .collect(),
            });
        }
        optimized_docs = crate::optimize::optimize_documents(
            schema,
            &all_docs,
            cfg.flatten_generated_types_include_fragments,
        )?;
        &optimized_docs
    } else {
        documents
    };
    let mut fragments: Vec<&FragmentDefinition> = Vec::new();
    let mut seen_fragment_names: HashSet<&str> = HashSet::new();
    let mut definitions: Vec<&Definition> = Vec::new();
    for doc in active_docs {
        for def in &doc.definitions {
            match def {
                Definition::Fragment(f) => {
                    if seen_fragment_names.insert(f.name.as_str()) {
                        fragments.push(f);
                        definitions.push(def);
                    }
                }
                Definition::Operation(_) => definitions.push(def),
                _ => {
                    return Err(CodegenError::Validation(
                        "Type system definitions are not allowed in documents.".into(),
                    ))
                }
            }
        }
    }
    if !cfg.flatten_generated_types {
        for ext in external_fragments {
            if seen_fragment_names.insert(ext.name.as_str()) {
                fragments.push(ext);
            }
        }
    }
    let scalar_rows = scalar_table_parsed(schema, cfg, true)?;
    let scalars: HashMap<String, (String, String)> = scalar_rows
        .iter()
        .map(|r| (r.name.clone(), (r.input.ty.clone(), r.output.ty.clone())))
        .collect();
    let enum_values = parse_enum_values(schema, cfg)?;
    let nullable_output = nullable_suffix(cfg.maybe_value.as_deref().unwrap_or("T | null"));
    let nullable_input = nullable_suffix(
        cfg.input_maybe_value
            .as_deref()
            .unwrap_or("T | null | undefined"),
    );
    let ctx = Ctx {
        schema,
        cfg,
        fragments,
        scalars,
        scalar_rows,
        enum_values,
        nullable_output,
        nullable_input,
        cache: RefCell::new(HashMap::new()),
        seen_field_names: RefCell::new(HashMap::new()),
        key_memo: RefCell::new(HashMap::new()),
        work: Cell::new(0),
    };

    let used = ctx.collect_used_schema_types(&definitions);

    let mut used_enum_map: BTreeMap<String, ParsedEnumValue> = BTreeMap::new();
    for (enum_name, parsed) in &ctx.enum_values {
        if matches!(used.get(enum_name.as_str()), Some(UsedKind::Enum)) {
            used_enum_map.insert(enum_name.clone(), parsed.clone());
        }
    }
    let mut prepend: Vec<String> = get_enums_imports(&used_enum_map, cfg.use_type_imports);
    prepend.extend(ctx.scalar_imports(&used));

    let render_enum =
        |t: &NamedType,
         values: &[crate::schema::EnumValue],
         mapped: Option<&BTreeMap<String, crate::config::EnumValueScalar>>| {
            match cfg.enum_type.as_deref().unwrap_or("string-literal") {
                "const" => const_object_enum(t, values, cfg, mapped),
                "native-numeric" => numeric_enum(t, values, cfg, mapped),
                "native-const" => native_enum(t, values, cfg, mapped, true),
                "native" | "native-with-string-values" => {
                    native_enum(t, values, cfg, mapped, false)
                }
                _ => string_literal_enum_with_map(t, values, cfg, mapped),
            }
        };

    let mut schema_types: Vec<String> = Vec::new();
    for t in schema.user_types() {
        match (&t.def, used.get(t.name.as_str())) {
            (TypeDef::Enum(values), Some(UsedKind::Enum)) => {
                if let Some(parsed) = ctx.enum_values.get(&t.name) {
                    if parsed.source_file.is_some() {
                        schema_types.push(format!(
                            "export {{ {} }};\n",
                            parsed.type_identifier_converted
                        ));
                        continue;
                    }
                }
                let mapped = ctx
                    .enum_values
                    .get(&t.name)
                    .and_then(|p| p.mapped_values.as_ref());
                schema_types.push(render_enum(t, values, mapped));
            }
            (TypeDef::InputObject(_), Some(UsedKind::Input)) => {
                schema_types.push(ctx.input_object(t, &used));
            }
            _ => {}
        }
    }
    // Upstream visits `printIntrospectionSchema(schema)` after the schema AST when a selection
    // uses an introspection enum (`__TypeKind`, `__DirectiveLocation`).
    let introspection_order: Vec<&str> = if preset_schema {
        crate::schema::INTROSPECTION_TYPES_DISCOVERY_ORDER.to_vec()
    } else {
        crate::schema::introspection_type_names()
    };
    for name in introspection_order {
        let Some(t) = schema.get(name) else {
            continue;
        };
        if let (TypeDef::Enum(values), Some(UsedKind::Enum)) = (&t.def, used.get(name)) {
            let mapped = ctx
                .enum_values
                .get(&t.name)
                .and_then(|p| p.mapped_values.as_ref());
            schema_types.push(render_enum(t, values, mapped));
        }
    }

    let mut defs_out: Vec<String> = Vec::new();
    let mut needs_exact = false;
    let mut unnamed_counter = 1usize;
    for def in &definitions {
        match def {
            Definition::Fragment(f) => defs_out.push(ctx.fragment(f)?),
            Definition::Operation(op) => {
                needs_exact = true;
                defs_out.push(ctx.operation(op, &mut unnamed_counter)?);
            }
            _ => {}
        }
    }

    let mut others: Vec<String> = Vec::new();
    if needs_exact {
        others.push(
            "/** Internal type. DO NOT USE DIRECTLY. */\ntype Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };"
                .to_string(),
        );
    }
    others.push(
        "/** Internal type. DO NOT USE DIRECTLY. */\nexport type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };"
            .to_string(),
    );
    let mut body: Vec<String> = schema_types;
    body.extend(defs_out);
    let content = body.join("\n");
    let mut parts = others;
    if !content.is_empty() {
        parts.push(content);
    }
    Ok(PluginOutput {
        prepend,
        content: parts.join("\n"),
        append: Vec::new(),
    })
}

impl<'a> Ctx<'a> {
    fn tick(&self, amount: u64) -> Result<(), CodegenError> {
        let next = self.work.get().saturating_add(amount);
        self.work.set(next);
        if next > WORK_BUDGET {
            return Err(CodegenError::Limit(
                "selection sets are too complex to resolve (work budget exceeded)".into(),
            ));
        }
        Ok(())
    }

    fn fragment_def(&self, name: &str) -> Option<&'a FragmentDefinition> {
        self.fragments.iter().copied().find(|f| f.name == name)
    }

    // -----------------------------------------------------------------------------------------
    // Used schema types
    // -----------------------------------------------------------------------------------------

    fn scalar_imports(&self, used: &HashMap<&'a str, UsedKind>) -> Vec<String> {
        let mut by_source: OrderedMap<String, OrderedMap<String, bool>> = OrderedMap::new();
        for row in &self.scalar_rows {
            let Some(UsedKind::Scalar {
                variables,
                input,
                output,
            }) = used.get(row.name.as_str())
            else {
                continue;
            };
            if row.input.is_external && (*input || *variables) {
                let ids = by_source.entry_or_default(row.input.source.clone());
                ids.set(row.input.import.clone(), row.input.is_default);
            }
            if row.output.is_external && *output {
                let ids = by_source.entry_or_default(row.output.source.clone());
                ids.set(row.output.import.clone(), row.output.is_default);
            }
        }
        let mut out = Vec::new();
        for (source, ids) in by_source.iter() {
            let mut named: Vec<&str> = Vec::new();
            for (ident, is_default) in ids.iter() {
                if *is_default {
                    out.push(build_type_import(
                        ident,
                        source,
                        self.cfg.use_type_imports,
                        true,
                    ));
                } else {
                    named.push(ident.as_str());
                }
            }
            if !named.is_empty() {
                out.push(build_type_import(
                    &named.join(", "),
                    source,
                    self.cfg.use_type_imports,
                    false,
                ));
            }
        }
        out
    }

    fn collect_used_schema_types(
        &self,
        definitions: &[&'a Definition],
    ) -> HashMap<&'a str, UsedKind> {
        let mut used: HashMap<&'a str, UsedKind> = HashMap::new();
        // Operations first, then fragments (upstream `documentWithAllFragments` order).
        for def in definitions {
            if let Definition::Operation(op) = def {
                for v in &op.variable_definitions {
                    let name = v.ty.named();
                    if BUILT_IN_SCALARS.contains(&name) {
                        continue;
                    }
                    self.collect_inner(name, true, &mut used);
                }
            }
        }
        for def in definitions {
            match def {
                Definition::Operation(op) => {
                    if let Some(root) = self.schema.root_type(op.kind) {
                        let mut visited_frags = HashSet::new();
                        self.collect_output(
                            root,
                            &op.selection_set,
                            &mut used,
                            &mut visited_frags,
                            0,
                        );
                    }
                }
                Definition::Fragment(f) => {
                    let mut visited_frags = HashSet::new();
                    self.collect_output(
                        &f.type_condition,
                        &f.selection_set,
                        &mut used,
                        &mut visited_frags,
                        0,
                    );
                }
                _ => {}
            }
        }
        used
    }

    fn collect_inner(
        &self,
        name: &str,
        from_variables: bool,
        used: &mut HashMap<&'a str, UsedKind>,
    ) {
        let Some(t) = self.schema.get(name) else {
            return;
        };
        let key: &'a str = self.schema_name(t);
        match &t.def {
            TypeDef::Enum(_) => {
                used.entry(key).or_insert(UsedKind::Enum);
            }
            TypeDef::Scalar => match used.get_mut(key) {
                Some(UsedKind::Scalar {
                    variables, input, ..
                }) => {
                    if from_variables {
                        *variables = true;
                    } else {
                        *input = true;
                    }
                }
                _ => {
                    used.insert(
                        key,
                        UsedKind::Scalar {
                            variables: from_variables,
                            input: !from_variables,
                            output: false,
                        },
                    );
                }
            },
            TypeDef::InputObject(input) => {
                if used.contains_key(key) {
                    return;
                }
                used.insert(key, UsedKind::Input);
                for f in &input.fields {
                    self.collect_inner(f.ty.named(), false, used);
                }
            }
            _ => {}
        }
    }

    fn schema_name(&self, t: &NamedType) -> &'a str {
        self.schema
            .get(&t.name)
            .map(|x| x.name.as_str())
            .unwrap_or("")
    }

    fn collect_output(
        &self,
        parent: &str,
        set: &'a SelectionSet,
        used: &mut HashMap<&'a str, UsedKind>,
        visited_frags: &mut HashSet<&'a str>,
        depth: usize,
    ) {
        if depth > 4 * crate::parser::MAX_DEPTH {
            return;
        }
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    let Some(fd) = self.schema.field(parent, &f.name) else {
                        continue;
                    };
                    let named = fd.ty.named();
                    if let Some(t) = self.schema.get(named) {
                        match &t.def {
                            TypeDef::Enum(_) => {
                                used.insert(self.schema_name(t), UsedKind::Enum);
                            }
                            TypeDef::Scalar => {
                                let key = self.schema_name(t);
                                match used.get_mut(key) {
                                    Some(UsedKind::Scalar { output, .. }) => *output = true,
                                    _ => {
                                        used.insert(
                                            key,
                                            UsedKind::Scalar {
                                                variables: false,
                                                input: false,
                                                output: true,
                                            },
                                        );
                                    }
                                }
                            }
                            _ => {}
                        }
                    }
                    if let Some(sub) = &f.selection_set {
                        self.collect_output(named, sub, used, visited_frags, depth + 1);
                    }
                }
                Selection::InlineFragment(i) => {
                    let tc = i.type_condition.as_deref().unwrap_or(parent);
                    self.collect_output(tc, &i.selection_set, used, visited_frags, depth + 1);
                }
                Selection::FragmentSpread(s) => {
                    if self.cfg.inline_fragment_types == InlineFragmentTypes::Inline {
                        if let Some(frag) = self.fragment_def(&s.name) {
                            if visited_frags.insert(frag.name.as_str()) {
                                self.collect_output(
                                    &frag.type_condition,
                                    &frag.selection_set,
                                    used,
                                    visited_frags,
                                    depth + 1,
                                );
                            }
                        }
                    }
                }
            }
        }
    }

    // -----------------------------------------------------------------------------------------
    // Schema types (enums + inputs used by the documents)
    // -----------------------------------------------------------------------------------------

    fn input_object(&self, t: &NamedType, used: &HashMap<&'a str, UsedKind>) -> String {
        let TypeDef::InputObject(input) = &t.def else {
            return String::new();
        };
        let dk = self.cfg.declaration_kind_normalized();
        let decl = Decl::new()
            .export(!self.cfg.no_export)
            .name(convert_type_name(self.cfg, &t.name))
            .comment(t.description.as_deref());
        let ro = if self.cfg.immutable_types {
            "readonly "
        } else {
            ""
        };
        if input.one_of {
            let names: Vec<&str> = input.fields.iter().map(|f| f.name.as_str()).collect();
            let fields: Vec<String> = input
                .fields
                .iter()
                .map(|f| {
                    let current = self.input_value_line(f, used, true);
                    let parts: Vec<String> = names
                        .iter()
                        .map(|n| {
                            if *n == f.name {
                                current.clone()
                            } else {
                                format!("{ro}{n}?: never;")
                            }
                        })
                        .collect();
                    indent(&format!("{{ {} }}", parts.join(" ")), 1)
                })
                .collect();
            let kind = if input.fields.len() == 1 {
                dk.input
            } else {
                "type"
            };
            decl.kind(kind)
                .content(format!("\n{}", fields.join("\n  |")))
                .string()
        } else {
            let block = input
                .fields
                .iter()
                .map(|f| self.input_value_line(f, used, false))
                .collect::<Vec<_>>()
                .join("\n");
            decl.kind(dk.input).block(block).string()
        }
    }

    fn used_ts_type(&self, name: &str, used: &HashMap<&'a str, UsedKind>) -> Option<String> {
        match used.get(name)? {
            UsedKind::Enum => Some(convert_enum_type_name(self.cfg, name)),
            UsedKind::Input => Some(convert_type_name(self.cfg, name)),
            UsedKind::Scalar { .. } => Some(
                self.scalars
                    .get(name)
                    .map(|(i, _)| i.clone())
                    .unwrap_or_else(|| "unknown".to_string()),
            ),
        }
    }

    fn input_value_line(
        &self,
        f: &InputValue,
        used: &HashMap<&'a str, UsedKind>,
        one_of: bool,
    ) -> String {
        // collectAndFlattenTypeNodes
        enum Flat<'t> {
            List(bool),
            Named(&'t str, bool),
        }
        fn flatten<'t>(ty: &'t Type, prev_non_null: bool, out: &mut Vec<Flat<'t>>) {
            match ty {
                Type::NonNull(inner) => flatten(inner, true, out),
                Type::List(inner) => {
                    out.push(Flat::List(prev_non_null));
                    flatten(inner, false, out);
                }
                Type::Named(n) => out.push(Flat::Named(n, prev_non_null)),
            }
        }
        let list_wrapper = if self.cfg.immutable_types {
            "ReadonlyArray"
        } else {
            "Array"
        };
        let mut nodes = Vec::new();
        flatten(&f.ty, one_of, &mut nodes);
        let mut type_part = String::new();
        for node in nodes.iter().rev() {
            match node {
                Flat::Named(name, non_null) => {
                    let Some(ts) = self.used_ts_type(name, used) else {
                        continue;
                    };
                    type_part = if self.schema.is_enum(name)
                        && self.cfg.enum_type.as_deref() == Some("native-with-string-values")
                    {
                        format!("{ts} | `${{{ts}}}`")
                    } else {
                        ts
                    };
                    if !non_null {
                        type_part = maybe(type_part, &self.nullable_input);
                    }
                }
                Flat::List(non_null) => {
                    type_part = format!("{list_wrapper}<{type_part}>");
                    if !non_null {
                        type_part = maybe(type_part, &self.nullable_input);
                    }
                }
            }
        }
        let ao = self.cfg.avoid_optionals.for_operations();
        let optional = !one_of
            && !ao.input_value
            && (!f.ty.is_non_null() || (!ao.default_value && f.default_value.is_some()));
        let ro = if self.cfg.immutable_types {
            "readonly "
        } else {
            ""
        };
        format!(
            "{}{}",
            node_comment(f.description.as_deref(), f.deprecation.as_deref()),
            indent(
                &format!(
                    "{ro}{}{}: {};",
                    f.name,
                    if optional { "?" } else { "" },
                    type_part
                ),
                1
            )
        )
    }

    // -----------------------------------------------------------------------------------------
    // Operations, fragments, variables
    // -----------------------------------------------------------------------------------------

    fn operation(
        &self,
        op: &'a OperationDefinition,
        unnamed_counter: &mut usize,
    ) -> Result<String, CodegenError> {
        let raw_name = match &op.name {
            Some(n) => n.clone(),
            None => {
                let n = format!("Unnamed_{unnamed_counter}_");
                *unnamed_counter += 1;
                n
            }
        };
        let root = self.schema.root_type(op.kind).ok_or_else(|| {
            CodegenError::Validation(format!(
                "Unable to find root schema type for operation type \"{}\"!",
                op.kind.as_str()
            ))
        })?;
        let dk = self.cfg.declaration_kind_normalized();
        let extract = self.cfg.extract_all_fields_enabled();
        let result_kind = if extract && dk.result == "interface" {
            "type"
        } else {
            dk.result
        };
        let suffix = operation_type_suffix(self.cfg, &raw_name, op.kind.pascal());
        let op_field_name = convert_name_with_opts(self.cfg, &raw_name, "", suffix, true, true);
        let result_name = convert_name_with_opts(
            self.cfg,
            &raw_name,
            "",
            &format!("{suffix}{}", self.cfg.operation_result_suffix),
            true,
            true,
        );
        let sel_res = self.transform_selection_set(
            root,
            &SelSet::Ast(&op.selection_set),
            Some(&op_field_name),
        )?;
        let should_skip_result = self.cfg.extract_all_fields_to_types_compact
            && result_name == sel_res.merged_type_string;
        let result = if should_skip_result {
            String::new()
        } else {
            Decl::new()
                .export(!self.cfg.no_export)
                .kind(result_kind)
                .name(result_name)
                .content(sel_res.merged_type_string)
                .string()
        };
        let mut vars = Decl::new()
            .export(!self.cfg.no_export)
            .kind("type")
            .name(convert_name_with_opts(
                self.cfg,
                &raw_name,
                "",
                &format!("{suffix}Variables"),
                true,
                true,
            ))
            .block_transformer(exact_transformer);
        if let Some(block) = self.variables_block(&op.variable_definitions) {
            vars = vars.block(block);
        }
        let dep_decls: Vec<String> = if extract {
            sel_res
                .dependent_types
                .into_iter()
                .map(|d| {
                    Decl::new()
                        .export(!self.cfg.no_export)
                        .kind("type")
                        .name(d.name)
                        .content(d.content)
                        .string()
                })
                .collect()
        } else {
            Vec::new()
        };
        let mut out_parts: Vec<String> = Vec::new();
        if !dep_decls.is_empty() {
            out_parts.push(dep_decls.join("\n"));
        }
        out_parts.push(vars.string());
        if !result.is_empty() {
            out_parts.push(result);
        }
        Ok(out_parts.join("\n\n"))
    }

    fn variables_block(&self, vars: &[VariableDefinition]) -> Option<String> {
        if vars.is_empty() {
            return None;
        }
        let lines: Vec<String> = vars.iter().map(|v| indent(&self.variable(v), 1)).collect();
        Some(lines.join(";\n") + ";")
    }

    fn variable(&self, v: &VariableDefinition) -> String {
        let base_name = v.ty.named();
        let base = match self.scalars.get(base_name) {
            Some((input, _)) if self.schema.is_scalar(base_name) => input.clone(),
            _ => {
                let converted = if self.schema.is_enum(base_name) {
                    convert_enum_type_name(self.cfg, base_name)
                } else {
                    convert_type_name(self.cfg, base_name)
                };
                let full = match &self.cfg.namespaced_import_name {
                    Some(ns) if !ns.is_empty() => format!("{ns}.{converted}"),
                    _ => converted,
                };
                if self.schema.is_enum(base_name)
                    && self.cfg.enum_type.as_deref() == Some("native-with-string-values")
                {
                    format!("{full} | `${{{full}}}`")
                } else {
                    full
                }
            }
        };
        let immutable = self.cfg.immutable_types;
        let array_coercion = self.cfg.array_input_coercion_enabled();
        let input_suffix = self.nullable_input.as_str();
        fn wrap(
            base: &str,
            ty: &Type,
            immutable: bool,
            input_suffix: &str,
            array_coercion: bool,
        ) -> String {
            let list_wrapper = if immutable { "ReadonlyArray" } else { "Array" };
            match ty {
                Type::NonNull(inner) => {
                    let t = wrap(base, inner, immutable, input_suffix, array_coercion);
                    match t.strip_suffix(input_suffix) {
                        Some(s) => s.to_string(),
                        None => t,
                    }
                }
                Type::List(inner) => {
                    let i = wrap(base, inner, immutable, input_suffix, array_coercion);
                    let list_ty = if array_coercion {
                        format!("{list_wrapper}<{i}> | {i}")
                    } else {
                        format!("{list_wrapper}<{i}>")
                    };
                    maybe(list_ty, input_suffix)
                }
                Type::Named(_) => maybe(base.to_string(), input_suffix),
            }
        }
        let ty = wrap(&base, &v.ty, immutable, input_suffix, array_coercion);
        let ao = self.cfg.avoid_optionals.for_operations();
        let has_default = v.default_value.is_some();
        let non_null = v.ty.is_non_null();
        let optional = ((ao.variable_value || !ao.default_value) && has_default)
            || (!ao.variable_value && !non_null);
        format!("{}{}: {}", v.name, if optional { "?" } else { "" }, ty)
    }

    fn fragment(&self, f: &'a FragmentDefinition) -> Result<String, CodegenError> {
        let frag_suffix = fragment_type_suffix(self.cfg, &f.name);
        let merged_name = build_fragment_type_name(self.cfg, &f.name, frag_suffix, None);
        let (grouped, _, dep_types) = self.build_grouped(
            &f.type_condition,
            &SelSet::Ast(&f.selection_set),
            Some(&merged_name),
        )?;
        let has_multiple_types = grouped.len() > 1;
        let mut sub_types: Vec<(String, String)> = Vec::new();
        for (type_name, entries) in grouped.iter() {
            let possible: Vec<&Entry> = entries.iter().filter(|e| e.truthy()).collect();
            if possible.is_empty() {
                continue;
            }
            let decl_name = if self.cfg.extract_all_fields_to_types_compact && !has_multiple_types {
                build_fragment_type_name(self.cfg, &f.name, frag_suffix, None)
            } else {
                build_fragment_type_name(self.cfg, &f.name, frag_suffix, Some(type_name))
            };
            let content = if possible.len() > 1 {
                possible
                    .iter()
                    .map(|e| match e {
                        Entry::Str(s) => s.clone(),
                        Entry::Union(v) => format!("({})", v.join(" | ")),
                    })
                    .collect::<Vec<_>>()
                    .join(" & ")
            } else {
                possible
                    .iter()
                    .map(|e| match e {
                        Entry::Str(s) => s.clone(),
                        Entry::Union(v) => v.join(" | "),
                    })
                    .collect::<Vec<_>>()
                    .join(" & ")
            };
            sub_types.push((decl_name, content));
        }
        let is_mask = self.cfg.inline_fragment_types == InlineFragmentTypes::Mask;
        let mut out: Vec<String> = if self.cfg.extract_all_fields_enabled() {
            dep_types
                .into_iter()
                .map(|d| {
                    Decl::new()
                        .export(!self.cfg.no_export)
                        .kind("type")
                        .name(d.name)
                        .content(d.content)
                        .string()
                })
                .collect()
        } else {
            Vec::new()
        };
        if let [(_, content)] = sub_types.as_slice() {
            let masked = if is_mask {
                format!("{content} & {{ ' $fragmentName'?: '{merged_name}' }}")
            } else {
                content.clone()
            };
            out.push(
                Decl::new()
                    .export(!self.cfg.no_export)
                    .kind("type")
                    .name(merged_name)
                    .content(masked)
                    .string(),
            );
            return Ok(out.join("\n"));
        }
        for (name, content) in &sub_types {
            let masked = if is_mask {
                format!("{content} & {{ ' $fragmentName'?: '{name}' }}")
            } else {
                content.clone()
            };
            out.push(
                Decl::new()
                    .export(self.cfg.export_fragment_spread_sub_types && !self.cfg.no_export)
                    .kind("type")
                    .name(name.clone())
                    .content(masked)
                    .string(),
            );
        }
        let names: Vec<String> = sub_types.iter().map(|(n, _)| n.clone()).collect();
        out.push(
            Decl::new()
                .export(!self.cfg.no_export)
                .kind("type")
                .name(merged_name)
                .content(format_union(&names))
                .string(),
        );
        Ok(out.join("\n"))
    }

    // -----------------------------------------------------------------------------------------
    // SelectionSetToObject
    // -----------------------------------------------------------------------------------------

    fn selection_cache_key(&self, set: &SelSet<'a>) -> Rc<String> {
        if let Some(loc) = set.loc() {
            if let Some(k) = self.key_memo.borrow().get(&loc) {
                return Rc::clone(k);
            }
        }
        let print_dirs = |dirs: &[Directive]| -> String {
            if dirs.is_empty() {
                String::new()
            } else {
                format!(
                    " {}",
                    dirs.iter()
                        .map(print_directive)
                        .collect::<Vec<_>>()
                        .join(" ")
                )
            }
        };
        let mut parts: Vec<String> = Vec::new();
        for sel in set.items() {
            match sel {
                Sel::Field(f) => {
                    let name = match &f.field.alias {
                        Some(a) => format!("{a}@{}", f.field.name),
                        None => f.field.name.clone(),
                    };
                    let sub = match &f.selection_set {
                        Some(s) => format!("{{{}}}", self.selection_cache_key(s)),
                        None => String::new(),
                    };
                    parts.push(format!("{name}{}{sub}", print_dirs(&f.field.directives)));
                }
                Sel::Spread(s) => parts.push(format!("...{}{}", s.name, print_dirs(&s.directives))),
                Sel::Inline(i) => {
                    let on = i
                        .type_condition
                        .map(|t| format!(" on {t}"))
                        .unwrap_or_default();
                    let dirs: Vec<Directive> = i.directives.iter().map(|d| (*d).clone()).collect();
                    parts.push(format!(
                        "...{on}{}{{{}}}",
                        print_dirs(&dirs),
                        self.selection_cache_key(&i.selections)
                    ));
                }
            }
        }
        parts.sort();
        parts.dedup();
        let key = Rc::new(parts.join(","));
        if let Some(loc) = set.loc() {
            self.key_memo.borrow_mut().insert(loc, Rc::clone(&key));
        }
        key
    }

    fn transform_selection_set(
        &self,
        parent: &'a str,
        set: &SelSet<'a>,
        field_name: Option<&str>,
    ) -> Result<SelectionSetResult, CodegenError> {
        self.tick(1)?;
        let mut possible: Vec<&str> = self.schema.possible_types(parent);
        possible.sort_unstable();
        let key = format!("{} @ {}", self.selection_cache_key(set), possible.join("|"));
        if let Some(loc) = set.loc() {
            if let Some(hit) = self.cache.borrow().get(&(loc, key.clone())) {
                if !hit.is_empty() {
                    return Ok(SelectionSetResult {
                        merged_type_string: hit.clone(),
                        dependent_types: Vec::new(),
                    });
                }
            }
        }
        let result = self.transform_selection_set_uncached(parent, set, field_name)?;
        if let Some(loc) = set.loc() {
            self.cache
                .borrow_mut()
                .insert((loc, key), result.merged_type_string.clone());
        }
        Ok(result)
    }

    fn transform_selection_set_uncached(
        &self,
        parent: &'a str,
        set: &SelSet<'a>,
        field_name: Option<&str>,
    ) -> Result<SelectionSetResult, CodegenError> {
        let (grouped, must_add_empty, sub_dependent_types) =
            self.build_grouped(parent, set, field_name)?;
        if grouped.is_empty() {
            return Ok(SelectionSetResult {
                merged_type_string: "never".to_string(),
                dependent_types: sub_dependent_types,
            });
        }
        let extract = self.cfg.extract_all_fields_enabled();
        let compact = self.cfg.extract_all_fields_to_types_compact;
        let has_multiple_types = grouped.len() > 1;
        let mut dep_groups: Vec<Vec<(String, String, bool)>> = Vec::new();
        for (type_name, entries) in grouped.iter() {
            let relevant: Vec<&Entry> = entries.iter().filter(|e| e.truthy()).collect();
            if relevant.is_empty() {
                continue;
            }
            let has_types_to_merge = relevant.len() > 1;
            let group: Vec<(String, String, bool)> = relevant
                .iter()
                .enumerate()
                .map(|(idx, e)| {
                    let name = match field_name.filter(|s| !s.is_empty()) {
                        Some(fn_name) => {
                            if compact && !has_multiple_types {
                                fn_name.to_string()
                            } else if extract && has_types_to_merge {
                                format!("{fn_name}_{type_name}_{idx}")
                            } else {
                                format!("{fn_name}_{type_name}")
                            }
                        }
                        None => type_name.clone(),
                    };
                    match e {
                        Entry::Str(s) => (name, s.clone(), false),
                        Entry::Union(v) => (name, v.join(" | "), v.len() > 1),
                    }
                })
                .collect();
            dep_groups.push(group);
        }

        let mut type_parts: Vec<String> = dep_groups
            .iter()
            .map(|group| {
                group
                    .iter()
                    .map(|(name, content, is_union)| {
                        if extract {
                            name.clone()
                        } else if *is_union {
                            format!("({content})")
                        } else {
                            content.clone()
                        }
                    })
                    .collect::<Vec<_>>()
                    .join(" & ")
            })
            .collect();
        if must_add_empty {
            type_parts.push("Record<PropertyKey, never>".to_string());
        }
        let mut seen: HashSet<String> = HashSet::new();
        let unique: Vec<String> = type_parts
            .into_iter()
            .filter(|p| !p.is_empty() && seen.insert(p.clone()))
            .collect();
        let content = format_union(&unique);

        let mut dependent_types = sub_dependent_types;
        for group in dep_groups {
            for (name, c, _) in group {
                dependent_types.push(DependentType { name, content: c });
            }
        }
        if unique.len() > 1 && extract {
            let union_name = field_name.unwrap_or("").to_string();
            dependent_types.push(DependentType {
                name: union_name.clone(),
                content,
            });
            return Ok(SelectionSetResult {
                merged_type_string: union_name,
                dependent_types,
            });
        }
        Ok(SelectionSetResult {
            merged_type_string: content,
            dependent_types,
        })
    }

    fn build_parent_field_name(
        &self,
        type_name: &str,
        parent_name: &str,
        parent_schema_type: &str,
        set: &SelSet<'a>,
    ) -> String {
        if matches!(type_name, "Query" | "Mutation" | "Subscription") {
            return parent_name.to_string();
        }
        if self.cfg.extract_all_fields_to_types_compact {
            let mut seen = self.seen_field_names.borrow_mut();
            match seen.get(parent_name) {
                None => {
                    seen.insert(parent_name.to_string(), type_name.to_string());
                    return parent_name.to_string();
                }
                Some(existing) if existing != type_name => {
                    return format!("{parent_name}_{type_name}");
                }
                Some(_) => {
                    return parent_name.to_string();
                }
            }
        }
        let has_type_narrowing = set.items().into_iter().any(|sel| match sel {
            Sel::Inline(_) => true,
            Sel::Spread(s) => match self.fragment_def(&s.name) {
                Some(frag) => frag.type_condition != parent_schema_type,
                None => true,
            },
            Sel::Field(_) => false,
        });
        if self.schema.is_object(type_name)
            && self.schema.is_interface(parent_schema_type)
            && !has_type_narrowing
        {
            return format!("{parent_name}_{parent_schema_type}");
        }
        format!("{parent_name}_{type_name}")
    }

    fn build_fragment_spreads_usage(&self, spreads: &[&'a FragmentSpread]) -> TypeMap<'a> {
        let mut by_type: TypeMap<'a> = OrderedMap::new();
        for spread in spreads {
            let Some(frag) = self.fragment_def(&spread.name) else {
                continue;
            };
            let spread_dirs: Vec<&'a Directive> = spread.directives.iter().collect();
            let dirs_rc = Rc::new(spread_dirs.clone());
            let selection_nodes: Vec<Sel<'a>> = frag
                .selection_set
                .selections
                .iter()
                .map(|s| match Sel::from_ast(s) {
                    Sel::Field(mut f) => {
                        f.fragment_directives = Rc::clone(&dirs_rc);
                        Sel::Field(f)
                    }
                    other => other,
                })
                .collect();
            let possible_types = self.schema.possible_types(&frag.type_condition);
            let single_possible = possible_types.len() == 1;
            let frag_suffix = fragment_type_suffix(self.cfg, &spread.name);
            for possible in possible_types {
                let type_name = if single_possible {
                    build_fragment_type_name(self.cfg, &spread.name, frag_suffix, None)
                } else {
                    build_fragment_type_name(self.cfg, &spread.name, frag_suffix, Some(possible))
                };
                let usage = Rc::new(Usage {
                    type_name,
                    on_type: frag.type_condition.as_str(),
                    selection_nodes: selection_nodes.clone(),
                    fragment_directives: spread_dirs.clone(),
                });
                by_type.entry_or_default(possible).push(Node::Usage(usage));
            }
        }
        by_type
    }

    fn enrich(fields: &[FieldSel<'a>], directives: &Rc<Vec<&'a Directive>>) -> Vec<Node<'a>> {
        fields
            .iter()
            .map(|f| {
                let fd = if directives.is_empty() {
                    Rc::clone(&f.fragment_directives)
                } else {
                    let mut v = f.fragment_directives.as_ref().clone();
                    v.extend(directives.iter().copied());
                    Rc::new(v)
                };
                Node::Field(FieldSel {
                    field: f.field,
                    selection_set: f.selection_set.clone(),
                    fragment_directives: fd,
                })
            })
            .collect()
    }

    fn separate(
        items: Vec<Sel<'a>>,
    ) -> (
        Vec<FieldSel<'a>>,
        Vec<InlineSel<'a>>,
        Vec<&'a FragmentSpread>,
    ) {
        let mut fields = Vec::new();
        let mut inlines = Vec::new();
        let mut spreads = Vec::new();
        for s in items {
            match s {
                Sel::Field(f) => fields.push(f),
                Sel::Inline(i) => inlines.push(i),
                Sel::Spread(s) => spreads.push(s),
            }
        }
        (fields, inlines, spreads)
    }

    fn collect_inline_fragments(
        &self,
        parent: &'a str,
        nodes: &[InlineSel<'a>],
        types: &mut TypeMap<'a>,
        depth: usize,
    ) -> Result<(), CodegenError> {
        self.tick(nodes.len() as u64 + 1)?;
        if depth > 4 * crate::parser::MAX_DEPTH {
            return Err(CodegenError::Limit(
                "inline fragment nesting is too deep".into(),
            ));
        }
        let schema = self.schema;
        let resolve =
            |name: &str| -> &'a str { schema.get(name).map(|t| t.name.as_str()).unwrap_or("") };
        if schema.is_object(parent) {
            for node in nodes {
                let type_on_schema = resolve(node.type_condition.unwrap_or(parent));
                let (fields, inlines, spreads) = Self::separate(node.selections.items());
                let enriched = Self::enrich(&fields, &node.directives);
                let usage = self.build_fragment_spreads_usage(&spreads);
                if schema.is_object(type_on_schema) {
                    append(types, type_on_schema, Some(&enriched));
                    append(
                        types,
                        type_on_schema,
                        usage.get(&type_on_schema).map(Vec::as_slice),
                    );
                    let dirs: Vec<Node<'a>> =
                        node.directives.iter().map(|d| Node::Directive(d)).collect();
                    append(types, type_on_schema, Some(&dirs));
                    self.collect_inline_fragments(type_on_schema, &inlines, types, depth + 1)?;
                } else if schema.is_interface(type_on_schema)
                    && schema
                        .interfaces(parent)
                        .iter()
                        .any(|i| i == type_on_schema)
                {
                    append(types, parent, Some(&enriched));
                    append(types, parent, usage.get(&parent).map(Vec::as_slice));
                    self.collect_inline_fragments(type_on_schema, &inlines, types, depth + 1)?;
                }
            }
        } else if schema.is_interface(parent) {
            let possible = schema.possible_types(parent);
            for node in nodes {
                let schema_type = resolve(node.type_condition.unwrap_or(parent));
                let (fields, inlines, spreads) = Self::separate(node.selections.items());
                let enriched = Self::enrich(&fields, &node.directives);
                let usage = self.build_fragment_spreads_usage(&spreads);
                if schema.is_object(schema_type) && possible.contains(&schema_type) {
                    append(types, schema_type, Some(&enriched));
                    append(
                        types,
                        schema_type,
                        usage.get(&schema_type).map(Vec::as_slice),
                    );
                    self.collect_inline_fragments(schema_type, &inlines, types, depth + 1)?;
                } else if schema.is_interface(schema_type) && schema_type == parent {
                    for p in &possible {
                        let p = resolve(p);
                        append(types, p, Some(&enriched));
                        append(types, p, usage.get(&p).map(Vec::as_slice));
                        self.collect_inline_fragments(schema_type, &inlines, types, depth + 1)?;
                    }
                } else {
                    let Some(tc) = node.type_condition else {
                        return Err(CodegenError::Validation(
                            "Invalid state. Expected type condition for interface spread on a interface field."
                                .into(),
                        ));
                    };
                    for p in &possible {
                        let p = resolve(p);
                        if schema.get(tc).is_some() && schema.is_sub_type(p, tc) {
                            append(types, p, Some(&enriched));
                            append(types, p, usage.get(&p).map(Vec::as_slice));
                        }
                    }
                }
            }
        } else if schema.is_union(parent) {
            let possible = schema.possible_types(parent);
            for node in nodes {
                let schema_type = resolve(node.type_condition.unwrap_or(parent));
                let (fields, inlines, spreads) = Self::separate(node.selections.items());
                let enriched = Self::enrich(&fields, &node.directives);
                let usage = self.build_fragment_spreads_usage(&spreads);
                if schema.is_object(schema_type) && possible.contains(&schema_type) {
                    append(types, schema_type, Some(&enriched));
                    append(
                        types,
                        schema_type,
                        usage.get(&schema_type).map(Vec::as_slice),
                    );
                    self.collect_inline_fragments(schema_type, &inlines, types, depth + 1)?;
                } else if schema.is_interface(schema_type) {
                    let interface_possible = schema.possible_types(schema_type);
                    for p in &possible {
                        if interface_possible.contains(p) {
                            let p = resolve(p);
                            append(types, p, Some(&enriched));
                            append(types, p, usage.get(&p).map(Vec::as_slice));
                            self.collect_inline_fragments(schema_type, &inlines, types, depth + 1)?;
                        }
                    }
                } else {
                    for p in &possible {
                        let p = resolve(p);
                        append(types, p, Some(&enriched));
                        append(types, p, usage.get(&p).map(Vec::as_slice));
                    }
                }
            }
        }
        Ok(())
    }

    /// `flattenSelectionSet`: (selectionNodesByTypeName, selectionNodesByTypeNameConditional).
    fn flatten_selection_set(
        &self,
        selections: Vec<Sel<'a>>,
        parent: &'a str,
        depth: usize,
    ) -> Result<(TypeMap<'a>, Vec<TypeMap<'a>>), CodegenError> {
        let mut inline_selections: Vec<InlineSel<'a>> = Vec::new();
        let mut inline_conditional: Vec<InlineSel<'a>> = Vec::new();
        let mut field_nodes: Vec<Sel<'a>> = Vec::new();
        let mut spreads: Vec<&'a FragmentSpread> = Vec::new();
        let mut spreads_conditional: Vec<&'a FragmentSpread> = Vec::new();
        for sel in selections {
            match sel {
                Sel::Field(_) => field_nodes.push(sel),
                Sel::Inline(i) => {
                    if !self.cfg.extract_all_fields_to_types_compact
                        && (has_conditional(&i.directives) || has_incremental(&i.directives))
                    {
                        inline_conditional.push(i);
                    } else {
                        inline_selections.push(i);
                    }
                }
                Sel::Spread(s) => {
                    let dirs: Vec<&Directive> = s.directives.iter().collect();
                    if !self.cfg.extract_all_fields_to_types_compact
                        && (has_conditional(&dirs) || has_incremental(&dirs))
                    {
                        spreads_conditional.push(s);
                    } else {
                        spreads.push(s);
                    }
                }
            }
        }
        if !field_nodes.is_empty() {
            inline_selections.push(InlineSel {
                type_condition: Some(parent),
                directives: Rc::new(Vec::new()),
                selections: SelSet::Merged(Rc::new(field_nodes)),
            });
        }
        let mut by_type: TypeMap<'a> = OrderedMap::new();
        self.collect_inline_fragments(parent, &inline_selections, &mut by_type, depth)?;
        let usage = self.build_fragment_spreads_usage(&spreads);
        for (type_name, records) in usage.iter() {
            append(&mut by_type, type_name, Some(records));
        }
        let mut conditional: Vec<TypeMap<'a>> = Vec::new();
        for c in inline_conditional {
            let mut m: TypeMap<'a> = OrderedMap::new();
            self.collect_inline_fragments(parent, std::slice::from_ref(&c), &mut m, depth)?;
            conditional.push(m);
        }
        for s in spreads_conditional {
            let usage = self.build_fragment_spreads_usage(&[s]);
            for (type_name, records) in usage.iter() {
                let mut m: TypeMap<'a> = OrderedMap::new();
                append(&mut m, type_name, Some(records));
                conditional.push(m);
            }
        }
        Ok((by_type, conditional))
    }

    fn is_root_type(&self, type_name: &str) -> bool {
        self.schema.query_type.as_deref() == Some(type_name)
            || self.schema.mutation_type.as_deref() == Some(type_name)
            || self.schema.subscription_type.as_deref() == Some(type_name)
    }

    fn should_merge_fragment_types(&self) -> bool {
        self.cfg.merge_fragment_types && self.cfg.inline_fragment_types != InlineFragmentTypes::Mask
    }

    /// `_buildGroupedSelections`.
    fn build_grouped(
        &self,
        parent: &'a str,
        set: &SelSet<'a>,
        parent_name: Option<&str>,
    ) -> Result<GroupedSelections, CodegenError> {
        let items = set.items();
        if items.is_empty() {
            return Ok((OrderedMap::new(), true, Vec::new()));
        }
        let (by_type, conditional) = self.flatten_selection_set(items, parent, 0)?;
        let possible: Vec<&'a str> = self
            .schema
            .possible_types(parent)
            .into_iter()
            .map(|p| self.schema.get(p).map(|t| t.name.as_str()).unwrap_or(""))
            .collect();
        let mut dependent_types: Vec<DependentType> = Vec::new();

        if !self.should_merge_fragment_types() {
            let mut grouped: OrderedMap<String, Vec<Entry>> = OrderedMap::new();
            let mut must_add_empty = false;
            for type_name in possible {
                let type_key = type_name.to_string();
                grouped.entry_or_default(type_key.clone());
                let pfn =
                    parent_name.map(|pn| self.build_parent_field_name(type_name, pn, parent, set));
                let base_nodes: Vec<Node<'a>> =
                    by_type.get(&type_name).cloned().unwrap_or_default();
                let (_, pieces, sub_deps) =
                    self.build_selection_set_parts(type_name, base_nodes, false, pfn.as_deref())?;
                dependent_types.extend(sub_deps);
                let set_str = selection_set_string_from_pieces(&pieces);
                match set_str {
                    Some(s) if !s.is_empty() => {
                        if let Some(list) = grouped.get_mut(&type_key) {
                            list.push(Entry::Str(s));
                        }
                    }
                    _ => must_add_empty = true,
                }
                for cond in &conditional {
                    let nodes: Vec<Node<'a>> = cond
                        .get(&type_name)
                        .map(|v| {
                            v.iter()
                                .filter(|n| n.has_fragment_directives_prop())
                                .cloned()
                                .collect()
                        })
                        .unwrap_or_default();
                    let conditional_found = nodes
                        .iter()
                        .any(|n| has_conditional(n.fragment_directives()));
                    let incremental_found = nodes
                        .iter()
                        .any(|n| has_incremental(n.fragment_directives()));
                    if conditional_found {
                        let mut flattened: Vec<Sel<'a>> = Vec::new();
                        for n in &nodes {
                            if self.cfg.inline_fragment_types == InlineFragmentTypes::Mask
                                && matches!(n, Node::Usage(_))
                            {
                                let (_, partial_pieces, partial_deps) = self
                                    .build_selection_set_parts(
                                        type_name,
                                        vec![n.clone()],
                                        false,
                                        parent_name,
                                    )?;
                                dependent_types.extend(partial_deps);
                                let s = selection_set_string_from_pieces(&partial_pieces)
                                    .unwrap_or_default();
                                if let Some(list) = grouped.get_mut(&type_key) {
                                    list.push(Entry::Str(s));
                                }
                                continue;
                            }
                            match n {
                                Node::Field(f) => flattened.push(Sel::Field(f.clone())),
                                Node::Usage(u) => {
                                    flattened.extend(u.selection_nodes.iter().cloned())
                                }
                                Node::Directive(_) => {}
                            }
                        }
                        let mut direct: Vec<Node<'a>> = Vec::new();
                        let mut nested: Vec<Sel<'a>> = Vec::new();
                        for s in flattened {
                            match s {
                                Sel::Field(f) => direct.push(Node::Field(f)),
                                other => nested.push(other),
                            }
                        }
                        if !nested.is_empty() {
                            let (nested_by_type, _) =
                                self.flatten_selection_set(nested, type_name, 0)?;
                            if let Some(v) = nested_by_type.get(&type_name) {
                                direct.extend(v.iter().cloned());
                            }
                        }
                        let (_, cond_pieces, cond_deps) = self.build_selection_set_parts(
                            type_name,
                            direct,
                            false,
                            pfn.as_deref(),
                        )?;
                        dependent_types.extend(cond_deps);
                        if let Some(s) = selection_set_string_from_pieces(&cond_pieces) {
                            if !s.is_empty() {
                                if let Some(list) = grouped.get_mut(&type_key) {
                                    list.push(Entry::Str(s));
                                }
                            }
                        }
                    }
                    if incremental_found {
                        for n in &nodes {
                            if self.cfg.inline_fragment_types == InlineFragmentTypes::Mask
                                && matches!(n, Node::Usage(_))
                            {
                                let (_, inc_pieces, inc_deps) = self.build_selection_set_parts(
                                    type_name,
                                    vec![n.clone()],
                                    true,
                                    parent_name,
                                )?;
                                dependent_types.extend(inc_deps);
                                let s = selection_set_string_from_pieces(&inc_pieces)
                                    .unwrap_or_default();
                                if let Some(list) = grouped.get_mut(&type_key) {
                                    list.push(Entry::Str(s));
                                }
                                continue;
                            }
                            let (_, init_pieces, init_deps) = self.build_selection_set_parts(
                                type_name,
                                vec![n.clone()],
                                false,
                                parent_name,
                            )?;
                            let initial =
                                selection_set_string_from_pieces(&init_pieces).unwrap_or_default();
                            let (_, sub_pieces, sub_deps) = self.build_selection_set_parts(
                                type_name,
                                vec![n.clone()],
                                true,
                                parent_name,
                            )?;
                            let subsequent =
                                selection_set_string_from_pieces(&sub_pieces).unwrap_or_default();
                            dependent_types.extend(init_deps);
                            dependent_types.extend(sub_deps);
                            if let Some(list) = grouped.get_mut(&type_key) {
                                list.push(Entry::Union(vec![initial, subsequent]));
                            }
                        }
                    }
                }
            }
            return Ok((grouped, must_add_empty, dependent_types));
        }

        // `mergeFragmentTypes: true` (and `inlineFragmentTypes !== 'mask'`)
        let mut merged_groups: OrderedMap<String, MergedGroupEntry> = OrderedMap::new();
        for type_name in possible {
            let pfn =
                parent_name.map(|pn| self.build_parent_field_name(type_name, pn, parent, set));
            let base_nodes: Vec<Node<'a>> = by_type.get(&type_name).cloned().unwrap_or_default();
            let (type_info, pieces, sub_deps) =
                self.build_selection_set_parts(type_name, base_nodes, false, pfn.as_deref())?;
            dependent_types.extend(sub_deps);
            let key =
                selection_set_string_from_pieces(&pieces).unwrap_or_else(|| "null".to_string());
            let entry = merged_groups.entry_or_default(key);
            entry.0 = pieces;
            entry
                .1
                .push(type_info.unwrap_or_else(|| (String::new(), type_name.to_string())));
        }

        let mut compacted: OrderedMap<String, Vec<Entry>> = OrderedMap::new();
        for (_, (fields, types)) in merged_groups.iter() {
            let type_names: Vec<&str> = types.iter().map(|(_, ty)| ty.as_str()).collect();
            let typename_key = types.first().map(|(k, _)| k.as_str()).unwrap_or("");
            for chunk in type_names.chunks(20) {
                let mut all_pieces = fields.clone();
                if !typename_key.is_empty() {
                    all_pieces.push(format!("{{ {typename_key}: {} }}", chunk.join(" | ")));
                }
                let transformed_set =
                    selection_set_string_from_pieces(&all_pieces).unwrap_or_default();
                let compact_key = if chunk.len() <= 3 {
                    chunk
                        .iter()
                        .map(|t| t.replace('\'', ""))
                        .collect::<Vec<_>>()
                        .join("_")
                } else {
                    let joined = chunk.join(",");
                    let seed = if !joined.is_empty() {
                        joined.as_str()
                    } else {
                        transformed_set.as_str()
                    };
                    sha256_base64_ident(seed)
                };
                compacted.set(compact_key, vec![Entry::Str(transformed_set)]);
            }
        }
        Ok((compacted, false, dependent_types))
    }

    /// `mergeSelectionSets` (non-mutating; duplicates preserved like upstream).
    fn merge_selection_sets(
        &self,
        a: &SelSet<'a>,
        b: &SelSet<'a>,
    ) -> Result<SelSet<'a>, CodegenError> {
        let mut out: Vec<Sel<'a>> = a.items();
        self.tick(out.len() as u64 + 1)?;
        for sel in b.items() {
            match sel {
                Sel::Field(f2) => {
                    let name2 = f2.field.response_name();
                    let matched = out.iter().find_map(|s| match s {
                        Sel::Field(f1) if f1.field.response_name() == name2 => Some(f1.clone()),
                        _ => None,
                    });
                    let merged = match (matched.and_then(|m| m.selection_set), &f2.selection_set) {
                        (Some(s1), Some(s2)) => Some(self.merge_selection_sets(&s1, s2)?),
                        _ => None,
                    };
                    match merged {
                        Some(set) => out.push(Sel::Field(FieldSel {
                            field: f2.field,
                            selection_set: Some(set),
                            fragment_directives: f2.fragment_directives,
                        })),
                        None => out.push(Sel::Field(f2)),
                    }
                }
                other => out.push(other),
            }
        }
        Ok(SelSet::Merged(Rc::new(out)))
    }

    fn format_named(&self, name: &str, optional: bool) -> String {
        let ro = if self.cfg.immutable_types {
            "readonly "
        } else {
            ""
        };
        if optional {
            format!("{ro}{name}?")
        } else {
            format!("{ro}{name}")
        }
    }

    fn leaf_type(&self, named: &str) -> String {
        if self.schema.is_enum(named) {
            let converted = convert_enum_type_name(self.cfg, named);
            match &self.cfg.namespaced_import_name {
                Some(ns) if !ns.is_empty() => format!("{ns}.{converted}"),
                _ => converted,
            }
        } else if let Some((_, output)) = self.scalars.get(named) {
            output.clone()
        } else {
            named.to_string()
        }
    }

    /// `buildSelectionSet` -> `(type_info, pieces, dependent_types)` before combining into a single intersection string.
    fn build_selection_set_parts(
        &self,
        parent: &'a str,
        nodes: Vec<Node<'a>>,
        unset: bool,
        parent_field_name: Option<&str>,
    ) -> Result<SelectionSetParts, CodegenError> {
        self.tick(nodes.len() as u64 + 1)?;
        let mut primitive: OrderedMap<&'a str, FieldSel<'a>> = OrderedMap::new();
        let mut aliased: OrderedMap<&'a str, FieldSel<'a>> = OrderedMap::new();
        let mut links: OrderedMap<&'a str, LinkEntry<'a>> = OrderedMap::new();
        let mut fragment_spread_usages: Vec<String> = Vec::new();
        let mut require_typename = false;
        let mut conditional_typename = false;
        let mut inline_conditional = false;
        let mut expanded_usages: HashSet<(String, Vec<String>)> = HashSet::new();
        let mut queue = nodes;
        let mut i = 0usize;
        while i < queue.len() {
            let Some(node) = queue.get(i).cloned() else {
                break;
            };
            i += 1;
            self.tick(1)?;
            match node {
                Node::Field(f) => {
                    let field = f.field;
                    if let Some(sub) = &f.selection_set {
                        let Some(fd) = self.schema.field(parent, &field.name) else {
                            continue;
                        };
                        let name = field.response_name();
                        if let Some(existing) = links.get_mut(&name) {
                            existing.selection =
                                self.merge_selection_sets(&existing.selection, sub)?;
                        } else {
                            links.set(
                                name,
                                LinkEntry {
                                    field: f.clone(),
                                    ty: &fd.ty,
                                    selection: sub.clone(),
                                },
                            );
                        }
                    } else if let Some(alias) = &field.alias {
                        aliased.set(alias.as_str(), f.clone());
                    } else if field.name == "__typename" {
                        if has_conditional_ast(&field.directives)
                            || has_conditional(&f.fragment_directives)
                        {
                            conditional_typename = true;
                        } else {
                            require_typename = true;
                        }
                    } else {
                        primitive.set(field.name.as_str(), f.clone());
                    }
                }
                Node::Directive(d) => {
                    if d.name == "skip" || d.name == "include" {
                        inline_conditional = true;
                    }
                }
                Node::Usage(u) => {
                    if matches!(
                        self.cfg.inline_fragment_types,
                        InlineFragmentTypes::Combine | InlineFragmentTypes::Mask
                    ) {
                        fragment_spread_usages.push(u.type_name.clone());
                        continue;
                    }
                    let on_type = u.on_type;
                    let applies = parent == on_type
                        || self.schema.interfaces(parent).iter().any(|x| x == on_type)
                        || (self.schema.is_union(on_type)
                            && self.schema.possible_types(on_type).contains(&parent));
                    if self.schema.get(on_type).is_none() {
                        return Err(CodegenError::Validation(format!(
                            "Unexpected error: Type {on_type} does not exist within schema."
                        )));
                    }
                    if applies {
                        let usage_key = (
                            u.type_name.clone(),
                            u.fragment_directives
                                .iter()
                                .map(|d| crate::ast::print_directive(d))
                                .collect::<Vec<_>>(),
                        );
                        if !expanded_usages.insert(usage_key) {
                            continue;
                        }
                        let (by_type, conditional) =
                            self.flatten_selection_set(u.selection_nodes.clone(), parent, 0)?;
                        if let Some(v) = by_type.get(&parent) {
                            queue.extend(v.iter().cloned());
                        }
                        for iface in self.schema.interfaces(parent) {
                            if let Some(v) = by_type.get(&iface.as_str()) {
                                queue.extend(v.iter().cloned());
                            }
                        }
                        for c in &conditional {
                            if let Some(v) = c.get(&parent) {
                                queue.extend(
                                    v.iter()
                                        .filter(|n| n.has_fragment_directives_prop())
                                        .cloned(),
                                );
                            }
                        }
                    }
                }
            }
        }

        let mut parts: Vec<String> = Vec::new();
        // __typename (`buildTypeNameField`)
        let type_info = if require_typename {
            Some((
                self.format_named("__typename", false),
                format!("'{parent}'"),
            ))
        } else if conditional_typename {
            Some((
                self.format_named("__typename", !self.cfg.non_optional_typename),
                format!("'{parent}'"),
            ))
        } else if self.is_root_type(parent) && self.cfg.skip_type_name_for_root {
            None
        } else if self.cfg.non_optional_typename {
            Some((
                self.format_named("__typename", false),
                format!("'{parent}'"),
            ))
        } else {
            None
        };
        if !self.should_merge_fragment_types() {
            if let Some((ref key, ref ty)) = type_info {
                parts.push(format!("{key}: {ty}"));
            }
        }
        // primitive fields
        for (_, f) in primitive.iter() {
            let field = f.field;
            let Some(fd) = self.schema.field(parent, &field.name) else {
                return Err(CodegenError::Validation(format!(
                    "Cannot query field \"{}\" on type \"{parent}\".",
                    field.name
                )));
            };
            let conditional =
                has_conditional_ast(&field.directives) || has_conditional(&f.fragment_directives);
            let name = self.format_named(&field.name, conditional || unset);
            if unset {
                parts.push(format!("{name}: never"));
                continue;
            }
            let ty = wrap_output(
                self.leaf_type(fd.ty.named()),
                &fd.ty,
                self.cfg.immutable_types,
                &self.nullable_output,
            );
            parts.push(format!("{name}: {ty}"));
        }
        // aliased primitive fields
        for (alias, f) in aliased.iter() {
            let field = f.field;
            if field.name == "__typename" {
                let key = self.format_named(alias, false);
                parts.push(format!("{key}: '{parent}'"));
                continue;
            }
            let Some(fd) = self.schema.field(parent, &field.name) else {
                return Err(CodegenError::Validation(format!(
                    "Cannot query field \"{}\" on type \"{parent}\".",
                    field.name
                )));
            };
            let conditional =
                has_conditional_ast(&field.directives) || has_conditional(&f.fragment_directives);
            let name = self.format_named(alias, conditional || unset);
            if unset {
                parts.push(format!("{name}: never"));
                continue;
            }
            let ty = wrap_output(
                self.leaf_type(fd.ty.named()),
                &fd.ty,
                self.cfg.immutable_types,
                &self.nullable_output,
            );
            parts.push(format!("{name}: {ty}"));
        }
        // link fields
        let mut link_dependent_types: Vec<DependentType> = Vec::new();
        for (_, link) in links.iter() {
            let field = link.field.field;
            let real_type = self
                .schema
                .get(link.ty.named())
                .map(|t| t.name.as_str())
                .unwrap_or("");
            let resp_name = field.response_name();
            let child_field_name = match parent_field_name.filter(|s| !s.is_empty()) {
                Some(p) => format!("{p}_{resp_name}"),
                None => resp_name.to_string(),
            };
            let child_res =
                self.transform_selection_set(real_type, &link.selection, Some(&child_field_name))?;
            link_dependent_types.extend(child_res.dependent_types);
            let conditional = has_conditional_ast(&field.directives)
                || has_conditional(&link.field.fragment_directives)
                || inline_conditional;
            let key = match &field.alias {
                Some(a) => self.format_named(a, conditional || unset),
                None => self.format_named(&field.name, conditional || unset),
            };
            if unset {
                parts.push(format!("{key}: never"));
                continue;
            }
            let ty = wrap_output(
                child_res.merged_type_string.replace('\n', "\n  "),
                link.ty,
                self.cfg.immutable_types,
                &self.nullable_output,
            );
            parts.push(format!("{key}: {ty}"));
        }
        let mut pieces: Vec<String> = Vec::new();
        if !parts.is_empty() {
            if self.cfg.print_fields_on_new_lines {
                pieces.push(format!("{{\n  {}\n}}", parts.join(",\n  ")));
            } else {
                pieces.push(format!("{{ {} }}", parts.join(", ")));
            }
        }
        if !fragment_spread_usages.is_empty() {
            match self.cfg.inline_fragment_types {
                InlineFragmentTypes::Combine => {
                    pieces.extend(fragment_spread_usages);
                }
                InlineFragmentTypes::Mask => {
                    let refs: Vec<String> = fragment_spread_usages
                        .iter()
                        .map(|name| {
                            if unset {
                                format!("'{name}': Incremental<{name}>")
                            } else {
                                format!("'{name}': {name}")
                            }
                        })
                        .collect();
                    pieces.push(format!("{{ ' $fragmentRefs'?: {{ {} }} }}", refs.join(";")));
                }
                InlineFragmentTypes::Inline => {}
            }
        }
        Ok((type_info, pieces, link_dependent_types))
    }
}
