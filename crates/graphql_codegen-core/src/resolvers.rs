//! Port of the `@graphql-codegen/typescript-resolvers` backend plugin (v7) +
//! `@graphql-codegen/visitor-plugin-common` `BaseResolversVisitor` + Apollo Federation entity
//! reference resolvers (`__resolveReference`, `FederationTypes`, `FederationReferenceTypes`).

use crate::ast::{Directive, Selection, SelectionSet, Type};
use crate::config::{scalar_table_parsed, CodegenConfig, ParsedScalarRow};
use crate::emit::{indent, Decl};
use crate::mappers::{
    build_mapper_import, parse_enum_values, parse_mapper, strip_mapper_type_interpolation,
    ParsedEnumValue, ParsedMapper,
};
use crate::naming::{
    convert_enum_type_name, convert_name_with_opts, convert_type_name, convert_type_name_bare,
};
use crate::parser::parse_document;
use crate::schema::{DirectiveDef, FieldDef, InputValue, NamedType, Schema, TypeDef};
use crate::{CodegenError, PluginOutput};
use std::cell::Cell;
use std::collections::{BTreeMap, HashMap, HashSet};
use std::rc::Rc;

const OMIT_TYPE: &str = "export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;";
const REQUIRE_FIELDS_TYPE: &str =
    "export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };";
const ENUM_RESOLVERS_SIGNATURE: &str =
    "export type EnumResolverSignature<T, AllowedValues = any> = { [key in keyof T]?: AllowedValues };";
const SPECIFIED_DIRECTIVES: [&str; 5] = ["skip", "include", "deprecated", "specifiedBy", "oneOf"];
const FEDERATION_SKIP_DIRECTIVES: [&str; 4] = ["external", "requires", "provides", "key"];

fn resolvers_object_transformer(block: String) -> String {
    format!("ResolversObject<{block}>")
}

fn capitalize_first(s: &str) -> String {
    let mut chars = s.chars();
    let Some(first) = chars.next() else {
        return String::new();
    };
    let mut out = String::with_capacity(s.len());
    out.extend(first.to_uppercase());
    out.push_str(chars.as_str());
    out
}

fn has_placeholder(pattern: &str) -> bool {
    pattern.contains("{T}")
}

fn replace_placeholder(pattern: &str, typename: &str) -> String {
    pattern.replace("{T}", typename)
}

/// Ordered string-keyed map preserving insertion order (mirrors JS object key order).
#[derive(Debug, Clone)]
struct OrderedMap<V> {
    keys: Vec<String>,
    values: HashMap<String, V>,
}

impl<V> OrderedMap<V> {
    fn new() -> Self {
        Self {
            keys: Vec::new(),
            values: HashMap::new(),
        }
    }

    fn insert(&mut self, key: String, val: V) {
        if !self.values.contains_key(&key) {
            self.keys.push(key.clone());
        }
        self.values.insert(key, val);
    }

    fn get(&self, key: &str) -> Option<&V> {
        self.values.get(key)
    }

    fn contains_key(&self, key: &str) -> bool {
        self.values.contains_key(key)
    }

    fn values(&self) -> impl Iterator<Item = &V> {
        self.keys.iter().filter_map(move |k| self.values.get(k))
    }

    fn is_empty(&self) -> bool {
        self.keys.is_empty()
    }

    fn iter(&self) -> impl Iterator<Item = (&str, &V)> {
        self.keys
            .iter()
            .filter_map(move |k| self.values.get(k).map(|v| (k.as_str(), v)))
    }
}

/// Recursive selection tree used to serialize `GraphQLRecursivePick<..., {"a":true,"b":{"c":true}}>`.
#[derive(Debug, Clone)]
enum RefSelNode {
    Leaf,
    Branch(Vec<(String, RefSelNode)>),
}

impl RefSelNode {
    fn to_json_string(&self) -> String {
        match self {
            RefSelNode::Leaf => "true".to_string(),
            RefSelNode::Branch(entries) => {
                let mut out = String::from("{");
                for (i, (k, v)) in entries.iter().enumerate() {
                    if i > 0 {
                        out.push(',');
                    }
                    out.push('"');
                    out.push_str(k);
                    out.push_str("\":");
                    out.push_str(&v.to_json_string());
                }
                out.push('}');
                out
            }
        }
    }
}

fn merge_ref_entries(
    base: &[(String, RefSelNode)],
    extra: &[(String, RefSelNode)],
) -> Vec<(String, RefSelNode)> {
    let mut out: Vec<(String, RefSelNode)> = base.to_vec();
    for (k, v) in extra {
        if let Some(pos) = out.iter().position(|(ek, _)| ek == k) {
            out[pos].1 = v.clone();
        } else {
            out.push((k.clone(), v.clone()));
        }
    }
    out
}

fn selection_set_to_entries(set: &SelectionSet) -> Vec<(String, RefSelNode)> {
    let mut out: Vec<(String, RefSelNode)> = Vec::new();
    for sel in &set.selections {
        if let Selection::Field(f) = sel {
            let node = match &f.selection_set {
                Some(sub) => RefSelNode::Branch(selection_set_to_entries(sub)),
                None => RefSelNode::Leaf,
            };
            if let Some(pos) = out.iter().position(|(k, _)| k == &f.name) {
                out[pos].1 = node;
            } else {
                out.push((f.name.clone(), node));
            }
        }
    }
    out
}

fn extract_reference_selection_set(
    directive: &Directive,
) -> Result<Vec<(String, RefSelNode)>, CodegenError> {
    let Some(arg) = directive.arguments.iter().find(|a| a.name == "fields") else {
        return Err(CodegenError::Schema(format!(
            "Unable to find \"fields\" argument in @{} directive!",
            directive.name
        )));
    };
    let crate::ast::Value::String { value, .. } = &arg.value else {
        return Err(CodegenError::Schema(format!(
            "Invalid \"fields\" argument in @{} directive!",
            directive.name
        )));
    };
    let doc = parse_document(&format!("{{{value}}}"))?;
    for def in &doc.definitions {
        if let crate::ast::Definition::Operation(op) = def {
            return Ok(selection_set_to_entries(&op.selection_set));
        }
    }
    Err(CodegenError::Schema(format!(
        "Unable to parse \"fields\" argument of @{} directive!",
        directive.name
    )))
}

/// Port of upstream `findAllSelectionSetCombinations` from `@graphql-codegen/plugin-helpers`.
fn find_all_selection_set_combinations(
    selection_sets: &[Vec<(String, RefSelNode)>],
    result: &mut Vec<Vec<(String, RefSelNode)>>,
) {
    if selection_sets.is_empty() {
        return;
    }
    for base_index in 0..selection_sets.len() {
        let mut current: Vec<(String, RefSelNode)> = Vec::new();
        for s in &selection_sets[..=base_index] {
            current = merge_ref_entries(&current, s);
        }
        if base_index == 0 {
            result.push(current.clone());
        }
        for s in &selection_sets[base_index + 1..] {
            result.push(merge_ref_entries(&current, s));
        }
    }
    if selection_sets.len() > 1 {
        find_all_selection_set_combinations(&selection_sets[1..], result);
    }
}

#[derive(Debug, Clone)]
struct FederationEntityMeta {
    has_resolve_reference: bool,
    reference_selection_sets_string: String,
}

#[derive(Debug, Clone)]
struct FederationState {
    enabled: bool,
    meta: OrderedMap<FederationEntityMeta>,
    provides_map: HashMap<String, Vec<String>>,
}

impl FederationState {
    fn build(schema: &Schema, cfg: &CodegenConfig) -> Result<Self, CodegenError> {
        if !cfg.federation {
            return Ok(Self {
                enabled: false,
                meta: OrderedMap::new(),
                provides_map: HashMap::new(),
            });
        }

        let mut root_names: HashSet<&str> = HashSet::new();
        if let Some(q) = &schema.query_type {
            root_names.insert(q.as_str());
        }
        if let Some(m) = &schema.mutation_type {
            root_names.insert(m.as_str());
        }
        if let Some(s) = &schema.subscription_type {
            root_names.insert(s.as_str());
        }

        // Build providesMap across all object types
        let mut provides_map: HashMap<String, Vec<String>> = HashMap::new();
        for t in &schema.types {
            if let TypeDef::Object(obj) = &t.def {
                for f in &obj.fields {
                    let target_type = f.ty.named();
                    for d in &f.directives {
                        if d.name == "provides" {
                            let entries = extract_reference_selection_set(d)?;
                            let entry = provides_map.entry(target_type.to_string()).or_default();
                            for (k, _) in entries {
                                entry.push(k);
                            }
                        }
                    }
                }
            }
        }

        let fed_types_name = convert_type_name(cfg, "FederationTypes");
        let mut meta: OrderedMap<FederationEntityMeta> = OrderedMap::new();
        for t in &schema.types {
            if t.built_in || t.name.starts_with("__") || root_names.contains(t.name.as_str()) {
                continue;
            }
            let fields = match &t.def {
                TypeDef::Object(o) | TypeDef::Interface(o) => &o.fields,
                _ => continue,
            };
            let key_directives: Vec<&Directive> =
                t.directives.iter().filter(|d| d.name == "key").collect();
            if key_directives.is_empty() {
                continue;
            }
            let resolvable_keys: Vec<&Directive> = key_directives
                .into_iter()
                .filter(|d| {
                    !d.arguments.iter().any(|a| {
                        a.name == "resolvable"
                            && matches!(a.value, crate::ast::Value::Boolean(false))
                    })
                })
                .collect();
            if resolvable_keys.is_empty() {
                continue;
            }

            let mut primary_keys: Vec<Vec<(String, RefSelNode)>> = Vec::new();
            for d in &resolvable_keys {
                primary_keys.push(extract_reference_selection_set(d)?);
            }
            let mut requires_sets: Vec<Vec<(String, RefSelNode)>> = Vec::new();
            for f in fields {
                for d in &f.directives {
                    if d.name == "requires" {
                        requires_sets.push(extract_reference_selection_set(d)?);
                    }
                }
            }

            let base_fed_type = format!("{fed_types_name}['{}']", t.name);
            let mut parts: Vec<String> = Vec::new();

            // @key group
            let key_picks: Vec<String> = primary_keys
                .iter()
                .map(|entries| {
                    let json = RefSelNode::Branch(entries.clone()).to_json_string();
                    format!("GraphQLRecursivePick<{base_fed_type}, {json}>")
                })
                .collect();
            if key_picks.len() == 1 {
                parts.push(key_picks.join(" | "));
            } else if key_picks.len() > 1 {
                parts.push(format!("( {} )", key_picks.join("\n        | ")));
            }

            // @requires group
            let mut req_combos: Vec<Vec<(String, RefSelNode)>> = Vec::new();
            find_all_selection_set_combinations(&requires_sets, &mut req_combos);
            if !req_combos.is_empty() {
                let mut req_picks = vec!["Record<PropertyKey, never>".to_string()];
                for entries in &req_combos {
                    let json = RefSelNode::Branch(entries.clone()).to_json_string();
                    req_picks.push(format!("GraphQLRecursivePick<{base_fed_type}, {json}>"));
                }
                if req_picks.len() == 1 {
                    parts.push(req_picks.join(" | "));
                } else {
                    parts.push(format!("( {} )", req_picks.join("\n        | ")));
                }
            }

            let ref_str = format!(
                "\n    ( {{ __typename: '{}' }}\n    & {} )",
                t.name,
                parts.join("\n    & ")
            );
            meta.insert(
                t.name.clone(),
                FederationEntityMeta {
                    has_resolve_reference: true,
                    reference_selection_sets_string: ref_str,
                },
            );
        }

        Ok(Self {
            enabled: true,
            meta,
            provides_map,
        })
    }

    fn has_federation(&self) -> bool {
        !self.meta.is_empty()
    }

    fn skip_scalar(&self, name: &str) -> bool {
        self.enabled && name == "_FieldSet"
    }

    fn skip_directive(&self, name: &str) -> bool {
        self.enabled && FEDERATION_SKIP_DIRECTIVES.contains(&name)
    }

    fn has_provides(&self, type_name: &str, field_name: &str) -> bool {
        self.provides_map
            .get(type_name)
            .is_some_and(|list| list.iter().any(|f| f == field_name))
    }

    fn should_generate_field(&self, parent: &NamedType, field: &FieldDef) -> bool {
        if !self.enabled {
            return true;
        }
        let parent_external = parent.has_directive("external");
        if parent_external {
            self.has_provides(&parent.name, &field.name)
        } else {
            !field.is_external() || self.has_provides(&parent.name, &field.name)
        }
    }
}

/// Mirrors `graphql-js` `collectReferencedTypes` used when `mapSchema` reconstructs a
/// `GraphQLSchema` (e.g. inside `addFederationReferencesToSchema`).
fn collect_referenced_types(
    schema: &Schema,
    type_name: &str,
    present: &mut HashSet<String>,
    order: &mut Vec<String>,
) {
    if !present.insert(type_name.to_string()) {
        return;
    }
    order.push(type_name.to_string());
    let Some(t) = schema.get(type_name) else {
        return;
    };
    match &t.def {
        TypeDef::Union(members) => {
            for m in members {
                collect_referenced_types(schema, m, present, order);
            }
        }
        TypeDef::Object(o) | TypeDef::Interface(o) => {
            for iface in &o.interfaces {
                collect_referenced_types(schema, iface, present, order);
            }
            for f in &o.fields {
                collect_referenced_types(schema, f.ty.named(), present, order);
                for a in &f.args {
                    collect_referenced_types(schema, a.ty.named(), present, order);
                }
            }
        }
        TypeDef::InputObject(i) => {
            for f in &i.fields {
                collect_referenced_types(schema, f.ty.named(), present, order);
            }
        }
        TypeDef::Scalar | TypeDef::Enum(_) => {}
    }
}

/// Computes the exact ordered type names present in `graphql-js`'s `schema.getTypeMap()`.
/// `Boolean` and `String` are always present (referenced by `__Schema`); `ID`, `Int`, `Float`
/// are present iff referenced by any field, argument, input field, or directive argument.
/// When `federation` is enabled, mirrors `@graphql-tools/utils` `mapSchema`'s reconstruction
/// order (`new GraphQLSchema({ types: userTypes, ... })`).
fn active_schema_type_names(schema: &Schema, federation: bool) -> Vec<String> {
    if federation {
        let user_types: Vec<String> = schema
            .types
            .iter()
            .filter(|t| !t.built_in && !t.name.starts_with("__"))
            .map(|t| t.name.clone())
            .collect();
        let mut present: HashSet<String> = user_types.iter().cloned().collect();
        let mut order: Vec<String> = user_types.clone();
        for name in &user_types {
            present.remove(name);
            if let Some(pos) = order.iter().position(|n| n == name) {
                order.remove(pos);
            }
            collect_referenced_types(schema, name, &mut present, &mut order);
        }
        for d in &schema.directive_defs {
            for a in &d.args {
                collect_referenced_types(schema, a.ty.named(), &mut present, &mut order);
            }
        }
        // Introspection `__Schema` always references `String` and `Boolean`.
        collect_referenced_types(schema, "String", &mut present, &mut order);
        collect_referenced_types(schema, "Boolean", &mut present, &mut order);
        return order
            .into_iter()
            .filter(|n| !n.starts_with("__") && n != "_FieldSet")
            .collect();
    }

    let mut referenced_builtins: HashSet<&str> = HashSet::new();
    referenced_builtins.insert("Boolean");
    referenced_builtins.insert("String");
    for t in &schema.types {
        match &t.def {
            TypeDef::Object(o) | TypeDef::Interface(o) => {
                for f in &o.fields {
                    referenced_builtins.insert(f.ty.named());
                    for a in &f.args {
                        referenced_builtins.insert(a.ty.named());
                    }
                }
            }
            TypeDef::InputObject(i) => {
                for f in &i.fields {
                    referenced_builtins.insert(f.ty.named());
                }
            }
            _ => {}
        }
    }
    for d in &schema.directive_defs {
        for a in &d.args {
            referenced_builtins.insert(a.ty.named());
        }
    }

    schema
        .types
        .iter()
        .filter(|t| {
            if t.name.starts_with("__") {
                return false;
            }
            if t.built_in {
                referenced_builtins.contains(t.name.as_str())
            } else {
                true
            }
        })
        .map(|t| t.name.clone())
        .collect()
}

struct OmitField {
    field_name: String,
    add_optional_sign: bool,
    replace_with_type: String,
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum AbstractCheck {
    Checking,
    Yes,
    No,
}

struct ResolverCtx<'a> {
    schema: &'a Schema,
    cfg: &'a CodegenConfig,
    federation: FederationState,
    scalars: HashMap<String, ParsedScalarRow>,
    enum_values: BTreeMap<String, ParsedEnumValue>,
    mappers: OrderedMap<ParsedMapper>,
    context_type: ParsedMapper,
    root_value_type: ParsedMapper,
    default_mapper: Option<ParsedMapper>,
    field_context_types: HashMap<String, ParsedMapper>,
    directive_context_types: HashMap<String, ParsedMapper>,
    directive_resolver_mappings: OrderedMap<String>,
    active_type_names: Vec<String>,
    root_type_names: HashSet<String>,
    types_with_is_type_of: HashSet<String>,
    should_map_type_cache: HashMap<String, bool>,
    abstract_check_cache: HashMap<String, Rc<Cell<AbstractCheck>>>,
    global_declarations: Vec<String>,
    has_referenced_union_types: bool,
    has_referenced_interface_types: bool,
    has_scalars: bool,
    collected_resolvers: OrderedMap<String>,
    collected_directive_resolvers: OrderedMap<String>,
}

fn parse_context_type_list(items: &[String]) -> HashMap<String, ParsedMapper> {
    let mut map = HashMap::new();
    for raw in items {
        let is_scoped = raw.contains("\\#");
        let cleaned = if is_scoped {
            raw.replacen("\\#", "", 1)
        } else {
            raw.clone()
        };
        let parts: Vec<&str> = cleaned.split('#').collect();
        if parts.len() == 3 {
            let src = if is_scoped {
                format!("\\#{}", parts[1])
            } else {
                parts[1].to_string()
            };
            map.insert(
                parts[0].to_string(),
                parse_mapper(&format!("{src}#{}", parts[2]), None, None),
            );
        } else if parts.len() >= 2 {
            map.insert(parts[0].to_string(), parse_mapper(parts[1], None, None));
        }
    }
    map
}

impl<'a> ResolverCtx<'a> {
    fn ns_prefix(&self) -> String {
        match &self.cfg.namespaced_import_name {
            Some(ns) if !ns.is_empty() => format!("{ns}."),
            _ => String::new(),
        }
    }

    fn convert_name_ns(&self, input: &str, apply_ns: bool) -> String {
        let converted = convert_type_name(self.cfg, input);
        if apply_ns {
            format!("{}{converted}", self.ns_prefix())
        } else {
            converted
        }
    }

    fn convert_name_suffix(&self, input: &str, suffix: &str, apply_ns: bool) -> String {
        let converted = convert_name_with_opts(self.cfg, input, "", suffix, true, true);
        if apply_ns {
            format!("{}{converted}", self.ns_prefix())
        } else {
            converted
        }
    }

    fn resolver_suffix(&self) -> &str {
        self.cfg
            .resolver_type_suffix
            .as_deref()
            .unwrap_or("Resolvers")
    }

    fn internal_prefix(&self) -> &str {
        self.cfg
            .internal_resolvers_prefix
            .as_deref()
            .unwrap_or("__")
    }

    fn add_global_decl(&mut self, decl: &str) {
        if !self.global_declarations.iter().any(|d| d == decl) {
            self.global_declarations.push(decl.to_string());
        }
    }

    fn make_decl(&self) -> Decl {
        let d = Decl::new().export(!self.cfg.no_export);
        if self.cfg.use_index_signature {
            d.block_transformer(resolvers_object_transformer)
        } else {
            d
        }
    }

    fn apply_maybe(&self, s: &str) -> String {
        format!("{}Maybe<{s}>", self.ns_prefix())
    }

    fn clear_maybe(&self, s: String) -> String {
        let prefix = format!("{}Maybe<", self.ns_prefix());
        if let Some(inner) = s.strip_prefix(&prefix).and_then(|r| r.strip_suffix('>')) {
            inner.to_string()
        } else {
            s
        }
    }

    fn wrap_array(&self, s: &str) -> String {
        if self.cfg.immutable_types {
            format!("ReadonlyArray<{s}>")
        } else {
            format!("Array<{s}>")
        }
    }

    fn apply_wrapper(&self, s: &str) -> String {
        let inner = self.clear_wrapper(s);
        format!("ResolverTypeWrapper<{inner}>")
    }

    fn clear_wrapper<'b>(&self, s: &'b str) -> &'b str {
        s.strip_prefix("ResolverTypeWrapper<")
            .and_then(|r| r.strip_suffix('>'))
            .unwrap_or(s)
    }

    fn get_scalar_output(&self, name: &str) -> String {
        format!("{}Scalars['{name}']['output']", self.ns_prefix())
    }

    fn get_scalar_input(&self, name: &str) -> String {
        format!("{}Scalars['{name}']['input']", self.ns_prefix())
    }

    fn get_type_to_use(&self, name: &str) -> String {
        format!(
            "{}['{name}']",
            convert_type_name(self.cfg, "ResolversTypes")
        )
    }

    fn get_parent_type_to_use(&self, name: &str) -> String {
        format!(
            "{}['{name}']",
            convert_type_name(self.cfg, "ResolversParentTypes")
        )
    }

    fn transform_parent_generic(&self, parent_type: &str) -> String {
        if self.cfg.allow_parent_type_override {
            format!("ParentType = {parent_type}")
        } else {
            format!("ParentType extends {parent_type} = {parent_type}")
        }
    }

    fn wrap_type_with_modifiers(&self, base_type: &str, ty: &Type) -> String {
        enum M {
            Opt,
            Arr,
        }
        let mut modifiers = Vec::new();
        let mut cur = ty;
        loop {
            if let Type::NonNull(inner) = cur {
                cur = inner;
            } else {
                modifiers.push(M::Opt);
            }
            if let Type::List(inner) = cur {
                modifiers.push(M::Arr);
                cur = inner;
            } else {
                break;
            }
        }
        let mut res = base_type.to_string();
        for m in modifiers.iter().rev() {
            res = match m {
                M::Opt => self.apply_maybe(&res),
                M::Arr => self.wrap_array(&res),
            };
        }
        res
    }

    fn wrap_ast_type_with_maybe(&self, base: &str, ty: &Type) -> String {
        match ty {
            Type::NonNull(inner) => self.clear_maybe(self.wrap_ast_type_with_maybe(base, inner)),
            Type::List(inner) => {
                let i = self.wrap_ast_type_with_maybe(base, inner);
                self.apply_maybe(&self.wrap_array(&i))
            }
            Type::Named(_) => self.apply_maybe(base),
        }
    }

    fn should_map_type(&self, type_name: &str, during: &mut Vec<String>) -> bool {
        if type_name.starts_with("__") || self.scalars.contains_key(type_name) {
            return false;
        }
        if self.mappers.contains_key(type_name) {
            return true;
        }
        let Some(t) = self.schema.get(type_name) else {
            return false;
        };
        if let TypeDef::Object(obj) | TypeDef::Interface(obj) = &t.def {
            for f in &obj.fields {
                let ft = f.ty.named();
                if during.iter().any(|d| d == ft) {
                    continue;
                }
                if let Some(&cached) = self.should_map_type_cache.get(ft) {
                    if cached {
                        return true;
                    }
                    continue;
                }
                during.push(type_name.to_string());
                let inner = self.should_map_type(ft, during);
                if inner {
                    return true;
                }
            }
        }
        false
    }

    fn check_object_has_abstract_recursively(&mut self, type_name: &str) -> bool {
        if let Some(cell) = self.abstract_check_cache.get(type_name) {
            match cell.get() {
                AbstractCheck::Yes => return true,
                AbstractCheck::No => return false,
                AbstractCheck::Checking => {}
            }
        }
        let parent_cell = self
            .abstract_check_cache
            .entry(type_name.to_string())
            .or_insert_with(|| Rc::new(Cell::new(AbstractCheck::Checking)))
            .clone();
        let mut found = false;
        let fields: Vec<String> = self
            .schema
            .fields(type_name)
            .iter()
            .map(|f| f.ty.named().to_string())
            .collect();
        for field_base in fields {
            if field_base == type_name {
                continue;
            }
            if let Some(existing_cell) = self.abstract_check_cache.get(&field_base).cloned() {
                if existing_cell.get() == AbstractCheck::Yes {
                    found = true;
                    if let Some(cur) = self.abstract_check_cache.get(type_name) {
                        cur.set(AbstractCheck::Yes);
                    }
                }
                continue;
            }
            let field_cell = Rc::new(Cell::new(AbstractCheck::Checking));
            self.abstract_check_cache
                .insert(field_base.clone(), Rc::clone(&field_cell));
            if self.schema.is_interface(&field_base) || self.schema.is_union(&field_base) {
                found = true;
                field_cell.set(AbstractCheck::Yes);
                if let Some(cur) = self.abstract_check_cache.get(type_name) {
                    cur.set(AbstractCheck::Yes);
                }
                continue;
            }
            if self.schema.is_object(&field_base) {
                // Mirror upstream `base-resolvers-visitor.js` shared mutable reference assignment:
                // while parent is still `'checking'`, alias parent's cache cell to the child's cell.
                let still_checking = self
                    .abstract_check_cache
                    .get(type_name)
                    .map(|c| c.get() == AbstractCheck::Checking)
                    .unwrap_or(false);
                if still_checking {
                    self.abstract_check_cache
                        .insert(type_name.to_string(), Rc::clone(&field_cell));
                }
                if self.check_object_has_abstract_recursively(&field_base) {
                    found = true;
                    if let Some(fc) = self.abstract_check_cache.get(&field_base) {
                        fc.set(AbstractCheck::Yes);
                    }
                    if let Some(cur) = self.abstract_check_cache.get(type_name) {
                        cur.set(AbstractCheck::Yes);
                    }
                }
                continue;
            }
            field_cell.set(AbstractCheck::No);
        }
        if !found {
            if let Some(cur) = self.abstract_check_cache.get(type_name) {
                cur.set(AbstractCheck::No);
            } else {
                parent_cell.set(AbstractCheck::No);
            }
        }
        found
    }

    fn get_relevant_fields_to_omit(
        &mut self,
        type_name: &str,
        exclude_enums: bool,
        use_ref_type: bool,
        use_parent_type: bool,
    ) -> Vec<OmitField> {
        let fields: Vec<(String, Type)> = self
            .schema
            .fields(type_name)
            .iter()
            .map(|f| (f.name.clone(), f.ty.clone()))
            .collect();
        let ao_resolvers = self.cfg.avoid_optionals.for_resolvers().resolvers;
        let mut out = Vec::new();
        for (field_name, field_ty) in fields {
            let base = field_ty.named();
            if exclude_enums && self.schema.is_enum(base) {
                continue;
            }
            let is_union = self.schema.is_union(base);
            let is_iface = self.schema.is_interface(base);
            let is_obj = self.schema.is_object(base);
            let is_obj_with_abstract =
                if is_obj && !self.cfg.avoid_checking_abstract_types_recursively {
                    self.check_object_has_abstract_recursively(base)
                } else {
                    false
                };
            let is_mapped = self.mappers.contains_key(base);
            let should_map = self
                .should_map_type_cache
                .get(base)
                .copied()
                .unwrap_or(false);
            if !is_mapped && !is_union && !is_iface && !should_map && !is_obj_with_abstract {
                continue;
            }
            let target_ref = if use_ref_type {
                format!("_RefType['{base}']")
            } else if use_parent_type {
                self.get_parent_type_to_use(base)
            } else {
                self.get_type_to_use(base)
            };
            let replace_with_type = self.wrap_type_with_modifiers(&target_ref, &field_ty);
            let add_optional_sign = !ao_resolvers && !field_ty.is_non_null();
            out.push(OmitField {
                field_name,
                add_optional_sign,
                replace_with_type,
            });
        }
        out
    }

    fn replace_fields_in_type(&mut self, type_name: &str, fields: &[OmitField]) -> String {
        self.add_global_decl(OMIT_TYPE);
        let omitted: Vec<String> = fields
            .iter()
            .map(|f| format!("'{}'", f.field_name))
            .collect();
        let replaced: Vec<String> = fields
            .iter()
            .map(|f| {
                format!(
                    "{}{}: {}",
                    f.field_name,
                    if f.add_optional_sign { "?" } else { "" },
                    f.replace_with_type
                )
            })
            .collect();
        format!(
            "Omit<{type_name}, {}> & {{ {} }}",
            omitted.join(" | "),
            replaced.join(", ")
        )
    }

    fn create_resolvers_fields(&mut self, is_parent: bool) -> OrderedMap<String> {
        let current_type = if is_parent {
            "ResolversParentTypes"
        } else {
            "ResolversTypes"
        };
        let type_names = self.active_type_names.clone();
        let mut map = OrderedMap::new();

        for type_name in type_names {
            let Some(schema_type) = self.schema.get(&type_name) else {
                continue;
            };
            let is_enum = matches!(schema_type.def, TypeDef::Enum(_));
            if is_parent && is_enum {
                continue;
            }
            let is_root = self.root_type_names.contains(&type_name);
            let mapped = self.mappers.get(&type_name).cloned();
            let is_scalar = self.scalars.contains_key(&type_name);
            let default_mapper_ty = self.default_mapper.as_ref().map(|m| m.ty.clone());

            let wrap = |this: &Self, s: &str| -> String {
                if is_parent {
                    s.to_string()
                } else {
                    this.apply_wrapper(s)
                }
            };

            if let Some(m) = &mapped {
                if !m.ty.is_empty() && !has_placeholder(&m.ty) {
                    map.insert(type_name, wrap(self, &m.ty));
                    continue;
                }
            }
            if is_root {
                let rv = self.root_value_type.ty.clone();
                map.insert(type_name, wrap(self, &rv));
                continue;
            }

            let mut val: String;
            if is_enum && self.enum_values.contains_key(&type_name) {
                let ev = &self.enum_values[&type_name];
                val = if ev.source_file.is_some() {
                    ev.type_identifier_converted.clone()
                } else if let Some(src_id) = &ev.source_identifier {
                    src_id.clone()
                } else {
                    format!(
                        "{}{}",
                        self.ns_prefix(),
                        convert_enum_type_name(self.cfg, &type_name)
                    )
                };
            } else if let Some(dm) = default_mapper_ty.as_deref().filter(|d| !has_placeholder(d)) {
                val = wrap(self, dm);
            } else if is_scalar {
                let sc = self.get_scalar_output(&type_name);
                val = wrap(self, &sc);
            } else if matches!(schema_type.def, TypeDef::Interface(_)) {
                self.has_referenced_interface_types = true;
                let iface_type = convert_type_name(self.cfg, "ResolversInterfaceTypes");
                let generic = convert_type_name(self.cfg, current_type);
                let expr = format!("{iface_type}<{generic}>['{type_name}']");
                map.insert(type_name, wrap(self, &expr));
                continue;
            } else if matches!(schema_type.def, TypeDef::Union(_)) {
                self.has_referenced_union_types = true;
                let union_type = convert_type_name(self.cfg, "ResolversUnionTypes");
                let generic = convert_type_name(self.cfg, current_type);
                let expr = format!("{union_type}<{generic}>['{type_name}']");
                val = wrap(self, &expr);
            } else if is_enum {
                val = format!(
                    "{}{}",
                    self.ns_prefix(),
                    convert_enum_type_name(self.cfg, &type_name)
                );
            } else {
                val = self.convert_name_ns(&type_name, true);
                if val != "any" && matches!(schema_type.def, TypeDef::Object(_)) {
                    let relevant =
                        self.get_relevant_fields_to_omit(&type_name, is_parent, false, is_parent);
                    let mut internal = if !relevant.is_empty() {
                        self.replace_fields_in_type(&val, &relevant)
                    } else {
                        val
                    };
                    if let Some(m) = &mapped {
                        if has_placeholder(&internal) {
                            internal = replace_placeholder(&internal, &type_name);
                        }
                        if !m.ty.is_empty() && has_placeholder(&m.ty) {
                            internal = replace_placeholder(&m.ty, &internal);
                        }
                    } else if is_parent {
                        if let Some(fm) = self.federation.meta.get(&type_name) {
                            if !fm.reference_selection_sets_string.is_empty() {
                                let fed_ref =
                                    convert_type_name(self.cfg, "FederationReferenceTypes");
                                internal.push_str(&format!(" | {fed_ref}['{type_name}']"));
                            }
                        }
                    }
                    val = wrap(self, &internal);
                }
            }

            if mapped.is_none() {
                if let Some(dm) = default_mapper_ty.as_deref().filter(|d| has_placeholder(d)) {
                    let original = if is_scalar {
                        self.get_scalar_output(&type_name)
                    } else {
                        val.clone()
                    };
                    if matches!(schema_type.def, TypeDef::Union(_)) {
                        val = replace_placeholder(dm, &original);
                    } else {
                        let cleared = if is_parent {
                            original.as_str()
                        } else {
                            self.clear_wrapper(&original)
                        };
                        let replaced = replace_placeholder(dm, cleared);
                        val = wrap(self, &replaced);
                    }
                }
            }

            map.insert(type_name, val);
        }
        map
    }

    fn get_abstract_members_type(
        &mut self,
        abstract_name: &str,
        member_names: &[String],
        non_optional_typename: bool,
    ) -> String {
        let mut rendered_members = Vec::with_capacity(member_names.len());
        for m_name in member_names {
            let type_value = if let Some(m) =
                self.mappers.get(m_name).filter(|m| !has_placeholder(&m.ty))
            {
                m.ty.clone()
            } else {
                let mut tv = self.convert_name_ns(m_name, true);
                let fields_to_omit = self.get_relevant_fields_to_omit(m_name, false, true, false);
                if !fields_to_omit.is_empty() {
                    tv = self.replace_fields_in_type(&tv, &fields_to_omit);
                }
                if let Some(m) = self.mappers.get(m_name).filter(|m| has_placeholder(&m.ty)) {
                    replace_placeholder(&m.ty, &tv)
                } else if let Some(dm) = self
                    .default_mapper
                    .as_ref()
                    .filter(|dm| has_placeholder(&dm.ty))
                {
                    let final_tn = if self.scalars.contains_key(abstract_name) {
                        self.get_scalar_output(abstract_name)
                    } else {
                        tv
                    };
                    replace_placeholder(&dm.ty, &final_tn)
                } else {
                    tv
                }
            };
            let tn_mod = if non_optional_typename {
                format!(" & {{ __typename: '{m_name}' }}")
            } else {
                String::new()
            };
            rendered_members.push(format!("( {type_value}{tn_mod} )"));
        }

        if rendered_members.is_empty() {
            "never".to_string()
        } else if rendered_members.len() > 1 {
            let inner: Vec<String> = rendered_members
                .into_iter()
                .map(|m| m.replace('\n', "\n  "))
                .collect();
            format!("\n    | {}\n  ", inner.join("\n    | "))
        } else {
            rendered_members.join(" | ")
        }
    }

    fn build_resolvers_union_types(&mut self) -> String {
        if !self.has_referenced_union_types {
            return String::new();
        }
        let mut entries: Vec<(String, String)> = Vec::new();
        let names = self.active_type_names.clone();
        for name in names {
            let Some(t) = self.schema.get(&name) else {
                continue;
            };
            let TypeDef::Union(members) = &t.def else {
                continue;
            };
            let members_owned = members.clone();
            let non_opt = self.cfg.resolvers_non_optional_typename.union_member(&name);
            let value = self.get_abstract_members_type(&name, &members_owned, non_opt);
            entries.push((name, value));
        }
        if entries.is_empty() {
            return String::new();
        }
        let block = entries
            .iter()
            .map(|(k, v)| indent(&format!("{k}: {v};"), 1))
            .collect::<Vec<_>>()
            .join("\n");
        self.make_decl()
            .kind("type")
            .name(convert_type_name(self.cfg, "ResolversUnionTypes"))
            .name_generics("<_RefType extends Record<string, unknown>>")
            .comment(Some("Mapping of union types"))
            .block(block)
            .string()
    }

    fn build_resolvers_interface_types(&mut self) -> String {
        if !self.has_referenced_interface_types {
            return String::new();
        }
        let mut entries: Vec<(String, String)> = Vec::new();
        let names = self.active_type_names.clone();
        for name in names {
            let Some(t) = self.schema.get(&name) else {
                continue;
            };
            if !matches!(t.def, TypeDef::Interface(_)) {
                continue;
            }
            let impls: Vec<String> = self
                .schema
                .possible_types(&name)
                .into_iter()
                .map(String::from)
                .collect();
            let non_opt = self
                .cfg
                .resolvers_non_optional_typename
                .interface_implementing_type(&name);
            let value = self.get_abstract_members_type(&name, &impls, non_opt);
            entries.push((name, value));
        }
        if entries.is_empty() {
            return String::new();
        }
        let block = entries
            .iter()
            .map(|(k, v)| indent(&format!("{k}: {v};"), 1))
            .collect::<Vec<_>>()
            .join("\n");
        self.make_decl()
            .kind("type")
            .name(convert_type_name(self.cfg, "ResolversInterfaceTypes"))
            .name_generics("<_RefType extends Record<string, unknown>>")
            .comment(Some("Mapping of interface types"))
            .block(block)
            .string()
    }

    fn build_federation_types(&self) -> String {
        if !self.federation.has_federation() {
            return String::new();
        }
        let block = self
            .federation
            .meta
            .iter()
            .map(|(name, _)| {
                indent(
                    &format!("{name}: {};", convert_type_name(self.cfg, name)),
                    1,
                )
            })
            .collect::<Vec<_>>()
            .join("\n");
        self.make_decl()
            .kind("type")
            .name(convert_type_name(self.cfg, "FederationTypes"))
            .comment(Some("Mapping of federation types"))
            .block(block)
            .string()
    }

    fn build_federation_reference_types(&self) -> String {
        if !self.federation.has_federation() {
            return String::new();
        }
        let lines: Vec<String> = self
            .federation
            .meta
            .iter()
            .filter(|(_, m)| !m.reference_selection_sets_string.is_empty())
            .map(|(name, m)| {
                indent(
                    &format!("{name}: {};", m.reference_selection_sets_string),
                    1,
                )
            })
            .collect();
        self.make_decl()
            .kind("type")
            .name(convert_type_name(self.cfg, "FederationReferenceTypes"))
            .comment(Some("Mapping of federation reference types"))
            .block(lines.join("\n"))
            .string()
    }

    fn get_context_type(
        &self,
        parent_name: &str,
        field_name: &str,
        directives: &[Directive],
    ) -> String {
        let key = format!("{parent_name}.{field_name}");
        let mut ctx = self
            .field_context_types
            .get(&key)
            .map(|m| m.ty.clone())
            .unwrap_or_else(|| "ContextType".to_string());
        for d in directives {
            if let Some(dm) = self.directive_context_types.get(&d.name) {
                ctx = format!("{}<{ctx}>", dm.ty);
            }
        }
        ctx
    }

    fn print_field_resolver(
        &mut self,
        parent_name: &str,
        field: &FieldDef,
        avoid_resolver_optionals: bool,
    ) -> String {
        let ctx_type = self.get_context_type(parent_name, &field.name, &field.directives);
        let sep = if self.cfg.add_underscore_to_args_type {
            "_"
        } else {
            ""
        };
        let mut args_type: Option<String> = if !field.args.is_empty() {
            let raw = format!(
                "{parent_name}{sep}{}Args",
                convert_type_name_bare(self.cfg, &field.name)
            );
            let mut at = self.convert_name_ns(&raw, true);
            let required: Vec<&str> = field
                .args
                .iter()
                .filter(|a| a.default_value.is_some() || a.ty.is_non_null())
                .map(|a| a.name.as_str())
                .collect();
            let avoid_input_opt = self.cfg.avoid_optionals.for_resolvers().input_value;
            if !required.is_empty() {
                self.add_global_decl(REQUIRE_FIELDS_TYPE);
                let keys = required
                    .iter()
                    .map(|k| format!("'{k}'"))
                    .collect::<Vec<_>>()
                    .join(" | ");
                at = format!("RequireFields<{at}, {keys}>");
            } else if !avoid_input_opt {
                at = format!("Partial<{at}>");
            }
            Some(at)
        } else {
            None
        };

        let real_type = field.ty.named();
        let type_to_use = self.get_type_to_use(real_type);
        let mapped_type = self.wrap_ast_type_with_maybe(&type_to_use, &field.ty);

        let is_subscription = self
            .schema
            .subscription_type
            .as_deref()
            .is_some_and(|s| s == parent_name);

        let (mapped_type_key, resolver_type) = if is_subscription {
            (
                format!("{mapped_type}, \"{}\"", field.name),
                "SubscriptionResolver".to_string(),
            )
        } else {
            let dir_resolver = field
                .directives
                .iter()
                .rev()
                .find_map(|d| self.directive_resolver_mappings.get(&d.name))
                .cloned();
            (
                mapped_type,
                dir_resolver.unwrap_or_else(|| "Resolver".to_string()),
            )
        };

        let modifier = if avoid_resolver_optionals { "" } else { "?" };
        let mut generics = vec![mapped_type_key, "ParentType".to_string(), ctx_type];
        if let Some(at) = args_type.take() {
            generics.push(at);
        }
        indent(
            &format!(
                "{}{modifier}: {resolver_type}<{}>;",
                field.name,
                generics.join(", ")
            ),
            1,
        )
    }

    fn print_resolve_reference_field(
        &self,
        parent_name: &str,
        avoid_resolver_optionals: bool,
    ) -> Option<String> {
        let fm = self.federation.meta.get(parent_name)?;
        if !fm.has_resolve_reference {
            return None;
        }
        let type_to_use = self.get_type_to_use(parent_name);
        let mapped_type = self.apply_maybe(&type_to_use);
        let ctx_type = self.get_context_type(parent_name, "__resolveReference", &[]);
        let modifier = if avoid_resolver_optionals { "" } else { "?" };
        Some(indent(
            &format!(
                "__resolveReference{modifier}: ReferenceResolver<{mapped_type} | FederationReferenceType, FederationReferenceType, {ctx_type}>;"
            ),
            1,
        ))
    }

    fn visit_directive(&mut self, d: &DirectiveDef) -> Option<String> {
        if SPECIFIED_DIRECTIVES.contains(&d.name.as_str())
            || self.federation.skip_directive(&d.name)
        {
            return None;
        }
        let directive_name = self.convert_name_suffix(&d.name, "DirectiveResolver", false);
        let directive_args_name = self.convert_name_suffix(&d.name, "DirectiveArgs", false);
        self.collected_directive_resolvers.insert(
            d.name.clone(),
            format!("{directive_name}<any, any, ContextType>"),
        );

        let args_content = if !d.args.is_empty() {
            let lines: Vec<String> = d
                .args
                .iter()
                .map(|a| indent(&self.format_directive_arg(a), 1))
                .collect();
            format!("{{\n{};\n}}", lines.join(";\n"))
        } else {
            "{ }".to_string()
        };

        let args_decl = Decl::new()
            .export(!self.cfg.no_export)
            .kind("type")
            .name(directive_args_name.clone())
            .content(args_content)
            .string();

        let resolver_decl = Decl::new()
            .export(!self.cfg.no_export)
            .kind("type")
            .name(directive_name)
            .name_generics(format!(
                "<Result, Parent, ContextType = {}, Args = {directive_args_name}>",
                self.context_type.ty
            ))
            .content("DirectiveResolverFn<Result, Parent, ContextType, Args>")
            .string();

        Some(format!("{args_decl}\n{resolver_decl}"))
    }

    fn format_directive_arg(&self, a: &InputValue) -> String {
        let base_name = a.ty.named();
        let base = if self.scalars.contains_key(base_name) {
            self.get_scalar_input(base_name)
        } else if let Some(ev) = self
            .enum_values
            .get(base_name)
            .filter(|e| e.source_file.is_some())
        {
            ev.type_identifier_converted.clone()
        } else if self.schema.is_enum(base_name) {
            format!(
                "{}{}",
                self.ns_prefix(),
                convert_enum_type_name(self.cfg, base_name)
            )
        } else {
            self.convert_name_ns(base_name, true)
        };
        let ty = self.wrap_ast_type_with_maybe(&base, &a.ty);
        let ao = self.cfg.avoid_optionals.for_resolvers();
        let has_default = a.default_value.is_some();
        let non_null = a.ty.is_non_null();
        let optional =
            ((ao.object || !ao.default_value) && has_default) || (!ao.object && !non_null);
        format!("{}{}: {ty}", a.name, if optional { "?" } else { "" })
    }

    fn visit_object(&mut self, t: &NamedType, fields: &[FieldDef]) -> Option<String> {
        let has_resolve_ref = self
            .federation
            .meta
            .get(&t.name)
            .is_some_and(|m| m.has_resolve_reference);
        let generated_fields: Vec<&FieldDef> = fields
            .iter()
            .filter(|f| self.federation.should_generate_field(t, f))
            .collect();
        if generated_fields.is_empty() && !has_resolve_ref {
            return None;
        }

        let ao = self.cfg.avoid_optionals.for_resolvers();
        let is_query = self.schema.query_type.as_deref() == Some(t.name.as_str());
        let is_mutation = self.schema.mutation_type.as_deref() == Some(t.name.as_str());
        let is_subscription = self.schema.subscription_type.as_deref() == Some(t.name.as_str());
        let is_root = is_query || is_mutation || is_subscription;
        let avoid_opt = (is_query && ao.query)
            || (is_mutation && ao.mutation)
            || (is_subscription && ao.subscription)
            || (!is_root && ao.resolvers);

        let mut field_lines: Vec<String> = Vec::new();
        if has_resolve_ref {
            if let Some(line) = self.print_resolve_reference_field(&t.name, avoid_opt) {
                field_lines.push(line);
            }
        }
        for f in generated_fields {
            field_lines.push(self.print_field_resolver(&t.name, f, avoid_opt));
        }
        if !is_root && self.types_with_is_type_of.contains(&t.name) {
            field_lines.push(indent(
                &format!(
                    "{}isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;",
                    self.internal_prefix()
                ),
                1,
            ));
        }
        if field_lines.is_empty() {
            return None;
        }

        let name = self.convert_name_suffix(&t.name, self.resolver_suffix(), false);
        let parent_type = self.get_parent_type_to_use(&t.name);
        let mut generics = vec![
            format!("ContextType = {}", self.context_type.ty),
            self.transform_parent_generic(&parent_type),
        ];
        if self.federation.meta.get(&t.name).is_some() {
            let fed_ref_type = format!(
                "{}['{}']",
                convert_type_name(self.cfg, "FederationReferenceTypes"),
                t.name
            );
            generics.push(format!(
                "FederationReferenceType extends {fed_ref_type} = {fed_ref_type}"
            ));
        }

        self.collected_resolvers
            .insert(t.name.clone(), format!("{name}<ContextType>"));

        Some(
            self.make_decl()
                .kind("type")
                .name(name)
                .name_generics(format!("<{}>", generics.join(", ")))
                .block(field_lines.join("\n"))
                .string(),
        )
    }

    fn visit_union(&mut self, t: &NamedType, members: &[String]) -> String {
        let name = self.convert_name_suffix(&t.name, self.resolver_suffix(), false);
        let possible = members
            .iter()
            .map(|m| format!("'{m}'"))
            .collect::<Vec<_>>()
            .join(" | ");
        self.collected_resolvers
            .insert(t.name.clone(), format!("{name}<ContextType>"));
        let parent_type = self.get_parent_type_to_use(&t.name);
        let opt = if self.cfg.optional_resolve_type {
            "?"
        } else {
            ""
        };
        let line = indent(
            &format!(
                "{}resolveType{opt}: TypeResolveFn<{possible}, ParentType, ContextType>;",
                self.internal_prefix()
            ),
            1,
        );
        self.make_decl()
            .kind("type")
            .name(name)
            .name_generics(format!(
                "<ContextType = {}, {}>",
                self.context_type.ty,
                self.transform_parent_generic(&parent_type)
            ))
            .block(line)
            .string()
    }

    fn visit_interface(&mut self, t: &NamedType, fields: &[FieldDef]) -> String {
        let name = self.convert_name_suffix(&t.name, self.resolver_suffix(), false);
        let impls = self.schema.possible_types(&t.name);
        let possible = if impls.is_empty() {
            "null".to_string()
        } else {
            impls
                .iter()
                .map(|m| format!("'{m}'"))
                .collect::<Vec<_>>()
                .join(" | ")
        };
        self.collected_resolvers
            .insert(t.name.clone(), format!("{name}<ContextType>"));
        let parent_type = self.get_parent_type_to_use(&t.name);
        let mut generics = vec![
            format!("ContextType = {}", self.context_type.ty),
            self.transform_parent_generic(&parent_type),
        ];
        if self.federation.meta.get(&t.name).is_some() {
            let fed_ref_type = format!(
                "{}['{}']",
                convert_type_name(self.cfg, "FederationReferenceTypes"),
                t.name
            );
            generics.push(format!(
                "FederationReferenceType extends {fed_ref_type} = {fed_ref_type}"
            ));
        }

        let opt = if self.cfg.optional_resolve_type {
            "?"
        } else {
            ""
        };
        let mut block_fields = vec![indent(
            &format!(
                "{}resolveType{opt}: TypeResolveFn<{possible}, ParentType, ContextType>;",
                self.internal_prefix()
            ),
            1,
        )];

        let ao_resolvers = self.cfg.avoid_optionals.for_resolvers().resolvers;
        if let Some(ref_line) = self.print_resolve_reference_field(&t.name, ao_resolvers) {
            block_fields.push(ref_line);
        }
        if self.cfg.add_interface_field_resolver_types {
            for f in fields {
                if self.federation.should_generate_field(t, f) {
                    block_fields.push(self.print_field_resolver(&t.name, f, ao_resolvers));
                }
            }
        }

        self.make_decl()
            .kind("type")
            .name(name)
            .name_generics(format!("<{}>", generics.join(", ")))
            .block(block_fields.join("\n"))
            .string()
    }

    fn visit_scalar(&mut self, t: &NamedType) -> Option<String> {
        if t.built_in || self.federation.skip_scalar(&t.name) {
            return None;
        }
        self.has_scalars = true;
        self.collected_resolvers
            .insert(t.name.clone(), "GraphQLScalarType".to_string());
        let base_name = self.get_type_to_use(&t.name);
        let scalar_cfg_name = self.convert_name_suffix(&t.name, "ScalarConfig", false);
        Some(
            Decl::new()
                .export(!self.cfg.no_export)
                .kind("interface")
                .name(scalar_cfg_name)
                .name_generics(format!(
                    " extends GraphQLScalarTypeConfig<{base_name}, any>"
                ))
                .block(indent(&format!("name: '{}';", t.name), 1))
                .string(),
        )
    }

    fn visit_enum(&mut self, t: &NamedType, values: &[crate::schema::EnumValue]) -> Option<String> {
        if !self.mappers.contains_key(&t.name) && !self.enum_values.contains_key(&t.name) {
            return None;
        }
        let name = self.convert_name_suffix(&t.name, self.resolver_suffix(), false);
        self.collected_resolvers
            .insert(t.name.clone(), name.clone());
        let ao_resolvers = self.cfg.avoid_optionals.for_resolvers().resolvers;
        let content = if let Some(mapped_values) = self
            .enum_values
            .get(&t.name)
            .and_then(|e| e.mapped_values.as_ref())
        {
            let pairs: Vec<String> = values
                .iter()
                .map(|v| {
                    let has_mapping = mapped_values.contains_key(&v.name);
                    let opt = if has_mapping || ao_resolvers { "" } else { "?" };
                    let rendered = match mapped_values.get(&v.name) {
                        Some(crate::config::EnumValueScalar::Int(n)) => n.to_string(),
                        Some(crate::config::EnumValueScalar::String(s)) => format!("'{s}'"),
                        None => format!("'{}'", v.name),
                    };
                    format!("{}{opt}: {rendered}", v.name)
                })
                .collect();
            format!("{{ {} }}", pairs.join(", "))
        } else {
            let pairs: Vec<String> = values
                .iter()
                .map(|v| format!("{}{}: any", v.name, if ao_resolvers { "" } else { "?" }))
                .collect();
            self.add_global_decl(ENUM_RESOLVERS_SIGNATURE);
            format!(
                "EnumResolverSignature<{{ {} }}, {}>",
                pairs.join(", "),
                self.get_type_to_use(&t.name)
            )
        };
        Some(
            self.make_decl()
                .kind("type")
                .name(name)
                .content(content)
                .string(),
        )
    }

    fn build_root_resolver(&self) -> String {
        let name = convert_type_name(
            self.cfg,
            self.cfg
                .all_resolvers_type_name
                .as_deref()
                .unwrap_or("Resolvers"),
        );
        let ao_resolvers = self.cfg.avoid_optionals.for_resolvers().resolvers;
        let opt = if ao_resolvers { "" } else { "?" };
        let block = self
            .collected_resolvers
            .iter()
            .map(|(k, v)| indent(&format!("{k}{opt}: {v};"), 1))
            .collect::<Vec<_>>()
            .join("\n");
        self.make_decl()
            .kind("type")
            .name(name)
            .name_generics(format!("<ContextType = {}>", self.context_type.ty))
            .block(block)
            .string()
    }

    fn build_all_directive_resolvers(&self) -> String {
        if self.collected_directive_resolvers.is_empty() {
            return String::new();
        }
        let name = convert_type_name(self.cfg, "DirectiveResolvers");
        let ao_resolvers = self.cfg.avoid_optionals.for_resolvers().resolvers;
        let opt = if ao_resolvers { "" } else { "?" };
        let block = self
            .collected_directive_resolvers
            .iter()
            .map(|(k, v)| indent(&format!("{k}{opt}: {v};"), 1))
            .collect::<Vec<_>>()
            .join("\n");
        self.make_decl()
            .kind("type")
            .name(name)
            .name_generics(format!("<ContextType = {}>", self.context_type.ty))
            .block(block)
            .string()
    }

    fn mappers_imports(&self) -> Vec<String> {
        let mut grouped: OrderedMap<Vec<(String, bool)>> = OrderedMap::new();
        let is_enum_imported = |identifier: &str, source: &str| -> bool {
            self.enum_values.values().any(|ev| {
                ev.source_file.as_deref() == Some(source)
                    && ev.type_identifier_converted == identifier
            })
        };
        let mut add_mapper = |source: &str, identifier: String, as_default: bool| {
            let exists_in_group = grouped
                .get(source)
                .is_some_and(|list| list.iter().any(|(id, _)| id == &identifier));
            if !exists_in_group && !is_enum_imported(&identifier, source) {
                if let Some(list) = grouped.values.get_mut(source) {
                    list.push((identifier, as_default));
                } else {
                    grouped.insert(source.to_string(), vec![(identifier, as_default)]);
                }
            }
        };

        for m in self.mappers.values() {
            if m.is_external {
                add_mapper(
                    &m.source,
                    strip_mapper_type_interpolation(&m.import),
                    m.is_default,
                );
            }
        }
        if self.context_type.is_external {
            add_mapper(
                &self.context_type.source,
                self.context_type.import.clone(),
                self.context_type.is_default,
            );
        }
        if self.root_value_type.is_external {
            add_mapper(
                &self.root_value_type.source,
                self.root_value_type.import.clone(),
                self.root_value_type.is_default,
            );
        }
        if let Some(dm) = &self.default_mapper {
            if dm.is_external {
                add_mapper(
                    &dm.source,
                    strip_mapper_type_interpolation(&dm.import),
                    dm.is_default,
                );
            }
        }
        for m in self.field_context_types.values() {
            if m.is_external {
                add_mapper(&m.source, m.import.clone(), m.is_default);
            }
        }
        for m in self.directive_context_types.values() {
            if m.is_external {
                add_mapper(&m.source, m.import.clone(), m.is_default);
            }
        }

        let mut out = Vec::new();
        for (source, list) in grouped.iter() {
            if let Some(stmt) = build_mapper_import(source, list, self.cfg.use_type_imports) {
                out.push(stmt);
            }
        }
        out
    }
}

/// Emits the `@graphql-codegen/typescript-resolvers` backend plugin output byte-for-byte.
pub fn resolvers_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    let mut graphql_imports: Vec<&str> = Vec::new();
    if cfg.custom_resolve_info.is_none() {
        graphql_imports.push("GraphQLResolveInfo");
    }
    let no_schema_stitching = cfg.no_schema_stitching.unwrap_or(true);
    let import_type = if cfg.use_type_imports {
        "import type"
    } else {
        "import"
    };
    let empty_object_type = "Record<PropertyKey, never>";

    let mut prepend: Vec<String> = Vec::new();
    let mut defs_to_include: Vec<String> = Vec::new();
    let mut dir_resolver_map: OrderedMap<String> = OrderedMap::new();

    for (dir_name, raw_mapper) in &cfg.directive_resolver_mappings {
        let parsed = parse_mapper(raw_mapper, None, None);
        let cap = capitalize_first(dir_name);
        let fn_name = format!("ResolverFn{cap}");
        let fn_usage = format!("{fn_name}<TResult, TParent, TContext, TArgs>");
        let with_resolve_usage =
            format!("Resolver{cap}WithResolve<TResult, TParent, TContext, TArgs>");
        let with_resolve = format!(
            "\nexport type Resolver{cap}WithResolve<TResult, TParent, TContext, TArgs> = {{\n  resolve: {fn_name}<TResult, TParent, TContext, TArgs>;\n}};"
        );
        let resolver_type_name = format!("Resolver{cap}");
        let resolver_type = format!(
            "export type {resolver_type_name}<TResult, TParent = {empty_object_type}, TContext = {empty_object_type}, TArgs = {empty_object_type}> ="
        );
        if parsed.is_external {
            if parsed.is_default {
                prepend.push(format!("{import_type} {fn_name} from '{}';", parsed.source));
            } else {
                let alias = if parsed.import == fn_name {
                    String::new()
                } else {
                    format!("as {fn_name} ")
                };
                prepend.push(format!(
                    "{import_type} {{ {} {alias}}} from '{}';",
                    parsed.import, parsed.source
                ));
            }
            prepend.push(format!(
                "export{} {{ {fn_name} }};",
                if cfg.use_type_imports { " type" } else { "" }
            ));
        } else {
            defs_to_include.push(format!(
                "export type {fn_name}<TResult, TParent, TContext, TArgs> = {}",
                parsed.ty
            ));
        }
        if cfg.make_resolver_type_callable {
            defs_to_include.push(format!("{resolver_type} {fn_usage};"));
        } else {
            defs_to_include.push(with_resolve);
            defs_to_include.push(format!(
                "{resolver_type} {fn_usage} | {with_resolve_usage};"
            ));
        }
        dir_resolver_map.insert(dir_name.clone(), resolver_type_name);
    }

    let federation = FederationState::build(schema, cfg)?;
    let scalar_rows = scalar_table_parsed(schema, cfg, false)?;
    let scalars: HashMap<String, ParsedScalarRow> = scalar_rows
        .into_iter()
        .map(|r| (r.name.clone(), r))
        .collect();
    let enum_values = parse_enum_values(schema, cfg)?;
    let mut mappers: OrderedMap<ParsedMapper> = OrderedMap::new();
    for (k, v) in cfg.mappers.iter() {
        mappers.insert(
            k.clone(),
            parse_mapper(v, Some(k), cfg.mapper_type_suffix.as_deref()),
        );
    }
    let context_type = parse_mapper(
        cfg.context_type.as_deref().unwrap_or("any"),
        Some("ContextType"),
        None,
    );
    let root_value_type = parse_mapper(
        cfg.root_value_type.as_deref().unwrap_or(empty_object_type),
        Some("RootValueType"),
        None,
    );
    let default_mapper = cfg
        .default_mapper
        .as_deref()
        .map(|d| parse_mapper(d, Some("DefaultMapperType"), None));
    let field_context_types = parse_context_type_list(&cfg.field_context_types);
    let directive_context_types = parse_context_type_list(&cfg.directive_context_types);

    let active_type_names = active_schema_type_names(schema, cfg.federation);
    let mut root_type_names = HashSet::new();
    if let Some(q) = &schema.query_type {
        root_type_names.insert(q.clone());
    }
    if let Some(m) = &schema.mutation_type {
        root_type_names.insert(m.clone());
    }
    if let Some(s) = &schema.subscription_type {
        root_type_names.insert(s.clone());
    }

    let mut types_with_is_type_of = HashSet::new();
    for name in &active_type_names {
        if let Some(t) = schema.get(name) {
            match &t.def {
                TypeDef::Union(members) => {
                    for m in members {
                        types_with_is_type_of.insert(m.clone());
                    }
                }
                TypeDef::Interface(_) => {
                    for impl_t in schema.possible_types(name) {
                        types_with_is_type_of.insert(impl_t.to_string());
                    }
                }
                _ => {}
            }
        }
    }

    let mut ctx = ResolverCtx {
        schema,
        cfg,
        federation,
        scalars,
        enum_values,
        mappers,
        context_type,
        root_value_type,
        default_mapper,
        field_context_types,
        directive_context_types,
        directive_resolver_mappings: dir_resolver_map,
        active_type_names: active_type_names.clone(),
        root_type_names,
        types_with_is_type_of,
        should_map_type_cache: HashMap::new(),
        abstract_check_cache: HashMap::new(),
        global_declarations: Vec::new(),
        has_referenced_union_types: false,
        has_referenced_interface_types: false,
        has_scalars: false,
        collected_resolvers: OrderedMap::new(),
        collected_directive_resolvers: OrderedMap::new(),
    };

    if !ctx.mappers.is_empty() {
        for name in &active_type_names {
            let mut during = Vec::new();
            let res = ctx.should_map_type(name, &mut during);
            ctx.should_map_type_cache.insert(name.clone(), res);
        }
    }

    let resolvers_types_map = ctx.create_resolvers_fields(false);
    let resolvers_parent_types_map = ctx.create_resolvers_fields(true);
    let resolvers_union_types_str = ctx.build_resolvers_union_types();
    let resolvers_interface_types_str = ctx.build_resolvers_interface_types();

    // Visit schema AST in getDocumentNodeFromSchema order: directives first, then types
    let mut visited_defs: Vec<String> = Vec::new();
    for d in &schema.directive_defs {
        if let Some(s) = ctx.visit_directive(d) {
            visited_defs.push(s);
        }
    }
    for name in &active_type_names {
        let Some(t) = schema.get(name) else {
            continue;
        };
        if t.built_in {
            continue;
        }
        match &t.def {
            TypeDef::Object(o) => {
                if let Some(s) = ctx.visit_object(t, &o.fields) {
                    visited_defs.push(s);
                }
            }
            TypeDef::Interface(o) => {
                visited_defs.push(ctx.visit_interface(t, &o.fields));
            }
            TypeDef::Union(members) => {
                visited_defs.push(ctx.visit_union(t, members));
            }
            TypeDef::Enum(values) => {
                if let Some(s) = ctx.visit_enum(t, values) {
                    visited_defs.push(s);
                }
            }
            TypeDef::Scalar => {
                if let Some(s) = ctx.visit_scalar(t) {
                    visited_defs.push(s);
                }
            }
            TypeDef::InputObject(_) => {}
        }
    }

    let opt_info = if cfg.optional_info_argument { "?" } else { "" };
    let ns_prefix = ctx.ns_prefix();

    if ctx.federation.has_federation() {
        defs_to_include.push(format!(
            "export type ReferenceResolver<TResult, TReference, TContext> = (\n      reference: TReference,\n      context: TContext,\n      info{opt_info}: GraphQLResolveInfo\n    ) => Promise<TResult> | TResult;"
        ));
        defs_to_include.push(format!(
            "\n      type ScalarCheck<T, S> = S extends true ? T : NullableCheck<T, S>;\n      type NullableCheck<T, S> = {ns_prefix}Maybe<T> extends T ? {ns_prefix}Maybe<ListCheck<NonNullable<T>, S>> : ListCheck<T, S>;\n      type ListCheck<T, S> = T extends (infer U)[] ? NullableCheck<U, S>[] : GraphQLRecursivePick<T, S>;\n      export type GraphQLRecursivePick<T, S> = {{ [K in keyof T & keyof S]: ScalarCheck<T[K], S[K]> }};\n    "
        ));
    }

    let resolver_with_resolve = "\nexport type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {\n  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;\n};";
    let resolver_type = format!(
        "export type Resolver<TResult, TParent = {empty_object_type}, TContext = {empty_object_type}, TArgs = {empty_object_type}> ="
    );
    let resolver_fn_usage = "ResolverFn<TResult, TParent, TContext, TArgs>";
    let resolver_with_resolve_usage = "ResolverWithResolve<TResult, TParent, TContext, TArgs>";

    if !cfg.make_resolver_type_callable {
        defs_to_include.push(resolver_with_resolve.to_string());
    }
    if no_schema_stitching {
        let defs = if cfg.make_resolver_type_callable {
            format!("{resolver_type} {resolver_fn_usage};")
        } else {
            format!("{resolver_type} {resolver_fn_usage} | {resolver_with_resolve_usage};")
        };
        defs_to_include.push(defs);
    } else {
        let legacy = "\nexport type LegacyStitchingResolver<TResult, TParent, TContext, TArgs> = {\n  fragment: string;\n  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;\n};";
        let new_st = "\nexport type NewStitchingResolver<TResult, TParent, TContext, TArgs> = {\n  selectionSet: string | ((fieldNode: FieldNode) => SelectionSetNode);\n  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;\n};";
        let st_union = "export type StitchingResolver<TResult, TParent, TContext, TArgs> = LegacyStitchingResolver<TResult, TParent, TContext, TArgs> | NewStitchingResolver<TResult, TParent, TContext, TArgs>;";
        let st_usage = "StitchingResolver<TResult, TParent, TContext, TArgs>";
        let lines = [
            legacy.to_string(),
            new_st.to_string(),
            st_union.to_string(),
            resolver_type,
            format!("  | {resolver_fn_usage}"),
            if cfg.make_resolver_type_callable {
                String::new()
            } else {
                format!("  | {resolver_with_resolve_usage}")
            },
            format!("  | {st_usage};"),
        ];
        defs_to_include.push(lines.join("\n"));
        graphql_imports.push("SelectionSetNode");
        graphql_imports.push("FieldNode");
    }

    if let Some(custom_fn) = &cfg.custom_resolver_fn {
        let parsed = parse_mapper(custom_fn, None, None);
        if parsed.is_external {
            if parsed.is_default {
                prepend.push(format!(
                    "{import_type} ResolverFn from '{}';",
                    parsed.source
                ));
            } else {
                let alias = if parsed.import == "ResolverFn" {
                    ""
                } else {
                    "as ResolverFn "
                };
                prepend.push(format!(
                    "{import_type} {{ {} {alias}}} from '{}';",
                    parsed.import, parsed.source
                ));
            }
            prepend.push(format!(
                "export{} {{ ResolverFn }};",
                if cfg.use_type_imports { " type" } else { "" }
            ));
        } else {
            prepend.push(format!(
                "export type ResolverFn<TResult, TParent, TContext, TArgs> = {}",
                parsed.ty
            ));
        }
    } else {
        defs_to_include.push(format!(
            "\nexport type ResolverFn<TResult, TParent, TContext, TArgs> = (\n  parent: TParent,\n  args: TArgs,\n  context: TContext,\n  info{opt_info}: GraphQLResolveInfo\n) => Promise<TResult> | TResult;"
        ));
    }

    let index_signature = if cfg.use_index_signature {
        "export type WithIndex<TObject> = TObject & Record<string, any>;\nexport type ResolversObject<TObject> = WithIndex<TObject>;"
    } else {
        ""
    };
    let wrapper_sig = format!(
        "export type ResolverTypeWrapper<T> = {};",
        cfg.resolver_type_wrapper_signature
            .as_deref()
            .unwrap_or("Promise<T> | T")
    );

    let header = format!(
        "{index_signature}\n\n{wrapper_sig}\n\n{}\n\n\
export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (\n  parent: TParent,\n  args: TArgs,\n  context: TContext,\n  info{opt_info}: GraphQLResolveInfo\n) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;\n\n\
export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (\n  parent: TParent,\n  args: TArgs,\n  context: TContext,\n  info{opt_info}: GraphQLResolveInfo\n) => TResult | Promise<TResult>;\n\n\
export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {{\n  subscribe: SubscriptionSubscribeFn<{{ [key in TKey]: TResult }}, TParent, TContext, TArgs>;\n  resolve?: SubscriptionResolveFn<TResult, {{ [key in TKey]: TResult }}, TContext, TArgs>;\n}}\n\n\
export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {{\n  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;\n  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;\n}}\n\n\
export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =\n  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>\n  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;\n\n\
export type SubscriptionResolver<TResult, TKey extends string, TParent = {empty_object_type}, TContext = {empty_object_type}, TArgs = {empty_object_type}> =\n  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)\n  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;\n\n\
export type TypeResolveFn<TTypes, TParent = {empty_object_type}, TContext = {empty_object_type}> = (\n  parent: TParent,\n  context: TContext,\n  info{opt_info}: GraphQLResolveInfo\n) => {ns_prefix}Maybe<TTypes> | Promise<{ns_prefix}Maybe<TTypes>>;\n\n\
export type IsTypeOfResolverFn<T = {empty_object_type}, TContext = {empty_object_type}> = (obj: T, context: TContext, info{opt_info}: GraphQLResolveInfo) => boolean | Promise<boolean>;\n\n\
export type NextResolverFn<T> = () => Promise<T>;\n\n\
export type DirectiveResolverFn<TResult = {empty_object_type}, TParent = {empty_object_type}, TContext = {empty_object_type}, TArgs = {empty_object_type}> = (\n  next: NextResolverFn<TResult>,\n  parent: TParent,\n  args: TArgs,\n  context: TContext,\n  info{opt_info}: GraphQLResolveInfo\n) => TResult | Promise<TResult>;\n",
        defs_to_include.join("\n")
    );

    let federation_types = ctx.build_federation_types();
    let federation_ref_types = ctx.build_federation_reference_types();
    let resolvers_type_mapping = ctx
        .make_decl()
        .kind("type")
        .name(convert_type_name(cfg, "ResolversTypes"))
        .comment(Some(
            "Mapping between all available schema types and the resolvers types",
        ))
        .block(
            resolvers_types_map
                .iter()
                .map(|(k, v)| indent(&format!("{k}: {v};"), 1))
                .collect::<Vec<_>>()
                .join("\n"),
        )
        .string();
    let resolvers_parent_type_mapping = ctx
        .make_decl()
        .kind("type")
        .name(convert_type_name(cfg, "ResolversParentTypes"))
        .comment(Some(
            "Mapping between all available schema types and the resolvers parents",
        ))
        .block(
            resolvers_parent_types_map
                .iter()
                .map(|(k, v)| indent(&format!("{k}: {v};"), 1))
                .collect::<Vec<_>>()
                .join("\n"),
        )
        .string();

    if ctx.has_scalars {
        graphql_imports.push("GraphQLScalarType");
        graphql_imports.push("GraphQLScalarTypeConfig");
    }
    if !graphql_imports.is_empty() {
        prepend.push(format!(
            "{import_type} {{ {} }} from 'graphql';",
            graphql_imports.join(", ")
        ));
    }
    if let Some(custom_info) = &cfg.custom_resolve_info {
        let parsed = parse_mapper(custom_info, None, None);
        if parsed.is_external {
            if parsed.is_default {
                prepend.push(format!(
                    "{import_type} GraphQLResolveInfo from '{}'",
                    parsed.source
                ));
            }
            let alias = if parsed.import == "GraphQLResolveInfo" {
                ""
            } else {
                "as GraphQLResolveInfo"
            };
            prepend.push(format!(
                "{import_type} {{ {} {alias} }} from '{}';",
                parsed.import, parsed.source
            ));
        } else {
            prepend.push(format!("type GraphQLResolveInfo = {}", parsed.ty));
        }
    }
    prepend.extend(ctx.mappers_imports());
    prepend.extend(ctx.global_declarations.clone());

    let root_resolver = ctx.build_root_resolver();
    let directive_resolvers = ctx.build_all_directive_resolvers();

    let mut content_parts: Vec<String> = vec![
        header,
        federation_types,
        federation_ref_types,
        resolvers_union_types_str,
        resolvers_interface_types_str,
        resolvers_type_mapping,
        resolvers_parent_type_mapping,
    ];
    content_parts.extend(visited_defs);
    content_parts.push(root_resolver);
    content_parts.push(directive_resolvers);

    Ok(PluginOutput {
        prepend,
        content: content_parts.join("\n"),
        append: Vec::new(),
    })
}
