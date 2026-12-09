//! Port of the `@graphql-codegen/typescript` plugin (schema base types).

use crate::ast::Type;
use crate::config::{scalar_table, CodegenConfig};
use crate::emit::{indent, node_comment, transform_comment, Decl};
use crate::naming::{
    convert_enum_member_name, convert_enum_type_name, convert_type_name, convert_type_name_bare,
};
use crate::schema::{FieldDef, InputValue, NamedType, ObjectDef, Schema, TypeDef};
use crate::{CodegenError, PluginOutput};

struct TsCtx<'a> {
    schema: &'a Schema,
    cfg: &'a CodegenConfig,
}

/// Emits the `typescript` plugin output for a schema.
pub fn typescript_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    let ctx = TsCtx { schema, cfg };
    let mut content: Vec<String> = vec![ctx.scalars_definition()?];
    for t in schema.user_types() {
        let s = ctx.type_definition(t);
        if !s.is_empty() {
            content.push(s);
        }
    }
    Ok(PluginOutput {
        prepend: vec![
            "export type Maybe<T> = T | null;".to_string(),
            "export type InputMaybe<T> = Maybe<T>;".to_string(),
        ],
        content: content.join("\n"),
        append: Vec::new(),
    })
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

    fn scalars_definition(&self) -> Result<String, CodegenError> {
        let rows = scalar_table(self.schema, self.cfg, false)?;
        let mut lines = Vec::with_capacity(rows.len());
        for (name, input, output) in rows {
            let comment = self
                .schema
                .get(&name)
                .filter(|t| !t.built_in)
                .and_then(|t| t.description.as_deref())
                .map(|d| transform_comment(Some(d), 1))
                .unwrap_or_default();
            lines.push(format!(
                "{comment}{}",
                indent(
                    &format!("{name}: {{ input: {input}; output: {output}; }}"),
                    1
                )
            ));
        }
        Ok(Decl::new()
            .export(true)
            .kind("type")
            .name("Scalars")
            .comment(Some(
                "All built-in and custom scalars, mapped to their actual values",
            ))
            .block(lines.join("\n"))
            .string())
    }

    /// `_getTypeForNode`.
    fn named_type(&self, name: &str, input: bool) -> String {
        if self.schema.is_scalar(name) {
            return format!(
                "Scalars['{name}']['{}']",
                if input { "input" } else { "output" }
            );
        }
        if self.schema.is_enum(name) {
            return convert_enum_type_name(self.cfg, name);
        }
        convert_type_name(self.cfg, name)
    }

    /// Visitor `NamedType` / `ListType` / `NonNullType` composition.
    fn type_string(&self, ty: &Type, input: bool) -> String {
        let wrapper = if input { "InputMaybe" } else { "Maybe" };
        let list = self.list_wrapper();
        match ty {
            Type::Named(n) => format!("{wrapper}<{}>", self.named_type(n, input)),
            Type::List(inner) => {
                format!("{wrapper}<{list}<{}>>", self.type_string(inner, input))
            }
            Type::NonNull(inner) => clear_optional(self.type_string(inner, input)),
        }
    }

    fn type_definition(&self, t: &NamedType) -> String {
        match &t.def {
            TypeDef::Scalar => String::new(),
            TypeDef::Object(o) => {
                if self.cfg.only_operation_types {
                    String::new()
                } else {
                    self.object(t, o, false)
                }
            }
            TypeDef::Interface(o) => {
                if self.cfg.only_operation_types {
                    String::new()
                } else {
                    self.object(t, o, true)
                }
            }
            TypeDef::Union(members) => {
                if self.cfg.only_operation_types {
                    return String::new();
                }
                let possible = members
                    .iter()
                    .map(|m| {
                        if self.schema.is_scalar(m) {
                            format!("Scalars['{m}']['output']")
                        } else {
                            convert_type_name(self.cfg, m)
                        }
                    })
                    .collect::<Vec<_>>()
                    .join(" | ");
                Decl::new()
                    .export(true)
                    .kind("type")
                    .name(convert_type_name(self.cfg, &t.name))
                    .comment(t.description.as_deref())
                    .content(possible)
                    .string()
            }
            TypeDef::Enum(values) => {
                if self.cfg.enums_as_types {
                    string_literal_enum(t, values, self.cfg)
                } else if self.cfg.enums_as_const {
                    const_object_enum(t, values, self.cfg)
                } else {
                    let block = values
                        .iter()
                        .map(|v| {
                            let only_underscores =
                                !v.name.is_empty() && v.name.bytes().all(|b| b == b'_');
                            let member =
                                convert_enum_member_name(self.cfg, &v.name, !only_underscores);
                            format!(
                                "{}{}",
                                node_comment(v.description.as_deref(), v.deprecation.as_deref()),
                                indent(&format!("{member} = '{}'", v.name), 1)
                            )
                        })
                        .collect::<Vec<_>>()
                        .join(",\n");
                    let kind = if self.cfg.const_enums {
                        "const enum"
                    } else {
                        "enum"
                    };
                    Decl::new()
                        .export(true)
                        .kind(kind)
                        .name(convert_enum_type_name(self.cfg, &t.name))
                        .comment(t.description.as_deref())
                        .block(block)
                        .string()
                }
            }
            TypeDef::InputObject(input) => {
                let decl = Decl::new()
                    .export(true)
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
                    decl.kind("type")
                        .content(format!("\n{}", fields.join("\n  |")))
                        .string()
                } else {
                    let block = input
                        .fields
                        .iter()
                        .map(|f| self.input_field(f))
                        .collect::<Vec<_>>()
                        .join("\n");
                    decl.kind("type").block(block).string()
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
        format!(
            "{}{}",
            node_comment(f.description.as_deref(), f.deprecation.as_deref()),
            indent(
                &format!(
                    "{ro}{}{}: {};",
                    f.name,
                    if optional { "?" } else { "" },
                    self.type_string(&f.ty, false)
                ),
                1
            )
        )
    }

    fn object(&self, t: &NamedType, o: &ObjectDef, is_interface: bool) -> String {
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
        fields.extend(o.fields.iter().map(|f| self.field_line(f)));
        let mut decl = Decl::new()
            .export(true)
            .kind("type")
            .name(convert_type_name(self.cfg, &t.name))
            .comment(t.description.as_deref());
        if !is_interface {
            let interfaces: Vec<String> = o
                .interfaces
                .iter()
                .map(|i| convert_type_name(self.cfg, i))
                .collect();
            let mut merged = interfaces.join(" & ");
            if !interfaces.is_empty() && !fields.is_empty() {
                merged.push_str(" & ");
            }
            decl = decl.content(merged);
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
        o.fields
            .iter()
            .filter(|f| !f.args.is_empty())
            .map(|f| {
                let raw = format!(
                    "{}{}Args",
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
                    .export(true)
                    .kind("type")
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
    let body = values
        .iter()
        .map(|v| {
            format!(
                "{}{}",
                transform_comment(v.description.as_deref(), 1),
                indent(&format!("| '{}'", v.name), 1)
            )
        })
        .collect::<Vec<_>>()
        .join("\n");
    Decl::new()
        .export(true)
        .kind("type")
        .comment(t.description.as_deref())
        .name(convert_enum_type_name(cfg, &t.name))
        .content(format!("\n{body}"))
        .string()
}

/// `convertSchemaEnumToDeclarationBlockString` with `outputType: 'const'`.
fn const_object_enum(
    t: &NamedType,
    values: &[crate::schema::EnumValue],
    cfg: &CodegenConfig,
) -> String {
    let enum_type_name = convert_enum_type_name(cfg, &t.name);
    let block = values
        .iter()
        .map(|v| {
            let option_name = convert_enum_member_name(cfg, &v.name, true);
            format!(
                "{}{}",
                transform_comment(v.description.as_deref(), 1),
                indent(&format!("{option_name}: '{}'", v.name), 1)
            )
        })
        .collect::<Vec<_>>()
        .join(",\n");
    let enum_as_const = Decl::new()
        .export(true)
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
