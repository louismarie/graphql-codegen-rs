//! Port of the `@graphql-codegen/typescript` plugin (schema base types).

use crate::ast::Type;
use crate::config::{scalar_table, CodegenConfig};
use crate::emit::{indent, node_comment, transform_comment, Decl};
use crate::naming::{convert_name, enum_member_name};
use crate::schema::{FieldDef, InputValue, NamedType, ObjectDef, Schema, TypeDef};
use crate::PluginOutput;

struct TsCtx<'a> {
    schema: &'a Schema,
    cfg: &'a CodegenConfig,
}

/// Emits the `typescript` plugin output for a schema.
pub fn typescript_plugin(schema: &Schema, cfg: &CodegenConfig) -> PluginOutput {
    let ctx = TsCtx { schema, cfg };
    let mut content: Vec<String> = vec![ctx.scalars_definition()];
    for t in schema.user_types() {
        let s = ctx.type_definition(t);
        if !s.is_empty() {
            content.push(s);
        }
    }
    PluginOutput {
        prepend: vec![
            "export type Maybe<T> = T | null;".to_string(),
            "export type InputMaybe<T> = Maybe<T>;".to_string(),
        ],
        content: content.join("\n"),
    }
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

impl TsCtx<'_> {
    fn scalars_definition(&self) -> String {
        let rows = scalar_table(self.schema, self.cfg, false);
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
        Decl::new()
            .export(true)
            .kind("type")
            .name("Scalars")
            .comment(Some(
                "All built-in and custom scalars, mapped to their actual values",
            ))
            .block(lines.join("\n"))
            .string()
    }

    /// `_getTypeForNode`.
    fn named_type(&self, name: &str, input: bool) -> String {
        if self.schema.is_scalar(name) {
            return format!(
                "Scalars['{name}']['{}']",
                if input { "input" } else { "output" }
            );
        }
        convert_name(name)
    }

    /// Visitor `NamedType` / `ListType` / `NonNullType` composition.
    fn type_string(&self, ty: &Type, input: bool) -> String {
        let wrapper = if input { "InputMaybe" } else { "Maybe" };
        match ty {
            Type::Named(n) => format!("{wrapper}<{}>", self.named_type(n, input)),
            Type::List(inner) => format!("{wrapper}<Array<{}>>", self.type_string(inner, input)),
            Type::NonNull(inner) => clear_optional(self.type_string(inner, input)),
        }
    }

    fn type_definition(&self, t: &NamedType) -> String {
        match &t.def {
            TypeDef::Scalar => String::new(),
            TypeDef::Object(o) => self.object(t, o, false),
            TypeDef::Interface(o) => self.object(t, o, true),
            TypeDef::Union(members) => {
                let possible = members
                    .iter()
                    .map(|m| {
                        if self.schema.is_scalar(m) {
                            format!("Scalars['{m}']['output']")
                        } else {
                            convert_name(m)
                        }
                    })
                    .collect::<Vec<_>>()
                    .join(" | ");
                Decl::new()
                    .export(true)
                    .kind("type")
                    .name(convert_name(&t.name))
                    .comment(t.description.as_deref())
                    .content(possible)
                    .string()
            }
            TypeDef::Enum(values) => {
                if self.cfg.enums_as_types {
                    string_literal_enum(t, values)
                } else {
                    let block = values
                        .iter()
                        .map(|v| {
                            format!(
                                "{}{}",
                                node_comment(v.description.as_deref(), v.deprecation.as_deref()),
                                indent(&format!("{} = '{}'", enum_member_name(&v.name), v.name), 1)
                            )
                        })
                        .collect::<Vec<_>>()
                        .join(",\n");
                    Decl::new()
                        .export(true)
                        .kind("enum")
                        .name(convert_name(&t.name))
                        .comment(t.description.as_deref())
                        .block(block)
                        .string()
                }
            }
            TypeDef::InputObject(input) => {
                let decl = Decl::new()
                    .export(true)
                    .name(convert_name(&t.name))
                    .comment(t.description.as_deref());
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
                                            "{}: {};",
                                            f.name,
                                            clear_optional(self.type_string(&f.ty, true))
                                        )
                                    } else {
                                        format!("{n}?: never;")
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
        let optional = !f.ty.is_non_null() || f.default_value.is_some();
        format!(
            "{}{}",
            node_comment(f.description.as_deref(), f.deprecation.as_deref()),
            indent(
                &format!(
                    "{}{}: {};",
                    f.name,
                    if optional { "?" } else { "" },
                    self.type_string(&f.ty, true)
                ),
                1
            )
        )
    }

    fn field_line(&self, f: &FieldDef) -> String {
        let optional = !f.ty.is_non_null();
        format!(
            "{}{}",
            node_comment(f.description.as_deref(), f.deprecation.as_deref()),
            indent(
                &format!(
                    "{}{}: {};",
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
        if !is_interface && !self.cfg.skip_typename {
            let key = if self.cfg.non_optional_typename {
                "__typename"
            } else {
                "__typename?"
            };
            fields.push(indent(&format!("{key}: '{}';", t.name), 1));
        }
        fields.extend(o.fields.iter().map(|f| self.field_line(f)));
        let mut decl = Decl::new()
            .export(true)
            .kind("type")
            .name(convert_name(&t.name))
            .comment(t.description.as_deref());
        if !is_interface {
            let interfaces: Vec<String> = o.interfaces.iter().map(|i| convert_name(i)).collect();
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
                let raw = format!("{}{}Args", t.name, convert_name(&f.name));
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
                    .name(convert_name(&raw))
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
        } else {
            convert_name(base_name)
        };
        let ty = wrap_input_maybe(&base, &a.ty);
        let has_default = a.default_value.is_some();
        let non_null = a.ty.is_non_null();
        let optional = has_default || !non_null;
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

fn wrap_input_maybe(base: &str, ty: &Type) -> String {
    match ty {
        Type::NonNull(inner) => clear_input_maybe(wrap_input_maybe(base, inner)),
        Type::List(inner) => format!("InputMaybe<Array<{}>>", wrap_input_maybe(base, inner)),
        Type::Named(_) => format!("InputMaybe<{base}>"),
    }
}

/// `convertSchemaEnumToDeclarationBlockString` with `outputType: 'string-literal'`.
pub fn string_literal_enum(t: &NamedType, values: &[crate::schema::EnumValue]) -> String {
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
        .name(convert_name(&t.name))
        .content(format!("\n{body}"))
        .string()
}
