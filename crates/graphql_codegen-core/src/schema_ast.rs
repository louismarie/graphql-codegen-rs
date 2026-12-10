//! Port of the `@graphql-codegen/schema-ast` plugin (v7).
//!
//! Prints the merged, sorted GraphQL schema back to SDL matching `graphql-js` 17's
//! `printSchema`, `printIntrospectionSchema`, and AST `print` (for `includeDirectives: true`).

use crate::ast::{print_block_string, print_directive, print_value, Directive, Value};
use crate::config::CodegenConfig;
use crate::schema::{DirectiveDef, FieldDef, InputValue, NamedType, ObjectDef, Schema, TypeDef};
use crate::{CodegenError, PluginOutput};

const SPECIFIED_DIRECTIVES: [&str; 5] = ["deprecated", "include", "oneOf", "skip", "specifiedBy"];
const DEFAULT_DEPRECATION_REASON: &str = "No longer supported";

const FEDERATION_REMOVED_QUERY_FIELDS: [&str; 2] = ["_entities", "_service"];

/// Static GraphQL 17 specified directives as printed by `printIntrospectionSchema`.
const SPECIFIED_DIRECTIVES_SDL: &str = r#""""Marks an element of a GraphQL schema as no longer supported."""
directive @deprecated(
  """
  Explains why this element was deprecated, usually also including a suggestion for how to access supported similar data. Formatted using the Markdown syntax, as specified by [CommonMark](https://commonmark.org/).
  """
  reason: String! = "No longer supported"
) on FIELD_DEFINITION | ARGUMENT_DEFINITION | INPUT_FIELD_DEFINITION | ENUM_VALUE | DIRECTIVE_DEFINITION

"""
Directs the executor to include this field or fragment only when the `if` argument is true.
"""
directive @include(
  """Included when true."""
  if: Boolean!
) on FIELD | FRAGMENT_SPREAD | INLINE_FRAGMENT

"""
Indicates exactly one field must be supplied and this field must not be `null`.
"""
directive @oneOf on INPUT_OBJECT

"""
Directs the executor to skip this field or fragment when the `if` argument is true.
"""
directive @skip(
  """Skipped when true."""
  if: Boolean!
) on FIELD | FRAGMENT_SPREAD | INLINE_FRAGMENT

"""Exposes a URL that specifies the behavior of this scalar."""
directive @specifiedBy(
  """The URL that specifies the behavior of this scalar."""
  url: String!
) on SCALAR"#;

/// Validates the output path extension when `schema-ast` is the sole plugin.
pub fn validate_schema_ast_output(
    output_path: Option<&str>,
    single_plugin: bool,
) -> Result<(), CodegenError> {
    if !single_plugin {
        return Ok(());
    }
    let Some(path) = output_path else {
        return Ok(());
    };
    let ext = std::path::Path::new(path)
        .extension()
        .and_then(|e| e.to_str())
        .map(|e| format!(".{e}"))
        .unwrap_or_default();
    if !matches!(ext.as_str(), ".graphql" | ".gql" | ".graphqls") {
        return Err(CodegenError::Config(
            "Plugin \"schema-ast\" requires extension to be \".graphql\" or \".gql\" or \".graphqls\"!"
                .into(),
        ));
    }
    Ok(())
}

/// Emits the `@graphql-codegen/schema-ast` plugin output for a schema.
pub fn schema_ast_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
    single_plugin: bool,
) -> Result<PluginOutput, CodegenError> {
    validate_schema_ast_output(output_path, single_plugin)?;

    let mut sections: Vec<String> = Vec::new();
    if cfg.include_introspection_types {
        sections.push(print_introspection_schema(schema));
    }
    let printed = if cfg.include_directives {
        print_schema_ast(schema, cfg)
    } else {
        print_schema_sdl(schema, cfg)
    };
    if !printed.is_empty() {
        sections.push(printed);
    }

    Ok(PluginOutput {
        prepend: Vec::new(),
        content: sections.join("\n"),
        append: Vec::new(),
    })
}

fn is_printable_as_block_string(value: &str) -> bool {
    if value.is_empty() {
        return true;
    }
    let mut is_empty_line = true;
    let mut has_indent = false;
    let mut has_common_indent = true;
    let mut seen_non_empty_line = false;
    for ch in value.chars() {
        match ch as u32 {
            0x0000..=0x0008 | 0x000b | 0x000c | 0x000e..=0x000f | 0x000d => return false,
            0x000a => {
                if is_empty_line && !seen_non_empty_line {
                    return false;
                }
                seen_non_empty_line = true;
                is_empty_line = true;
                has_indent = false;
            }
            0x0009 | 0x0020 => {
                if is_empty_line {
                    has_indent = true;
                }
            }
            _ => {
                has_common_indent = has_common_indent && has_indent;
                is_empty_line = false;
            }
        }
    }
    if is_empty_line {
        return false;
    }
    if has_common_indent && seen_non_empty_line {
        return false;
    }
    true
}

fn print_quoted_string(value: &str) -> String {
    let mut out = String::new();
    print_value(
        &Value::String {
            value: value.to_string(),
            block: false,
        },
        &mut out,
    );
    out
}

fn print_description_value(desc: &str) -> String {
    if is_printable_as_block_string(desc) {
        print_block_string(desc)
    } else {
        print_quoted_string(desc)
    }
}

fn print_description_sdl(desc: Option<&str>, indentation: &str, first_in_block: bool) -> String {
    let Some(text) = desc else {
        return String::new();
    };
    let rendered = print_description_value(text);
    let prefix = if !indentation.is_empty() && !first_in_block {
        format!("\n{indentation}")
    } else {
        indentation.to_string()
    };
    format!(
        "{prefix}{}\n",
        rendered.replace('\n', &format!("\n{indentation}"))
    )
}

fn print_description_ast(desc: Option<&str>, indentation: &str) -> String {
    let Some(text) = desc else {
        return String::new();
    };
    let rendered = print_description_value(text);
    format!(
        "{indentation}{}\n",
        rendered.replace('\n', &format!("\n{indentation}"))
    )
}

fn deprecated_suffix(directives: &[Directive]) -> String {
    let Some(dir) = directives.iter().find(|d| d.name == "deprecated") else {
        return String::new();
    };
    let reason = dir.arguments.iter().find_map(|a| {
        if a.name == "reason" {
            match &a.value {
                Value::String { value, .. } => Some(value.as_str()),
                _ => None,
            }
        } else {
            None
        }
    });
    match reason {
        Some(r) if r != DEFAULT_DEPRECATION_REASON => {
            format!(" @deprecated(reason: {})", print_quoted_string(r))
        }
        _ => " @deprecated".to_string(),
    }
}

fn specified_by_suffix(directives: &[Directive]) -> String {
    let Some(dir) = directives.iter().find(|d| d.name == "specifiedBy") else {
        return String::new();
    };
    let url = dir.arguments.iter().find_map(|a| {
        if a.name == "url" {
            match &a.value {
                Value::String { value, .. } => Some(value.as_str()),
                _ => None,
            }
        } else {
            None
        }
    });
    match url {
        Some(u) => format!(" @specifiedBy(url: {})", print_quoted_string(u)),
        None => String::new(),
    }
}

fn has_default_root_operation_types(schema: &Schema) -> bool {
    let q_ok = schema.query_type.as_deref() == schema.get("Query").map(|t| t.name.as_str());
    let m_ok = schema.mutation_type.as_deref() == schema.get("Mutation").map(|t| t.name.as_str());
    let s_ok =
        schema.subscription_type.as_deref() == schema.get("Subscription").map(|t| t.name.as_str());
    q_ok && m_ok && s_ok
}

fn print_schema_definition(
    schema: &Schema,
    force: bool,
    include_directives: bool,
    disable_descriptions: bool,
) -> Option<String> {
    if schema.query_type.is_none()
        && schema.mutation_type.is_none()
        && schema.subscription_type.is_none()
    {
        return None;
    }
    let desc = if disable_descriptions {
        None
    } else {
        schema.description.as_deref()
    };
    if !force && desc.is_none() && has_default_root_operation_types(schema) {
        return None;
    }
    let desc_prefix = if include_directives {
        print_description_ast(desc, "")
    } else {
        print_description_sdl(desc, "", true)
    };
    let mut out = format!("{desc_prefix}schema");
    if include_directives {
        for d in &schema.directives {
            out.push(' ');
            out.push_str(&print_directive(d));
        }
    }
    out.push_str(" {\n");
    if let Some(q) = &schema.query_type {
        out.push_str(&format!("  query: {q}\n"));
    }
    if let Some(m) = &schema.mutation_type {
        out.push_str(&format!("  mutation: {m}\n"));
    }
    if let Some(s) = &schema.subscription_type {
        out.push_str(&format!("  subscription: {s}\n"));
    }
    out.push('}');
    Some(out)
}

fn print_input_value_inner(iv: &InputValue, include_directives: bool) -> String {
    let mut out = format!("{}: {}", iv.name, iv.ty);
    if let Some(def) = &iv.default_value {
        out.push_str(" = ");
        print_value(def, &mut out);
    }
    if include_directives {
        print_directive_list(&iv.directives, &mut out);
    } else {
        out.push_str(&deprecated_suffix(&iv.directives));
    }
    out
}

fn print_directive_list(directives: &[Directive], out: &mut String) {
    for d in directives {
        if d.name == "deprecated" {
            out.push_str(&deprecated_suffix(std::slice::from_ref(d)));
        } else if d.name == "specifiedBy" {
            out.push_str(&specified_by_suffix(std::slice::from_ref(d)));
        } else {
            out.push(' ');
            out.push_str(&print_directive(d));
        }
    }
}

fn print_args(args: &[InputValue], indentation: &str, include_directives: bool) -> String {
    if args.is_empty() {
        return String::new();
    }
    let any_desc = args.iter().any(|a| a.description.is_some());
    if !any_desc {
        let joined: Vec<String> = args
            .iter()
            .map(|a| print_input_value_inner(a, include_directives))
            .collect();
        return format!("({})", joined.join(", "));
    }
    let arg_indent = format!("  {indentation}");
    let items: Vec<String> = args
        .iter()
        .enumerate()
        .map(|(i, a)| {
            let desc = if include_directives {
                print_description_ast(a.description.as_deref(), &arg_indent)
            } else {
                print_description_sdl(a.description.as_deref(), &arg_indent, i == 0)
            };
            format!(
                "{desc}{arg_indent}{}",
                print_input_value_inner(a, include_directives)
            )
        })
        .collect();
    format!("(\n{}\n{indentation})", items.join("\n"))
}

fn print_block(items: &[String]) -> String {
    if items.is_empty() {
        String::new()
    } else {
        format!(" {{\n{}\n}}", items.join("\n"))
    }
}

fn print_directive_def(d: &DirectiveDef, include_directives: bool) -> String {
    let desc = if include_directives {
        print_description_ast(d.description.as_deref(), "")
    } else {
        print_description_sdl(d.description.as_deref(), "", true)
    };
    let args = print_args(&d.args, "", include_directives);
    let rep = if d.repeatable { " repeatable" } else { "" };
    format!(
        "{desc}directive @{}{args}{rep} on {}",
        d.name,
        d.locations.join(" | ")
    )
}

fn print_fields(
    o: &ObjectDef,
    is_query_root: bool,
    cfg: &CodegenConfig,
    include_directives: bool,
) -> String {
    let mut rendered: Vec<String> = Vec::new();
    let mut visible_fields: Vec<&FieldDef> = o
        .fields
        .iter()
        .filter(|f| {
            !(cfg.federation
                && is_query_root
                && FEDERATION_REMOVED_QUERY_FIELDS.contains(&f.name.as_str()))
        })
        .collect();

    for (i, f) in visible_fields.drain(..).enumerate() {
        let desc = if include_directives {
            print_description_ast(f.description.as_deref(), "  ")
        } else {
            print_description_sdl(f.description.as_deref(), "  ", i == 0)
        };
        let mut line = format!(
            "{desc}  {}{}: {}",
            f.name,
            print_args(&f.args, "  ", include_directives),
            f.ty
        );
        if include_directives {
            print_directive_list(&f.directives, &mut line);
        } else {
            line.push_str(&deprecated_suffix(&f.directives));
        }
        rendered.push(line);
    }

    if is_query_root && cfg.include_introspection_types {
        rendered.push("  __schema: __Schema!".to_string());
        rendered.push("  __type(name: String!): __Type".to_string());
    }

    print_block(&rendered)
}

fn print_named_type(
    t: &NamedType,
    is_query_root: bool,
    cfg: &CodegenConfig,
    include_directives: bool,
) -> String {
    let desc = if include_directives {
        print_description_ast(t.description.as_deref(), "")
    } else {
        print_description_sdl(t.description.as_deref(), "", true)
    };
    let mut type_dirs = String::new();
    if include_directives {
        print_directive_list(&t.directives, &mut type_dirs);
    }

    match &t.def {
        TypeDef::Scalar => {
            if include_directives {
                format!("{desc}scalar {}{type_dirs}", t.name)
            } else {
                format!(
                    "{desc}scalar {}{}",
                    t.name,
                    specified_by_suffix(&t.directives)
                )
            }
        }
        TypeDef::Object(o) => {
            let impls = if o.interfaces.is_empty() {
                String::new()
            } else {
                format!(" implements {}", o.interfaces.join(" & "))
            };
            format!(
                "{desc}type {}{impls}{type_dirs}{}",
                t.name,
                print_fields(o, is_query_root, cfg, include_directives)
            )
        }
        TypeDef::Interface(o) => {
            let impls = if o.interfaces.is_empty() {
                String::new()
            } else {
                format!(" implements {}", o.interfaces.join(" & "))
            };
            format!(
                "{desc}interface {}{impls}{type_dirs}{}",
                t.name,
                print_fields(o, false, cfg, include_directives)
            )
        }
        TypeDef::Union(members) => {
            let rhs = if members.is_empty() {
                String::new()
            } else {
                format!(" = {}", members.join(" | "))
            };
            format!("{desc}union {}{type_dirs}{rhs}", t.name)
        }
        TypeDef::Enum(values) => {
            let items: Vec<String> = values
                .iter()
                .enumerate()
                .map(|(i, v)| {
                    let vdesc = if include_directives {
                        print_description_ast(v.description.as_deref(), "  ")
                    } else {
                        print_description_sdl(v.description.as_deref(), "  ", i == 0)
                    };
                    let mut line = format!("{vdesc}  {}", v.name);
                    if include_directives {
                        print_directive_list(&v.directives, &mut line);
                    } else {
                        line.push_str(&deprecated_suffix(&v.directives));
                    }
                    line
                })
                .collect();
            format!("{desc}enum {}{type_dirs}{}", t.name, print_block(&items))
        }
        TypeDef::InputObject(input) => {
            let one_of = if !include_directives && input.one_of {
                " @oneOf"
            } else {
                ""
            };
            let items: Vec<String> = input
                .fields
                .iter()
                .enumerate()
                .map(|(i, f)| {
                    let fdesc = if include_directives {
                        print_description_ast(f.description.as_deref(), "  ")
                    } else {
                        print_description_sdl(f.description.as_deref(), "  ", i == 0)
                    };
                    format!(
                        "{fdesc}  {}",
                        print_input_value_inner(f, include_directives)
                    )
                })
                .collect();
            format!(
                "{desc}input {}{type_dirs}{one_of}{}",
                t.name,
                print_block(&items)
            )
        }
    }
}

fn print_introspection_schema(schema: &Schema) -> String {
    let default_cfg = CodegenConfig::default();
    let mut blocks: Vec<String> = vec![SPECIFIED_DIRECTIVES_SDL.to_string()];
    for name in crate::schema::INTROSPECTION_TYPES_DISCOVERY_ORDER {
        if let Some(t) = schema.get(name) {
            blocks.push(print_named_type(t, false, &default_cfg, false));
        }
    }
    blocks.join("\n\n")
}

fn should_skip_type(t: &NamedType, cfg: &CodegenConfig) -> bool {
    if !cfg.federation {
        return false;
    }
    match &t.def {
        TypeDef::Union(_) => matches!(t.name.as_str(), "_Entity" | "_Any"),
        TypeDef::Object(_) => t.name == "_Service",
        _ => false,
    }
}

fn should_skip_directive(d: &DirectiveDef, _cfg: &CodegenConfig) -> bool {
    SPECIFIED_DIRECTIVES.contains(&d.name.as_str())
}

fn print_schema_sdl(schema: &Schema, cfg: &CodegenConfig) -> String {
    let mut blocks: Vec<String> = Vec::new();
    if let Some(sd) = print_schema_definition(schema, false, false, cfg.disable_descriptions) {
        blocks.push(sd);
    }
    for d in &schema.directive_defs {
        if !should_skip_directive(d, cfg) {
            blocks.push(print_directive_def(d, false));
        }
    }
    for t in schema.user_types() {
        if should_skip_type(t, cfg) {
            continue;
        }
        let is_query = schema.query_type.as_deref() == Some(t.name.as_str());
        blocks.push(print_named_type(t, is_query, cfg, false));
    }
    blocks.join("\n\n")
}

fn print_schema_ast(schema: &Schema, cfg: &CodegenConfig) -> String {
    let mut blocks: Vec<String> = Vec::new();
    if let Some(sd) = print_schema_definition(schema, true, true, cfg.disable_descriptions) {
        blocks.push(sd);
    }
    for d in &schema.directive_defs {
        if !should_skip_directive(d, cfg) {
            blocks.push(print_directive_def(d, true));
        }
    }
    for t in schema.user_types() {
        if should_skip_type(t, cfg) {
            continue;
        }
        let is_query = schema.query_type.as_deref() == Some(t.name.as_str());
        blocks.push(print_named_type(t, is_query, cfg, true));
    }
    blocks.join("\n\n")
}
