//! Semantic schema built from SDL documents.
//!
//! Mirrors what upstream feeds its plugins: definitions and `extend` extensions are merged
//! (like `@graphql-tools/merge`), then every list is sorted with graphql-js
//! `lexicographicSortSchema` semantics (types, fields, arguments, enum values, input fields,
//! implemented interfaces and union members, all by `naturalCompare`).

use crate::ast::{self, Definition, Directive, OperationKind, Type, TypeDefinition, Value};
use crate::naming::natural_compare;
use crate::CodegenError;
use std::collections::{BTreeMap, HashMap};

pub const BUILT_IN_SCALARS: [&str; 5] = ["ID", "String", "Boolean", "Int", "Float"];

/// Apollo Federation v2 directive names supported as first-class schema metadata.
pub const FEDERATION_V2_DIRECTIVES: [&str; 12] = [
    "key",
    "external",
    "requires",
    "provides",
    "shareable",
    "inaccessible",
    "override",
    "tag",
    "extends",
    "interfaceObject",
    "composeDirective",
    "link",
];

#[derive(Debug, Clone)]
pub struct Schema {
    /// All named types (built-in scalars included), sorted by `naturalCompare`.
    pub types: Vec<NamedType>,
    index: HashMap<String, usize>,
    /// Optional schema-level description from `"""...""" schema { ... }`.
    pub description: Option<String>,
    pub query_type: Option<String>,
    pub mutation_type: Option<String>,
    pub subscription_type: Option<String>,
    /// Schema-level directives (e.g. Apollo Federation v2 `@link`, `@composeDirective`).
    pub directives: Vec<Directive>,
    /// User-declared `directive @foo(...) on ...` definitions, sorted by `naturalCompare`.
    pub directive_defs: Vec<DirectiveDef>,
    /// Abstract type name -> possible object type names (sorted).
    possible: HashMap<String, Vec<String>>,
    /// Implicit `__schema` / `__type` meta-fields of the query root type (graphql-js
    /// `SchemaMetaFieldDef` / `TypeMetaFieldDef`).
    meta_fields: Vec<FieldDef>,
}

/// graphql-js 17 `introspectionTypes`, as printed by `printIntrospectionSchema` (field and enum
/// value declaration order preserved).
const INTROSPECTION_SDL: &str = include_str!("introspection_types.graphql");

/// Parses [`INTROSPECTION_SDL`] into built-in named types (unsorted, `built_in: true`).
fn introspection_types() -> Result<&'static [NamedType], CodegenError> {
    static CACHE: std::sync::OnceLock<Result<Vec<NamedType>, String>> = std::sync::OnceLock::new();
    let cached = CACHE.get_or_init(|| {
        let doc = crate::parser::parse_document(INTROSPECTION_SDL).map_err(|e| e.to_string())?;
        let mut pending: BTreeMap<String, Pending> = BTreeMap::new();
        let mut order: Vec<String> = Vec::new();
        for def in &doc.definitions {
            if let Definition::Type(t) = def {
                merge_type(&mut pending, &mut order, t, false).map_err(|e| e.to_string())?;
            }
        }
        let mut types: Vec<NamedType> = order
            .iter()
            .filter_map(|name| pending.remove(name))
            .map(|p| NamedType {
                name: p.name,
                description: p.description,
                built_in: true,
                directives: p.directives,
                def: p.def,
            })
            .collect();
        // `printIntrospectionSchema` walks the (lexicographically sorted) schema type map, so
        // the types come out by name; their fields and enum values keep declaration order.
        types.sort_by(|a, b| natural_compare(&a.name, &b.name));
        Ok(types)
    });
    match cached {
        Ok(types) => Ok(types.as_slice()),
        Err(e) => Err(CodegenError::Schema(format!(
            "internal: invalid introspection SDL: {e}"
        ))),
    }
}

/// graphql-js `GraphQLSchema` type-map order of the introspection types for a schema built
/// from an SDL AST (`collectReferencedTypes` depth-first walk from `__Schema`).
pub const INTROSPECTION_TYPES_DISCOVERY_ORDER: [&str; 8] = [
    "__Schema",
    "__Type",
    "__TypeKind",
    "__Field",
    "__InputValue",
    "__EnumValue",
    "__Directive",
    "__DirectiveLocation",
];

/// Names of graphql-js introspection types, in sorted type-map (`naturalCompare`) order.
pub fn introspection_type_names() -> Vec<&'static str> {
    introspection_types()
        .map(|types| types.iter().map(|t| t.name.as_str()).collect())
        .unwrap_or_default()
}

fn meta_field(name: &str, ty: Type, args: Vec<InputValue>, description: &str) -> FieldDef {
    FieldDef {
        name: name.to_string(),
        description: Some(description.to_string()),
        args,
        ty,
        deprecation: None,
        directives: Vec::new(),
    }
}

fn root_meta_fields() -> Vec<FieldDef> {
    let non_null = |name: &str| Type::NonNull(Box::new(Type::Named(name.to_string())));
    vec![
        meta_field(
            "__schema",
            non_null("__Schema"),
            Vec::new(),
            "Access the current type schema of this server.",
        ),
        meta_field(
            "__type",
            Type::Named("__Type".to_string()),
            vec![InputValue {
                name: "name".to_string(),
                description: None,
                ty: non_null("String"),
                default_value: None,
                deprecation: None,
                directives: Vec::new(),
            }],
            "Request the type information of a single type.",
        ),
    ]
}

#[derive(Debug, Clone)]
pub struct DirectiveDef {
    pub name: String,
    pub description: Option<String>,
    pub args: Vec<InputValue>,
    pub directives: Vec<Directive>,
    pub repeatable: bool,
    pub locations: Vec<String>,
}

#[derive(Debug, Clone)]
pub struct NamedType {
    pub name: String,
    pub description: Option<String>,
    pub built_in: bool,
    pub directives: Vec<Directive>,
    pub def: TypeDef,
}

#[derive(Debug, Clone)]
pub enum TypeDef {
    Scalar,
    Object(ObjectDef),
    Interface(ObjectDef),
    Union(Vec<String>),
    Enum(Vec<EnumValue>),
    InputObject(InputObjectDef),
}

#[derive(Debug, Clone, Default)]
pub struct ObjectDef {
    pub interfaces: Vec<String>,
    pub fields: Vec<FieldDef>,
}

#[derive(Debug, Clone)]
pub struct FieldDef {
    pub name: String,
    pub description: Option<String>,
    pub args: Vec<InputValue>,
    pub ty: Type,
    pub deprecation: Option<String>,
    pub directives: Vec<Directive>,
}

#[derive(Debug, Clone)]
pub struct InputValue {
    pub name: String,
    pub description: Option<String>,
    pub ty: Type,
    pub default_value: Option<Value>,
    pub deprecation: Option<String>,
    pub directives: Vec<Directive>,
}

#[derive(Debug, Clone)]
pub struct EnumValue {
    pub name: String,
    pub description: Option<String>,
    pub deprecation: Option<String>,
    pub directives: Vec<Directive>,
}

#[derive(Debug, Clone, Default)]
pub struct InputObjectDef {
    pub fields: Vec<InputValue>,
    pub one_of: bool,
}

/// `getDeprecationReason()` of visitor-plugin-common: the first argument when it is a string,
/// otherwise the fixed fallback text.
fn deprecation(directives: &[Directive]) -> Option<String> {
    let directive = directives.iter().find(|d| d.name == "deprecated")?;
    match directive.arguments.first().map(|a| &a.value) {
        Some(Value::String { value, .. }) => Some(value.clone()),
        _ => Some("Field no longer supported".to_string()),
    }
}

fn convert_input_value(v: &ast::InputValueDefinition) -> InputValue {
    InputValue {
        name: v.name.clone(),
        description: v.description.clone(),
        ty: v.ty.clone(),
        default_value: v.default_value.clone(),
        deprecation: deprecation(&v.directives),
        directives: v.directives.clone(),
    }
}

fn convert_field(f: &ast::FieldDefinition) -> FieldDef {
    FieldDef {
        name: f.name.clone(),
        description: f.description.clone(),
        args: f.arguments.iter().map(convert_input_value).collect(),
        ty: f.ty.clone(),
        deprecation: deprecation(&f.directives),
        directives: f.directives.clone(),
    }
}

/// Type under construction (definitions + extensions merged in source order).
struct Pending {
    name: String,
    description: Option<String>,
    defined: bool,
    directives: Vec<Directive>,
    def: TypeDef,
}

fn same_directive(a: &Directive, b: &Directive) -> bool {
    a.name == b.name
        && a.arguments.len() == b.arguments.len()
        && a.arguments
            .iter()
            .zip(b.arguments.iter())
            .all(|(x, y)| x.name == y.name && x.value == y.value)
}

fn push_unique_directives(target: &mut Vec<Directive>, incoming: &[Directive]) {
    for d in incoming {
        if !target.iter().any(|e| same_directive(e, d)) {
            target.push(d.clone());
        }
    }
}

fn merge_fields(
    type_name: &str,
    target: &mut Vec<FieldDef>,
    incoming: &[ast::FieldDefinition],
) -> Result<(), CodegenError> {
    for f in incoming {
        if let Some(existing) = target.iter_mut().find(|e| e.name == f.name) {
            if existing.ty != f.ty {
                return Err(CodegenError::Schema(format!(
                    "Field \"{type_name}.{}\" already defined with a different type: \"{}\" vs \"{}\".",
                    f.name, existing.ty, f.ty
                )));
            }
            push_unique_directives(&mut existing.directives, &f.directives);
            continue;
        }
        target.push(convert_field(f));
    }
    Ok(())
}

fn merge_input_fields(
    type_name: &str,
    target: &mut Vec<InputValue>,
    incoming: &[ast::InputValueDefinition],
) -> Result<(), CodegenError> {
    for f in incoming {
        if let Some(existing) = target.iter_mut().find(|e| e.name == f.name) {
            if existing.ty != f.ty {
                return Err(CodegenError::Schema(format!(
                    "Input field \"{type_name}.{}\" already defined with a different type.",
                    f.name
                )));
            }
            push_unique_directives(&mut existing.directives, &f.directives);
            continue;
        }
        target.push(convert_input_value(f));
    }
    Ok(())
}

fn push_unique(target: &mut Vec<String>, items: &[String]) {
    for item in items {
        if !target.contains(item) {
            target.push(item.clone());
        }
    }
}

fn kind_name(def: &TypeDef) -> &'static str {
    match def {
        TypeDef::Scalar => "scalar",
        TypeDef::Object(_) => "type",
        TypeDef::Interface(_) => "interface",
        TypeDef::Union(_) => "union",
        TypeDef::Enum(_) => "enum",
        TypeDef::InputObject(_) => "input",
    }
}

fn merge_type(
    pending: &mut BTreeMap<String, Pending>,
    order: &mut Vec<String>,
    def: &TypeDefinition,
    is_extension: bool,
) -> Result<(), CodegenError> {
    let name = def.name().to_string();
    let fresh = match def {
        TypeDefinition::Scalar(_) => TypeDef::Scalar,
        TypeDefinition::Object(_) => TypeDef::Object(ObjectDef::default()),
        TypeDefinition::Interface(_) => TypeDef::Interface(ObjectDef::default()),
        TypeDefinition::Union(_) => TypeDef::Union(Vec::new()),
        TypeDefinition::Enum(_) => TypeDef::Enum(Vec::new()),
        TypeDefinition::InputObject(_) => TypeDef::InputObject(InputObjectDef::default()),
    };
    if !pending.contains_key(&name) {
        order.push(name.clone());
        pending.insert(
            name.clone(),
            Pending {
                name: name.clone(),
                description: None,
                defined: false,
                directives: Vec::new(),
                def: fresh,
            },
        );
    }
    let Some(entry) = pending.get_mut(&name) else {
        return Err(CodegenError::Schema(format!("internal: lost type {name}")));
    };
    if !is_extension {
        entry.defined = true;
    }
    let (description, src_directives) = match def {
        TypeDefinition::Scalar(t) => (&t.description, &t.directives),
        TypeDefinition::Object(t) | TypeDefinition::Interface(t) => (&t.description, &t.directives),
        TypeDefinition::Union(t) => (&t.description, &t.directives),
        TypeDefinition::Enum(t) => (&t.description, &t.directives),
        TypeDefinition::InputObject(t) => (&t.description, &t.directives),
    };
    if entry.description.is_none() {
        entry.description.clone_from(description);
    }
    push_unique_directives(&mut entry.directives, src_directives);
    match (&mut entry.def, def) {
        (TypeDef::Scalar, TypeDefinition::Scalar(_)) => {}
        (TypeDef::Object(target), TypeDefinition::Object(src))
        | (TypeDef::Interface(target), TypeDefinition::Interface(src)) => {
            push_unique(&mut target.interfaces, &src.interfaces);
            merge_fields(&name, &mut target.fields, &src.fields)?;
        }
        (TypeDef::Union(members), TypeDefinition::Union(src)) => {
            push_unique(members, &src.members);
        }
        (TypeDef::Enum(values), TypeDefinition::Enum(src)) => {
            for v in &src.values {
                if !values.iter().any(|e| e.name == v.name) {
                    values.push(EnumValue {
                        name: v.name.clone(),
                        description: v.description.clone(),
                        deprecation: deprecation(&v.directives),
                        directives: v.directives.clone(),
                    });
                }
            }
        }
        (TypeDef::InputObject(target), TypeDefinition::InputObject(src)) => {
            if src.directives.iter().any(|d| d.name == "oneOf") {
                target.one_of = true;
            }
            merge_input_fields(&name, &mut target.fields, &src.fields)?;
        }
        (existing, incoming) => {
            return Err(CodegenError::Schema(format!(
                "Type \"{name}\" is defined as {} but extended/redefined as {}.",
                kind_name(existing),
                incoming.kind_str()
            )));
        }
    }
    Ok(())
}

impl Schema {
    /// Builds and sorts a schema from one or more SDL documents.
    pub fn build(documents: &[ast::Document]) -> Result<Schema, CodegenError> {
        let mut pending: BTreeMap<String, Pending> = BTreeMap::new();
        let mut order: Vec<String> = Vec::new();
        let mut roots: BTreeMap<OperationKind, String> = BTreeMap::new();
        let mut schema_description: Option<String> = None;
        let mut schema_directives: Vec<Directive> = Vec::new();
        let mut directive_defs_map: BTreeMap<String, DirectiveDef> = BTreeMap::new();
        let mut has_schema_definition = false;

        for doc in documents {
            for def in &doc.definitions {
                match def {
                    Definition::Type(t) => merge_type(&mut pending, &mut order, t, false)?,
                    Definition::TypeExtension(t) => merge_type(&mut pending, &mut order, t, true)?,
                    Definition::Schema(s) | Definition::SchemaExtension(s) => {
                        if matches!(def, Definition::Schema(_)) {
                            has_schema_definition = true;
                            if s.description.is_some() {
                                schema_description = s.description.clone();
                            }
                        }
                        schema_directives.extend(s.directives.iter().cloned());
                        for (kind, name) in &s.operation_types {
                            roots.insert(*kind, name.clone());
                        }
                    }
                    Definition::Directive(d) => {
                        let mut args: Vec<InputValue> =
                            d.arguments.iter().map(convert_input_value).collect();
                        args.sort_by(|a, b| natural_compare(&a.name, &b.name));
                        let mut locations = d.locations.clone();
                        locations.sort_by(|a, b| natural_compare(a, b));
                        directive_defs_map.insert(
                            d.name.clone(),
                            DirectiveDef {
                                name: d.name.clone(),
                                description: d.description.clone(),
                                args,
                                directives: d.directives.clone(),
                                repeatable: d.repeatable,
                                locations,
                            },
                        );
                    }
                    Definition::Operation(_) | Definition::Fragment(_) => {
                        return Err(CodegenError::Schema(
                            "Executable definitions (operations/fragments) are not allowed in the schema."
                                .into(),
                        ));
                    }
                }
            }
        }

        // Upstream `@graphql-tools/merge` converts standalone `extend type/input/enum/interface/union`
        // definitions into concrete types (common in modular multi-file and federated schemas).
        let _ = order;

        let mut types: Vec<NamedType> = Vec::with_capacity(pending.len() + 5);
        for builtin in BUILT_IN_SCALARS {
            if !pending.contains_key(builtin) {
                types.push(NamedType {
                    name: builtin.to_string(),
                    description: None,
                    built_in: true,
                    directives: Vec::new(),
                    def: TypeDef::Scalar,
                });
            }
        }
        for (_, p) in pending {
            let built_in = BUILT_IN_SCALARS.contains(&p.name.as_str());
            types.push(NamedType {
                name: p.name,
                description: if built_in { None } else { p.description },
                built_in,
                directives: p.directives,
                def: p.def,
            });
        }

        // lexicographicSortSchema
        types.sort_by(|a, b| natural_compare(&a.name, &b.name));
        for t in &mut types {
            match &mut t.def {
                TypeDef::Object(o) | TypeDef::Interface(o) => {
                    o.interfaces.sort_by(|a, b| natural_compare(a, b));
                    o.fields.sort_by(|a, b| natural_compare(&a.name, &b.name));
                    for f in &mut o.fields {
                        f.args.sort_by(|a, b| natural_compare(&a.name, &b.name));
                    }
                }
                TypeDef::Union(m) => m.sort_by(|a, b| natural_compare(a, b)),
                TypeDef::Enum(v) => v.sort_by(|a, b| natural_compare(&a.name, &b.name)),
                TypeDef::InputObject(i) => {
                    i.fields.sort_by(|a, b| natural_compare(&a.name, &b.name))
                }
                TypeDef::Scalar => {}
            }
        }

        // Introspection meta-types are appended after the sorted user types (they are never
        // emitted by schema-level plugins, only referenced by `__schema`/`__type` selections).
        for t in introspection_types()? {
            if !types.iter().any(|existing| existing.name == t.name) {
                types.push(t.clone());
            }
        }

        let index: HashMap<String, usize> = types
            .iter()
            .enumerate()
            .map(|(i, t)| (t.name.clone(), i))
            .collect();

        let mut directive_defs: Vec<DirectiveDef> = directive_defs_map.into_values().collect();
        directive_defs.sort_by(|a, b| natural_compare(&a.name, &b.name));

        let mut schema = Schema {
            types,
            index,
            description: schema_description,
            query_type: None,
            mutation_type: None,
            subscription_type: None,
            directives: schema_directives,
            directive_defs,
            possible: HashMap::new(),
            meta_fields: root_meta_fields(),
        };

        let root_for = |kind: OperationKind, default: &str, schema: &Schema| -> Option<String> {
            if let Some(name) = roots.get(&kind) {
                return Some(name.clone());
            }
            if has_schema_definition {
                return None;
            }
            schema.get(default).map(|_| default.to_string())
        };
        schema.query_type = root_for(OperationKind::Query, "Query", &schema);
        schema.mutation_type = root_for(OperationKind::Mutation, "Mutation", &schema);
        schema.subscription_type = root_for(OperationKind::Subscription, "Subscription", &schema);
        for root in [
            &schema.query_type,
            &schema.mutation_type,
            &schema.subscription_type,
        ]
        .into_iter()
        .flatten()
        {
            match schema.get(root).map(|t| &t.def) {
                Some(TypeDef::Object(_)) => {}
                Some(_) => {
                    return Err(CodegenError::Schema(format!(
                        "Root operation type \"{root}\" must be an object type."
                    )))
                }
                None => {
                    return Err(CodegenError::Schema(format!(
                        "Unknown root operation type \"{root}\"."
                    )))
                }
            }
        }

        schema.validate_references()?;
        schema.compute_possible_types();
        Ok(schema)
    }

    fn validate_references(&self) -> Result<(), CodegenError> {
        let unknown = |owner: &str, name: &str| {
            CodegenError::Schema(format!(
                "Unknown type \"{name}\" referenced by \"{owner}\"."
            ))
        };
        for t in &self.types {
            match &t.def {
                TypeDef::Object(o) | TypeDef::Interface(o) => {
                    for i in &o.interfaces {
                        match self.get(i).map(|x| &x.def) {
                            Some(TypeDef::Interface(_)) => {}
                            Some(_) => {
                                return Err(CodegenError::Schema(format!(
                                "Type \"{}\" can only implement interfaces, \"{i}\" is not one.",
                                t.name
                            )))
                            }
                            None => return Err(unknown(&t.name, i)),
                        }
                    }
                    for f in &o.fields {
                        let target = self.get(f.ty.named()).ok_or_else(|| {
                            unknown(&format!("{}.{}", t.name, f.name), f.ty.named())
                        })?;
                        if matches!(target.def, TypeDef::InputObject(_)) {
                            return Err(CodegenError::Schema(format!(
                                "Field \"{}.{}\" must be an output type.",
                                t.name, f.name
                            )));
                        }
                        for a in &f.args {
                            self.check_input_type(
                                &format!("{}.{}({})", t.name, f.name, a.name),
                                &a.ty,
                            )?;
                        }
                    }
                }
                TypeDef::Union(members) => {
                    for m in members {
                        match self.get(m).map(|x| &x.def) {
                            Some(TypeDef::Object(_)) => {}
                            Some(_) => {
                                return Err(CodegenError::Schema(format!(
                                "Union \"{}\" can only include object types, \"{m}\" is not one.",
                                t.name
                            )))
                            }
                            None => return Err(unknown(&t.name, m)),
                        }
                    }
                }
                TypeDef::InputObject(i) => {
                    for f in &i.fields {
                        self.check_input_type(&format!("{}.{}", t.name, f.name), &f.ty)?;
                    }
                }
                TypeDef::Scalar | TypeDef::Enum(_) => {}
            }
        }
        Ok(())
    }

    fn check_input_type(&self, owner: &str, ty: &Type) -> Result<(), CodegenError> {
        match self.get(ty.named()).map(|t| &t.def) {
            Some(TypeDef::Scalar | TypeDef::Enum(_) | TypeDef::InputObject(_)) => Ok(()),
            Some(_) => Err(CodegenError::Schema(format!(
                "\"{owner}\" must be an input type, found \"{}\".",
                ty.named()
            ))),
            None => Err(CodegenError::Schema(format!(
                "Unknown type \"{}\" referenced by \"{owner}\".",
                ty.named()
            ))),
        }
    }

    fn compute_possible_types(&mut self) {
        let mut possible: HashMap<String, Vec<String>> = HashMap::new();
        for t in &self.types {
            match &t.def {
                TypeDef::Object(o) => {
                    for i in &o.interfaces {
                        possible.entry(i.clone()).or_default().push(t.name.clone());
                    }
                }
                TypeDef::Union(members) => {
                    possible.insert(t.name.clone(), members.clone());
                }
                _ => {}
            }
        }
        self.possible = possible;
    }

    pub fn get(&self, name: &str) -> Option<&NamedType> {
        self.index.get(name).and_then(|i| self.types.get(*i))
    }

    pub fn is_scalar(&self, name: &str) -> bool {
        matches!(self.get(name).map(|t| &t.def), Some(TypeDef::Scalar))
    }

    pub fn is_enum(&self, name: &str) -> bool {
        matches!(self.get(name).map(|t| &t.def), Some(TypeDef::Enum(_)))
    }

    pub fn is_object(&self, name: &str) -> bool {
        matches!(self.get(name).map(|t| &t.def), Some(TypeDef::Object(_)))
    }

    pub fn is_interface(&self, name: &str) -> bool {
        matches!(self.get(name).map(|t| &t.def), Some(TypeDef::Interface(_)))
    }

    pub fn is_union(&self, name: &str) -> bool {
        matches!(self.get(name).map(|t| &t.def), Some(TypeDef::Union(_)))
    }

    pub fn is_abstract(&self, name: &str) -> bool {
        matches!(
            self.get(name).map(|t| &t.def),
            Some(TypeDef::Interface(_) | TypeDef::Union(_))
        )
    }

    pub fn is_composite(&self, name: &str) -> bool {
        matches!(
            self.get(name).map(|t| &t.def),
            Some(TypeDef::Object(_) | TypeDef::Interface(_) | TypeDef::Union(_))
        )
    }

    /// Fields of an object or interface type.
    pub fn fields(&self, name: &str) -> &[FieldDef] {
        match self.get(name).map(|t| &t.def) {
            Some(TypeDef::Object(o) | TypeDef::Interface(o)) => &o.fields,
            _ => &[],
        }
    }

    pub fn field(&self, type_name: &str, field: &str) -> Option<&FieldDef> {
        if field.starts_with("__") && self.query_type.as_deref() == Some(type_name) {
            if let Some(meta) = self.meta_fields.iter().find(|f| f.name == field) {
                return Some(meta);
            }
        }
        self.fields(type_name).iter().find(|f| f.name == field)
    }

    /// `true` for graphql-js introspection meta-types (`__Schema`, `__TypeKind`, ...).
    pub fn is_introspection_type(&self, name: &str) -> bool {
        name.starts_with("__") && self.get(name).is_some_and(|t| t.built_in)
    }

    /// Interfaces implemented by an object or interface type (sorted).
    pub fn interfaces(&self, name: &str) -> &[String] {
        match self.get(name).map(|t| &t.def) {
            Some(TypeDef::Object(o) | TypeDef::Interface(o)) => &o.interfaces,
            _ => &[],
        }
    }

    /// visitor-plugin-common `getPossibleTypes`: the type itself for objects, the sorted
    /// implementing/member object types for abstract types, nothing otherwise.
    pub fn possible_types(&self, name: &str) -> Vec<&str> {
        let Some(t) = self.get(name) else {
            return Vec::new();
        };
        match &t.def {
            TypeDef::Object(_) => vec![t.name.as_str()],
            TypeDef::Interface(_) | TypeDef::Union(_) => self
                .possible
                .get(name)
                .map(|v| v.iter().map(String::as_str).collect())
                .unwrap_or_default(),
            _ => Vec::new(),
        }
    }

    /// graphql-js `isTypeSubTypeOf` for named composite types.
    pub fn is_sub_type(&self, maybe_sub: &str, super_type: &str) -> bool {
        if maybe_sub == super_type {
            return true;
        }
        if self.is_union(super_type) {
            return self.possible_types(super_type).contains(&maybe_sub);
        }
        if self.is_interface(super_type) {
            return self.interfaces(maybe_sub).iter().any(|i| i == super_type);
        }
        false
    }

    pub fn root_type(&self, kind: OperationKind) -> Option<&str> {
        match kind {
            OperationKind::Query => self.query_type.as_deref(),
            OperationKind::Mutation => self.mutation_type.as_deref(),
            OperationKind::Subscription => self.subscription_type.as_deref(),
        }
    }

    /// User-visible named types in emission order (built-in scalars excluded).
    pub fn user_types(&self) -> impl Iterator<Item = &NamedType> {
        self.types.iter().filter(|t| !t.built_in)
    }

    /// Returns `true` if this schema already declares any of the Federation v1/v2 core
    /// directives (`@key`, `@requires`, `@provides`, `@external`), matching upstream
    /// `@graphql-codegen/core` `hasFederationSpec`.
    pub fn has_federation_spec(&self) -> bool {
        const FED_SPEC_DIRS: [&str; 4] = ["key", "requires", "provides", "external"];
        self.directive_defs
            .iter()
            .any(|d| FED_SPEC_DIRS.contains(&d.name.as_str()))
    }

    /// Returns a cloned schema with upstream `federationSpec` (`scalar _FieldSet` and
    /// `@external`/`@requires`/`@provides`/`@key` directive definitions) injected, matching
    /// `@graphql-codegen/core` when `federation: true`.
    pub fn with_federation_spec(&self) -> Result<Schema, CodegenError> {
        let mut cloned = self.clone();
        if !cloned.index.contains_key("_FieldSet") {
            cloned.types.push(NamedType {
                name: "_FieldSet".to_string(),
                description: None,
                built_in: false,
                directives: Vec::new(),
                def: TypeDef::Scalar,
            });
            // Keep user + built-in scalar types sorted before introspection meta-types.
            let mut normal = Vec::with_capacity(cloned.types.len());
            let mut introspection = Vec::new();
            for t in cloned.types {
                if t.built_in && t.name.starts_with("__") {
                    introspection.push(t);
                } else {
                    normal.push(t);
                }
            }
            normal.sort_by(|a, b| natural_compare(&a.name, &b.name));
            normal.extend(introspection);
            cloned.index = normal
                .iter()
                .enumerate()
                .map(|(i, t)| (t.name.clone(), i))
                .collect();
            cloned.types = normal;
        }
        let mut existing_dirs: BTreeMap<String, DirectiveDef> = cloned
            .directive_defs
            .into_iter()
            .map(|d| (d.name.clone(), d))
            .collect();
        let fields_arg = |location: &str| {
            let _ = location;
            InputValue {
                name: "fields".to_string(),
                description: None,
                ty: Type::NonNull(Box::new(Type::Named("_FieldSet".to_string()))),
                default_value: None,
                deprecation: None,
                directives: Vec::new(),
            }
        };
        existing_dirs
            .entry("external".to_string())
            .or_insert_with(|| DirectiveDef {
                name: "external".to_string(),
                description: None,
                args: Vec::new(),
                directives: Vec::new(),
                repeatable: false,
                locations: vec!["FIELD_DEFINITION".to_string()],
            });
        existing_dirs
            .entry("requires".to_string())
            .or_insert_with(|| DirectiveDef {
                name: "requires".to_string(),
                description: None,
                args: vec![fields_arg("requires")],
                directives: Vec::new(),
                repeatable: false,
                locations: vec!["FIELD_DEFINITION".to_string()],
            });
        existing_dirs
            .entry("provides".to_string())
            .or_insert_with(|| DirectiveDef {
                name: "provides".to_string(),
                description: None,
                args: vec![fields_arg("provides")],
                directives: Vec::new(),
                repeatable: false,
                locations: vec!["FIELD_DEFINITION".to_string()],
            });
        existing_dirs
            .entry("key".to_string())
            .or_insert_with(|| DirectiveDef {
                name: "key".to_string(),
                description: None,
                args: vec![fields_arg("key")],
                directives: Vec::new(),
                repeatable: false,
                locations: vec!["OBJECT".to_string(), "INTERFACE".to_string()],
            });
        let mut directive_defs: Vec<DirectiveDef> = existing_dirs.into_values().collect();
        directive_defs.sort_by(|a, b| natural_compare(&a.name, &b.name));
        cloned.directive_defs = directive_defs;
        Ok(cloned)
    }

    /// Returns `true` if this schema declares Apollo Federation v2 directives (`@link` referencing
    /// Federation or any `@key`/`@shareable`/`@external`/`@requires`/`@provides`/`@inaccessible`/`@override`/`@tag`).
    pub fn is_federation_v2(&self) -> bool {
        if self.directives.iter().any(|d| d.name == "link") {
            return true;
        }
        self.types.iter().any(|t| {
            t.directives
                .iter()
                .any(|d| FEDERATION_V2_DIRECTIVES.contains(&d.name.as_str()))
                || match &t.def {
                    TypeDef::Object(o) | TypeDef::Interface(o) => o.fields.iter().any(|f| {
                        f.directives
                            .iter()
                            .any(|d| FEDERATION_V2_DIRECTIVES.contains(&d.name.as_str()))
                    }),
                    _ => false,
                }
        })
    }

    /// Returns all Apollo Federation entity types (objects/interfaces annotated with `@key`).
    pub fn federation_entities(&self) -> Vec<&NamedType> {
        self.types
            .iter()
            .filter(|t| t.is_federation_entity())
            .collect()
    }
}

fn directive_string_arg<'a>(
    directives: &'a [Directive],
    dir_name: &str,
    arg_name: &str,
) -> Vec<&'a str> {
    let mut out = Vec::new();
    for d in directives {
        if d.name == dir_name {
            for a in &d.arguments {
                if a.name == arg_name {
                    if let Value::String { value, .. } = &a.value {
                        out.push(value.as_str());
                    }
                }
            }
        }
    }
    out
}

impl NamedType {
    pub fn has_directive(&self, name: &str) -> bool {
        self.directives.iter().any(|d| d.name == name)
    }

    /// All `@key(fields: "...")` field sets declared on this type (repeatable in Federation v2).
    pub fn federation_keys(&self) -> Vec<&str> {
        directive_string_arg(&self.directives, "key", "fields")
    }

    pub fn is_federation_entity(&self) -> bool {
        self.has_directive("key")
    }

    pub fn is_shareable(&self) -> bool {
        self.has_directive("shareable")
    }

    pub fn is_inaccessible(&self) -> bool {
        self.has_directive("inaccessible")
    }

    pub fn tags(&self) -> Vec<&str> {
        directive_string_arg(&self.directives, "tag", "name")
    }
}

impl FieldDef {
    pub fn has_directive(&self, name: &str) -> bool {
        self.directives.iter().any(|d| d.name == name)
    }

    pub fn is_external(&self) -> bool {
        self.has_directive("external")
    }

    pub fn is_shareable(&self) -> bool {
        self.has_directive("shareable")
    }

    pub fn is_inaccessible(&self) -> bool {
        self.has_directive("inaccessible")
    }

    pub fn requires_fields(&self) -> Option<&str> {
        directive_string_arg(&self.directives, "requires", "fields")
            .into_iter()
            .next()
    }

    pub fn provides_fields(&self) -> Option<&str> {
        directive_string_arg(&self.directives, "provides", "fields")
            .into_iter()
            .next()
    }

    pub fn override_from(&self) -> Option<&str> {
        directive_string_arg(&self.directives, "override", "from")
            .into_iter()
            .next()
    }

    pub fn tags(&self) -> Vec<&str> {
        directive_string_arg(&self.directives, "tag", "name")
    }
}
