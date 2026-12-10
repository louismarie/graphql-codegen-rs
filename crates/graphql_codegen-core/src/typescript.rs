//! Port of the `@graphql-codegen/typescript` plugin (schema base types).

use crate::ast::{Definition, Document, Selection, SelectionSet, Type};
use crate::config::{scalar_table_parsed, CodegenConfig, ParsedScalarRow};
use crate::emit::{indent, node_comment, transform_comment, wrap_with_single_quotes, Decl};
use crate::mappers::{build_type_import, get_enums_imports, parse_enum_values, ParsedEnumValue};
use crate::naming::{
    convert_enum_member_name, convert_enum_type_name, convert_type_name, convert_type_name_bare,
};
use crate::schema::{FieldDef, InputValue, NamedType, ObjectDef, Schema, TypeDef};
use crate::{CodegenError, PluginOutput};
use std::collections::{BTreeMap, BTreeSet};

struct TsCtx<'a> {
    schema: &'a Schema,
    cfg: &'a CodegenConfig,
    scalars: Vec<ParsedScalarRow>,
    enum_values: BTreeMap<String, ParsedEnumValue>,
}

/// Emits the `typescript` plugin output for a schema.
pub fn typescript_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    typescript_plugin_with_documents(schema, &[], cfg)
}

/// Emits the `typescript` plugin output for a schema, plus the introspection meta-types
/// (`__Schema`, `__Type`, `__TypeKind`, ...) reachable from fields selected by `documents`
/// (upstream `includeIntrospectionTypesDefinitions`).
pub fn typescript_plugin_with_documents(
    schema: &Schema,
    documents: &[Document],
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    let scalars = scalar_table_parsed(schema, cfg, false)?;
    let enum_values = parse_enum_values(schema, cfg)?;
    let ctx = TsCtx {
        schema,
        cfg,
        scalars,
        enum_values,
    };

    let mut prepend: Vec<String> = get_enums_imports(&ctx.enum_values, cfg.use_type_imports);
    for row in &ctx.scalars {
        if row.input.is_external {
            prepend.push(build_type_import(
                &row.input.import,
                &row.input.source,
                cfg.use_type_imports,
                row.input.is_default,
            ));
        }
        if row.output.is_external {
            prepend.push(build_type_import(
                &row.output.import,
                &row.output.source,
                cfg.use_type_imports,
                row.output.is_default,
            ));
        }
    }
    let export_prefix = if cfg.no_export { "" } else { "export " };
    if !cfg.only_enums {
        let maybe_val = cfg.maybe_value.as_deref().unwrap_or("T | null");
        let input_maybe_val = cfg
            .input_maybe_value
            .as_deref()
            .or(cfg.maybe_value.as_deref())
            .unwrap_or("Maybe<T>");
        prepend.push(format!("{export_prefix}type Maybe<T> = {maybe_val};"));
        prepend.push(format!(
            "{export_prefix}type InputMaybe<T> = {input_maybe_val};"
        ));
        if cfg.wrap_field_definitions {
            let field_wrapper_val = cfg.field_wrapper_value.as_deref().unwrap_or("T");
            if !field_wrapper_val.is_empty() {
                prepend.push(format!(
                    "{export_prefix}type FieldWrapper<T> = {field_wrapper_val};"
                ));
            }
        }
        if cfg.wrap_entire_field_definitions {
            let entire_wrapper_val = cfg.entire_field_wrapper_value.as_deref().unwrap_or("T");
            if !entire_wrapper_val.is_empty() {
                prepend.push(format!(
                    "{export_prefix}type EntireFieldWrapper<T> = {entire_wrapper_val};"
                ));
            }
        }
    }

    let mut content: Vec<String> = Vec::new();
    let scalars_def = ctx.scalars_definition();
    if !scalars_def.is_empty() {
        content.push(scalars_def);
    }
    for t in schema.user_types() {
        let s = ctx.type_definition(t);
        if !s.is_empty() {
            content.push(s);
        }
    }
    let introspection = used_introspection_types(schema, documents);
    if !introspection.is_empty() {
        for name in crate::schema::introspection_type_names() {
            if !introspection.contains(name) {
                continue;
            }
            let Some(t) = schema.get(name) else {
                continue;
            };
            // `TsIntrospectionVisitor` only renders object and enum definitions.
            if !matches!(t.def, TypeDef::Object(_) | TypeDef::Enum(_)) {
                continue;
            }
            let s = ctx.type_definition(t);
            if !s.is_empty() {
                content.push(s);
            }
        }
    }
    Ok(PluginOutput {
        prepend,
        content: content.join("\n"),
        append: Vec::new(),
    })
}

/// Introspection types selected by any field of `documents` (graphql-js `TypeInfo` walk over
/// every definition), closed over object-field references (`collectTypes`).
fn used_introspection_types<'s>(schema: &'s Schema, documents: &[Document]) -> BTreeSet<&'s str> {
    fn walk<'s>(
        schema: &'s Schema,
        parent: &str,
        set: &SelectionSet,
        out: &mut Vec<&'s str>,
        depth: usize,
    ) {
        if depth > 4 * crate::parser::MAX_DEPTH {
            return;
        }
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    let Some(fd) = schema.field(parent, &f.name) else {
                        continue;
                    };
                    let named = fd.ty.named();
                    if schema.is_introspection_type(named) {
                        if let Some(t) = schema.get(named) {
                            out.push(t.name.as_str());
                        }
                    }
                    if let Some(sub) = &f.selection_set {
                        walk(schema, named, sub, out, depth + 1);
                    }
                }
                Selection::InlineFragment(i) => {
                    let tc = i.type_condition.as_deref().unwrap_or(parent);
                    walk(schema, tc, &i.selection_set, out, depth + 1);
                }
                Selection::FragmentSpread(_) => {}
            }
        }
    }

    let mut roots: Vec<&'s str> = Vec::new();
    for doc in documents {
        for def in &doc.definitions {
            match def {
                Definition::Operation(op) => {
                    if let Some(root) = schema.root_type(op.kind) {
                        walk(schema, root, &op.selection_set, &mut roots, 0);
                    }
                }
                Definition::Fragment(f) => {
                    walk(schema, &f.type_condition, &f.selection_set, &mut roots, 0);
                }
                _ => {}
            }
        }
    }
    let mut included: BTreeSet<&'s str> = BTreeSet::new();
    while let Some(name) = roots.pop() {
        if !included.insert(name) {
            continue;
        }
        if let Some(TypeDef::Object(o)) = schema.get(name).map(|t| &t.def) {
            for f in &o.fields {
                if let Some(t) = schema.get(f.ty.named()) {
                    roots.push(t.name.as_str());
                }
            }
        }
    }
    included
}

/// `clearOptional` of the typescript visitor (`Maybe<..>` / `InputMaybe<..>` unwrapping).
fn clear_optional(s: String) -> String {
    if s.starts_with("Maybe") {
        if let Some(inner) = s.strip_prefix("Maybe<").and_then(|r| r.strip_suffix('>')) {
            return inner.to_string();
        }
        return s;
    }
    if s.starts_with("InputMaybe") {
        if let Some(inner) = s
            .strip_prefix("InputMaybe<")
            .and_then(|r| r.strip_suffix('>'))
        {
            return inner.to_string();
        }
    }
    s
}

fn as_const_transformer(block: String) -> String {
    format!("{block} as const")
}

impl TsCtx<'_> {
    fn list_wrapper(&self) -> &'static str {
        if self.cfg.immutable_types {
            "ReadonlyArray"
        } else {
            "Array"
        }
    }

    fn readonly_prefix(&self) -> &'static str {
        if self.cfg.immutable_types {
            "readonly "
        } else {
            ""
        }
    }

    fn scalars_definition(&self) -> String {
        if self.cfg.only_enums {
            return String::new();
        }
        let dk = self.cfg.declaration_kind_normalized();
        let mut lines = Vec::with_capacity(self.scalars.len());
        for row in &self.scalars {
            let comment = self
                .schema
                .get(&row.name)
                .filter(|t| !t.built_in)
                .and_then(|t| t.description.as_deref())
                .map(|d| transform_comment(Some(d), 1))
                .unwrap_or_default();
            lines.push(format!(
                "{comment}{}",
                indent(
                    &format!(
                        "{}: {{ input: {}; output: {}; }}",
                        row.name, row.input.ty, row.output.ty
                    ),
                    1
                )
            ));
        }
        Decl::new()
            .export(!self.cfg.no_export)
            .kind(dk.scalar)
            .name("Scalars")
            .comment(Some(
                "All built-in and custom scalars, mapped to their actual values",
            ))
            .block(lines.join("\n"))
            .string()
    }

    /// `_getTypeForNode`.
    fn named_type(&self, name: &str, input: bool) -> String {
        if self.cfg.use_implementing_types {
            let implementing: Vec<String> = self
                .schema
                .types
                .iter()
                .filter_map(|t| match &t.def {
                    TypeDef::Object(o) if o.interfaces.iter().any(|i| i == name) => {
                        Some(convert_type_name(self.cfg, &t.name))
                    }
                    _ => None,
                })
                .collect();
            if !implementing.is_empty() {
                return implementing.join(" | ");
            }
        }
        if self.schema.is_scalar(name) {
            return format!(
                "Scalars['{name}']['{}']",
                if input { "input" } else { "output" }
            );
        }
        if self.schema.is_enum(name) {
            let ts = self
                .enum_values
                .get(name)
                .map(|e| e.type_identifier_converted.clone())
                .unwrap_or_else(|| convert_enum_type_name(self.cfg, name));
            let future_proof_usage = self.cfg.future_proof_enums && !self.cfg.enums_as_types;
            if future_proof_usage && self.cfg.allow_enum_string_types {
                return format!("{ts} | '%future added value' | `${{{ts}}}`");
            }
            if future_proof_usage {
                return format!("{ts} | '%future added value'");
            }
            if self.cfg.allow_enum_string_types {
                return format!("{ts} | `${{{ts}}}`");
            }
            return ts;
        }
        convert_type_name(self.cfg, name)
    }

    /// Visitor `NamedType` / `ListType` / `NonNullType` composition.
    fn type_string(&self, ty: &Type, input: bool) -> String {
        let wrapper = if input { "InputMaybe" } else { "Maybe" };
        let list = self.list_wrapper();
        match ty {
            Type::Named(n) => {
                let mut inner = self.named_type(n, input);
                if !input
                    && self.cfg.wrap_field_definitions
                    && !self
                        .cfg
                        .field_wrapper_value
                        .as_deref()
                        .unwrap_or("T")
                        .is_empty()
                {
                    inner = format!("FieldWrapper<{inner}>");
                }
                format!("{wrapper}<{inner}>")
            }
            Type::List(inner) => {
                format!("{wrapper}<{list}<{}>>", self.type_string(inner, input))
            }
            Type::NonNull(inner) => clear_optional(self.type_string(inner, input)),
        }
    }

    fn is_removed_federation_type(&self, t: &NamedType) -> bool {
        if !self.cfg.federation {
            return false;
        }
        match &t.def {
            TypeDef::Union(_) => t.name == "_Entity" || t.name == "_Any",
            TypeDef::Object(_) => t.name == "_Service",
            _ => false,
        }
    }

    fn is_removed_federation_field(&self, t: &NamedType, f: &FieldDef) -> bool {
        self.cfg.federation
            && self.schema.query_type.as_deref() == Some(t.name.as_str())
            && (f.name == "_entities" || f.name == "_service")
    }

    fn type_definition(&self, t: &NamedType) -> String {
        if self.is_removed_federation_type(t) {
            return String::new();
        }
        match &t.def {
            TypeDef::Scalar => String::new(),
            TypeDef::Object(o) => {
                if self.cfg.only_operation_types || self.cfg.only_enums {
                    String::new()
                } else {
                    self.object(t, o, false)
                }
            }
            TypeDef::Interface(o) => {
                if self.cfg.only_operation_types || self.cfg.only_enums {
                    String::new()
                } else {
                    self.object(t, o, true)
                }
            }
            TypeDef::Union(members) => {
                if self.cfg.only_operation_types || self.cfg.only_enums {
                    return String::new();
                }
                let mut possible_list: Vec<String> = members
                    .iter()
                    .map(|m| {
                        if self.schema.is_scalar(m) {
                            format!("Scalars['{m}']['output']")
                        } else {
                            convert_type_name(self.cfg, m)
                        }
                    })
                    .collect();
                if self.cfg.future_proof_unions {
                    possible_list.push(
                        if self.cfg.immutable_types {
                            "{ readonly __typename?: \"%other\" }"
                        } else {
                            "{ __typename?: \"%other\" }"
                        }
                        .to_string(),
                    );
                }
                let possible = possible_list.join(" | ");
                Decl::new()
                    .export(!self.cfg.no_export)
                    .kind("type")
                    .name(convert_type_name(self.cfg, &t.name))
                    .comment(t.description.as_deref())
                    .content(possible)
                    .string()
            }
            TypeDef::Enum(values) => {
                if let Some(parsed) = self.enum_values.get(&t.name) {
                    if parsed.source_file.is_some() {
                        return format!("export {{ {} }};\n", parsed.type_identifier_converted);
                    }
                }
                let mapped = self
                    .enum_values
                    .get(&t.name)
                    .and_then(|p| p.mapped_values.as_ref());
                if self.cfg.enums_as_types {
                    string_literal_enum_with_map(t, values, self.cfg, mapped)
                } else if self.cfg.numeric_enums {
                    numeric_enum(t, values, self.cfg, mapped)
                } else if self.cfg.enums_as_const {
                    const_object_enum(t, values, self.cfg, mapped)
                } else {
                    native_enum(t, values, self.cfg, mapped, self.cfg.const_enums)
                }
            }
            TypeDef::InputObject(input) => {
                if self.cfg.only_enums {
                    return String::new();
                }
                let dk = self.cfg.declaration_kind_normalized();
                let decl = Decl::new()
                    .export(!self.cfg.no_export)
                    .name(convert_type_name(self.cfg, &t.name))
                    .comment(t.description.as_deref());
                let ro = self.readonly_prefix();
                if input.one_of {
                    let names: Vec<&str> = input.fields.iter().map(|f| f.name.as_str()).collect();
                    let fields: Vec<String> = input
                        .fields
                        .iter()
                        .map(|f| {
                            let parts: Vec<String> = names
                                .iter()
                                .map(|n| {
                                    if *n == f.name {
                                        format!(
                                            "{ro}{}: {};",
                                            f.name,
                                            clear_optional(self.type_string(&f.ty, true))
                                        )
                                    } else {
                                        format!("{ro}{n}?: never;")
                                    }
                                })
                                .collect();
                            format!(
                                "{}{}",
                                node_comment(f.description.as_deref(), f.deprecation.as_deref()),
                                indent(&format!("{{ {} }}", parts.join(" ")), 1)
                            )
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
                        .map(|f| self.input_field(f))
                        .collect::<Vec<_>>()
                        .join("\n");
                    decl.kind(dk.input).block(block).string()
                }
            }
        }
    }

    fn input_field(&self, f: &InputValue) -> String {
        let ao = self.cfg.avoid_optionals.for_typescript();
        let optional = !ao.input_value
            && (!f.ty.is_non_null() || (!ao.default_value && f.default_value.is_some()));
        let ro = self.readonly_prefix();
        format!(
            "{}{}",
            node_comment(f.description.as_deref(), f.deprecation.as_deref()),
            indent(
                &format!(
                    "{ro}{}{}: {};",
                    f.name,
                    if optional { "?" } else { "" },
                    self.type_string(&f.ty, true)
                ),
                1
            )
        )
    }

    fn field_line(&self, f: &FieldDef) -> String {
        let ao = self.cfg.avoid_optionals.for_typescript();
        let optional = !ao.field && !f.ty.is_non_null();
        let ro = self.readonly_prefix();
        let base_type = self.type_string(&f.ty, false);
        let ty_str = if self.cfg.wrap_entire_field_definitions {
            format!("EntireFieldWrapper<{base_type}>")
        } else {
            base_type
        };
        format!(
            "{}{}",
            node_comment(f.description.as_deref(), f.deprecation.as_deref()),
            indent(
                &format!(
                    "{ro}{}{}: {};",
                    f.name,
                    if optional { "?" } else { "" },
                    ty_str
                ),
                1
            )
        )
    }

    fn object(&self, t: &NamedType, o: &ObjectDef, is_interface: bool) -> String {
        let dk = self.cfg.declaration_kind_normalized();
        let kind = if is_interface { dk.interface } else { dk.ty };
        let mut fields: Vec<String> = Vec::with_capacity(o.fields.len() + 1);
        let ro = self.readonly_prefix();
        if !is_interface && !self.cfg.skip_typename {
            let key = if self.cfg.non_optional_typename {
                "__typename"
            } else {
                "__typename?"
            };
            fields.push(indent(&format!("{ro}{key}: '{}';", t.name), 1));
        }
        fields.extend(
            o.fields
                .iter()
                .filter(|f| !self.is_removed_federation_field(t, f))
                .map(|f| self.field_line(f)),
        );
        let mut decl = Decl::new()
            .export(!self.cfg.no_export)
            .kind(kind)
            .name(convert_type_name(self.cfg, &t.name))
            .comment(t.description.as_deref());
        if !is_interface {
            let interfaces: Vec<String> = o
                .interfaces
                .iter()
                .map(|i| convert_type_name(self.cfg, i))
                .collect();
            if kind == "interface" || kind == "class" {
                if !interfaces.is_empty() {
                    let keyword = if dk.interface == "interface" && kind == "class" {
                        "implements"
                    } else {
                        "extends"
                    };
                    let tail = if !fields.is_empty() { " " } else { " {}" };
                    decl = decl.content(format!("{keyword} {}{tail}", interfaces.join(", ")));
                }
            } else {
                let mut merged = interfaces.join(" & ");
                if !interfaces.is_empty() && !fields.is_empty() {
                    merged.push_str(" & ");
                }
                decl = decl.content(merged);
            }
        }
        let main = decl.block(fields.join("\n")).string();
        let args = self.arguments_blocks(t, o);
        if args.is_empty() {
            main
        } else {
            format!("{main}\n\n{args}")
        }
    }

    /// `buildArgumentsBlock`: one `<Type><Field>Args` type per field with arguments.
    fn arguments_blocks(&self, t: &NamedType, o: &ObjectDef) -> String {
        let dk = self.cfg.declaration_kind_normalized();
        let sep = if self.cfg.add_underscore_to_args_type {
            "_"
        } else {
            ""
        };
        o.fields
            .iter()
            .filter(|f| !self.is_removed_federation_field(t, f) && !f.args.is_empty())
            .map(|f| {
                let raw = format!(
                    "{}{sep}{}Args",
                    t.name,
                    convert_type_name_bare(self.cfg, &f.name)
                );
                let block = f
                    .args
                    .iter()
                    .map(|a| indent(&self.argument(a), 1))
                    .collect::<Vec<_>>()
                    .join(";\n")
                    + ";";
                // Upstream passes the *parent type* node, so Args types carry its description.
                Decl::new()
                    .export(!self.cfg.no_export)
                    .kind(dk.arguments)
                    .name(convert_type_name(self.cfg, &raw))
                    .comment(t.description.as_deref())
                    .block(block)
                    .string()
            })
            .collect::<Vec<_>>()
            .join("\n\n")
    }

    /// `TypeScriptOperationVariablesToObject.transformVariable` (typescript plugin flavour).
    fn argument(&self, a: &InputValue) -> String {
        let base_name = a.ty.named();
        let base = if self.schema.is_scalar(base_name) {
            format!("Scalars['{base_name}']['input']")
        } else if self.schema.is_enum(base_name) {
            convert_enum_type_name(self.cfg, base_name)
        } else {
            convert_type_name(self.cfg, base_name)
        };
        let ty = wrap_input_maybe(&base, &a.ty, self.cfg.immutable_types);
        let ao = self.cfg.avoid_optionals.for_typescript();
        let has_default = a.default_value.is_some();
        let non_null = a.ty.is_non_null();
        let optional =
            ((ao.object || !ao.default_value) && has_default) || (!ao.object && !non_null);
        format!("{}{}: {}", a.name, if optional { "?" } else { "" }, ty)
    }
}

fn clear_input_maybe(s: String) -> String {
    if s.starts_with("InputMaybe") {
        if let Some(inner) = s
            .strip_prefix("InputMaybe<")
            .and_then(|r| r.strip_suffix('>'))
        {
            return inner.to_string();
        }
    }
    s
}

fn wrap_input_maybe(base: &str, ty: &Type, immutable: bool) -> String {
    let list = if immutable { "ReadonlyArray" } else { "Array" };
    match ty {
        Type::NonNull(inner) => clear_input_maybe(wrap_input_maybe(base, inner, immutable)),
        Type::List(inner) => format!(
            "InputMaybe<{list}<{}>>",
            wrap_input_maybe(base, inner, immutable)
        ),
        Type::Named(_) => format!("InputMaybe<{base}>"),
    }
}

/// `convertSchemaEnumToDeclarationBlockString` with `outputType: 'string-literal'`.
pub fn string_literal_enum(
    t: &NamedType,
    values: &[crate::schema::EnumValue],
    cfg: &CodegenConfig,
) -> String {
    string_literal_enum_with_map(t, values, cfg, None)
}

/// `convertSchemaEnumToDeclarationBlockString` (`string-literal`) with optional `enumValues` map.
pub fn string_literal_enum_with_map(
    t: &NamedType,
    values: &[crate::schema::EnumValue],
    cfg: &CodegenConfig,
    mapped: Option<&BTreeMap<String, crate::config::EnumValueScalar>>,
) -> String {
    let mut lines: Vec<String> = values
        .iter()
        .map(|v| {
            let (raw_val, is_num) = mapped
                .and_then(|m| m.get(&v.name))
                .map(|s| s.as_str_and_is_number())
                .unwrap_or_else(|| (v.name.clone(), false));
            let quoted = wrap_with_single_quotes(&raw_val, is_num, false);
            format!(
                "{}{}",
                transform_comment(v.description.as_deref(), 1),
                indent(&format!("| {quoted}"), 1)
            )
        })
        .collect();
    if cfg.future_proof_enums {
        lines.push(indent("| '%future added value'", 1));
    }
    let body = lines.join("\n");
    Decl::new()
        .export(!cfg.no_export)
        .kind("type")
        .comment(t.description.as_deref())
        .name(convert_enum_type_name(cfg, &t.name))
        .content(format!("\n{body}"))
        .string()
}

/// `convertSchemaEnumToDeclarationBlockString` with `outputType: 'native'` / `'native-const'`.
pub(crate) fn native_enum(
    t: &NamedType,
    values: &[crate::schema::EnumValue],
    cfg: &CodegenConfig,
    mapped: Option<&BTreeMap<String, crate::config::EnumValueScalar>>,
    is_const: bool,
) -> String {
    let block = values
        .iter()
        .map(|v| {
            let only_underscores = !v.name.is_empty() && v.name.bytes().all(|b| b == b'_');
            let member = convert_enum_member_name(cfg, &v.name, !only_underscores);
            let (raw_val, is_num) = mapped
                .and_then(|m| m.get(&v.name))
                .map(|s| s.as_str_and_is_number())
                .unwrap_or_else(|| (v.name.clone(), false));
            let quoted = wrap_with_single_quotes(&raw_val, is_num, true);
            format!(
                "{}{}",
                node_comment(v.description.as_deref(), v.deprecation.as_deref()),
                indent(&format!("{member} = {quoted}"), 1)
            )
        })
        .collect::<Vec<_>>()
        .join(",\n");
    let kind = if is_const { "const enum" } else { "enum" };
    Decl::new()
        .export(!cfg.no_export)
        .kind(kind)
        .name(convert_enum_type_name(cfg, &t.name))
        .comment(t.description.as_deref())
        .block(block)
        .string()
}

/// `convertSchemaEnumToDeclarationBlockString` with `outputType: 'native-numeric'`.
pub(crate) fn numeric_enum(
    t: &NamedType,
    values: &[crate::schema::EnumValue],
    cfg: &CodegenConfig,
    mapped: Option<&BTreeMap<String, crate::config::EnumValueScalar>>,
) -> String {
    let mut lines: Vec<String> = values
        .iter()
        .enumerate()
        .map(|(idx, v)| {
            let option_name = convert_enum_member_name(cfg, &v.name, true);
            let enum_val = mapped
                .and_then(|m| m.get(&v.name))
                .map(|s| s.as_str_and_is_number().0)
                .unwrap_or_else(|| idx.to_string());
            format!(
                "{}{} = {enum_val}",
                transform_comment(v.description.as_deref(), 1),
                indent(&option_name, 1)
            )
        })
        .collect();
    if cfg.future_proof_enums {
        lines.push(indent("| '%future added value'", 1));
    }
    Decl::new()
        .export(!cfg.no_export)
        .kind("enum")
        .name(convert_enum_type_name(cfg, &t.name))
        .comment(t.description.as_deref())
        .block(lines.join(",\n"))
        .string()
}

/// `convertSchemaEnumToDeclarationBlockString` with `outputType: 'const'`.
pub(crate) fn const_object_enum(
    t: &NamedType,
    values: &[crate::schema::EnumValue],
    cfg: &CodegenConfig,
    mapped: Option<&BTreeMap<String, crate::config::EnumValueScalar>>,
) -> String {
    let enum_type_name = convert_enum_type_name(cfg, &t.name);
    let block = values
        .iter()
        .map(|v| {
            let option_name = convert_enum_member_name(cfg, &v.name, true);
            let (raw_val, is_num) = mapped
                .and_then(|m| m.get(&v.name))
                .map(|s| s.as_str_and_is_number())
                .unwrap_or_else(|| (v.name.clone(), false));
            let quoted = wrap_with_single_quotes(&raw_val, is_num, false);
            format!(
                "{}{}",
                transform_comment(v.description.as_deref(), 1),
                indent(&format!("{option_name}: {quoted}"), 1)
            )
        })
        .collect::<Vec<_>>()
        .join(",\n");
    let enum_as_const = Decl::new()
        .export(!cfg.no_export)
        .kind("const")
        .name(enum_type_name.clone())
        .comment(t.description.as_deref())
        .block_transformer(as_const_transformer)
        .block(block)
        .string();
    let type_decl = format!(
        "export type {enum_type_name} = typeof {enum_type_name}[keyof typeof {enum_type_name}];"
    );
    format!("{enum_as_const}\n{type_decl}")
}
