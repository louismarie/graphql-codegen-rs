//! Deterministic canonical GraphQL AST pretty-printer (`graphql-codegen-rs fmt`).
//!
//! Formats both GraphQL SDL (schemas, types, interfaces, unions, enums, input objects,
//! directives, and `extend` extensions) and executable documents (queries, mutations,
//! subscriptions, fragments) into a canonical, idempotent representation while cleanly
//! preserving descriptions and directives.

use crate::ast::{
    print_block_string, print_directive, print_fragment, print_operation, print_value, Definition,
    Directive, DirectiveDefinition, Document, EnumTypeDefinition, FieldDefinition,
    InputObjectTypeDefinition, InputValueDefinition, ObjectTypeDefinition, ScalarTypeDefinition,
    SchemaDefinition, TypeDefinition, UnionTypeDefinition, Value,
};
use crate::{parser, CodegenError};

const SINGLE_LINE_ARGS_MAX_WIDTH: usize = 80;

/// Parses and canonically formats a GraphQL SDL or executable document string.
///
/// Guarantees idempotence (`format_graphql(&format_graphql(src)?) == format_graphql(src)?`)
/// and preserves all descriptions and directives. Empty or comment-only documents format
/// to `""`; non-empty documents always end with a single trailing `\n`.
pub fn format_graphql(source: &str) -> Result<String, CodegenError> {
    if crate::is_blank(source) {
        return Ok(String::new());
    }
    let doc = parser::parse_document(source)?;
    Ok(format_document(&doc))
}

/// Canonically formats a parsed GraphQL [`Document`] AST.
pub fn format_document(doc: &Document) -> String {
    if doc.definitions.is_empty() {
        return String::new();
    }
    let mut parts: Vec<String> = Vec::with_capacity(doc.definitions.len());
    for def in &doc.definitions {
        parts.push(format_definition(def));
    }
    let mut out = parts.join("\n\n");
    out.push('\n');
    out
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
            0x0000..=0x0008 | 0x000b | 0x000c | 0x000d..=0x000f => return false,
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

fn format_description_literal(desc: &str) -> String {
    if is_printable_as_block_string(desc) {
        print_block_string(desc)
    } else {
        let mut out = String::new();
        print_value(
            &Value::String {
                value: desc.to_string(),
                block: false,
            },
            &mut out,
        );
        out
    }
}

fn push_description(desc: Option<&str>, indent: &str, first_in_block: bool, out: &mut String) {
    let Some(text) = desc else {
        return;
    };
    if !indent.is_empty() && !first_in_block {
        out.push('\n');
    }
    let rendered = format_description_literal(text);
    for (idx, line) in rendered.split('\n').enumerate() {
        if idx > 0 {
            out.push('\n');
        }
        if !line.is_empty() || idx == 0 {
            out.push_str(indent);
            out.push_str(line);
        }
    }
    out.push('\n');
}

fn push_directives(directives: &[Directive], out: &mut String) {
    for dir in directives {
        out.push(' ');
        out.push_str(&print_directive(dir));
    }
}

fn format_input_value_inline(iv: &InputValueDefinition) -> String {
    let mut out = String::new();
    out.push_str(&iv.name);
    out.push_str(": ");
    out.push_str(&iv.ty.to_string());
    if let Some(def) = &iv.default_value {
        out.push_str(" = ");
        print_value(def, &mut out);
    }
    push_directives(&iv.directives, &mut out);
    out
}

fn push_arguments_block(args: &[InputValueDefinition], base_indent: &str, out: &mut String) {
    if args.is_empty() {
        return;
    }
    let has_descriptions = args.iter().any(|a| a.description.is_some());
    let inline_items: Vec<String> = args.iter().map(format_input_value_inline).collect();
    let inline_joined = inline_items.join(", ");
    let has_multiline_value = inline_joined.contains('\n');
    let use_multiline =
        has_descriptions || has_multiline_value || inline_joined.len() > SINGLE_LINE_ARGS_MAX_WIDTH;

    if !use_multiline {
        out.push('(');
        out.push_str(&inline_joined);
        out.push(')');
        return;
    }

    let arg_indent = format!("{base_indent}  ");
    out.push_str("(\n");
    for (idx, (arg, inline)) in args.iter().zip(inline_items.iter()).enumerate() {
        push_description(arg.description.as_deref(), &arg_indent, idx == 0, out);
        out.push_str(&arg_indent);
        if inline.contains('\n') {
            for (lidx, line) in inline.split('\n').enumerate() {
                if lidx > 0 {
                    out.push('\n');
                    out.push_str(&arg_indent);
                }
                out.push_str(line);
            }
        } else {
            out.push_str(inline);
        }
        out.push('\n');
    }
    out.push_str(base_indent);
    out.push(')');
}

fn format_definition(def: &Definition) -> String {
    match def {
        Definition::Schema(s) => format_schema(s, false),
        Definition::SchemaExtension(s) => format_schema(s, true),
        Definition::Type(t) => format_type(t, false),
        Definition::TypeExtension(t) => format_type(t, true),
        Definition::Directive(d) => format_directive_def(d),
        Definition::Operation(op) => print_operation(op),
        Definition::Fragment(f) => print_fragment(f),
    }
}

fn format_schema(schema: &SchemaDefinition, is_ext: bool) -> String {
    let mut out = String::new();
    if !is_ext {
        push_description(schema.description.as_deref(), "", true, &mut out);
    }
    if is_ext {
        out.push_str("extend schema");
    } else {
        out.push_str("schema");
    }
    push_directives(&schema.directives, &mut out);
    if !schema.operation_types.is_empty() {
        out.push_str(" {\n");
        for (kind, ty_name) in &schema.operation_types {
            out.push_str("  ");
            out.push_str(kind.as_str());
            out.push_str(": ");
            out.push_str(ty_name);
            out.push('\n');
        }
        out.push('}');
    }
    out
}

fn format_type(ty: &TypeDefinition, is_ext: bool) -> String {
    match ty {
        TypeDefinition::Scalar(s) => format_scalar(s, is_ext),
        TypeDefinition::Object(o) => format_object_or_interface(o, "type", is_ext),
        TypeDefinition::Interface(i) => format_object_or_interface(i, "interface", is_ext),
        TypeDefinition::Union(u) => format_union(u, is_ext),
        TypeDefinition::Enum(e) => format_enum(e, is_ext),
        TypeDefinition::InputObject(io) => format_input_object(io, is_ext),
    }
}

fn format_scalar(s: &ScalarTypeDefinition, is_ext: bool) -> String {
    let mut out = String::new();
    if !is_ext {
        push_description(s.description.as_deref(), "", true, &mut out);
    }
    if is_ext {
        out.push_str("extend ");
    }
    out.push_str("scalar ");
    out.push_str(&s.name);
    push_directives(&s.directives, &mut out);
    out
}

fn format_object_or_interface(o: &ObjectTypeDefinition, kw: &str, is_ext: bool) -> String {
    let mut out = String::new();
    if !is_ext {
        push_description(o.description.as_deref(), "", true, &mut out);
    }
    if is_ext {
        out.push_str("extend ");
    }
    out.push_str(kw);
    out.push(' ');
    out.push_str(&o.name);
    if !o.interfaces.is_empty() {
        out.push_str(" implements ");
        out.push_str(&o.interfaces.join(" & "));
    }
    push_directives(&o.directives, &mut out);
    if !o.fields.is_empty() {
        out.push_str(" {\n");
        for (idx, field) in o.fields.iter().enumerate() {
            format_field(field, idx == 0, &mut out);
        }
        out.push('}');
    }
    out
}

fn format_field(field: &FieldDefinition, first_in_block: bool, out: &mut String) {
    push_description(field.description.as_deref(), "  ", first_in_block, out);
    out.push_str("  ");
    out.push_str(&field.name);
    push_arguments_block(&field.arguments, "  ", out);
    out.push_str(": ");
    out.push_str(&field.ty.to_string());
    push_directives(&field.directives, out);
    out.push('\n');
}

fn format_union(u: &UnionTypeDefinition, is_ext: bool) -> String {
    let mut out = String::new();
    if !is_ext {
        push_description(u.description.as_deref(), "", true, &mut out);
    }
    if is_ext {
        out.push_str("extend ");
    }
    out.push_str("union ");
    out.push_str(&u.name);
    push_directives(&u.directives, &mut out);
    if !u.members.is_empty() {
        out.push_str(" = ");
        out.push_str(&u.members.join(" | "));
    }
    out
}

fn format_enum(e: &EnumTypeDefinition, is_ext: bool) -> String {
    let mut out = String::new();
    if !is_ext {
        push_description(e.description.as_deref(), "", true, &mut out);
    }
    if is_ext {
        out.push_str("extend ");
    }
    out.push_str("enum ");
    out.push_str(&e.name);
    push_directives(&e.directives, &mut out);
    if !e.values.is_empty() {
        out.push_str(" {\n");
        for (idx, val) in e.values.iter().enumerate() {
            push_description(val.description.as_deref(), "  ", idx == 0, &mut out);
            out.push_str("  ");
            out.push_str(&val.name);
            push_directives(&val.directives, &mut out);
            out.push('\n');
        }
        out.push('}');
    }
    out
}

fn format_input_object(io: &InputObjectTypeDefinition, is_ext: bool) -> String {
    let mut out = String::new();
    if !is_ext {
        push_description(io.description.as_deref(), "", true, &mut out);
    }
    if is_ext {
        out.push_str("extend ");
    }
    out.push_str("input ");
    out.push_str(&io.name);
    push_directives(&io.directives, &mut out);
    if !io.fields.is_empty() {
        out.push_str(" {\n");
        for (idx, field) in io.fields.iter().enumerate() {
            push_description(field.description.as_deref(), "  ", idx == 0, &mut out);
            out.push_str("  ");
            let inline = format_input_value_inline(field);
            if inline.contains('\n') {
                for (lidx, line) in inline.split('\n').enumerate() {
                    if lidx > 0 {
                        out.push('\n');
                        out.push_str("  ");
                    }
                    out.push_str(line);
                }
            } else {
                out.push_str(&inline);
            }
            out.push('\n');
        }
        out.push('}');
    }
    out
}

fn format_directive_def(d: &DirectiveDefinition) -> String {
    let mut out = String::new();
    push_description(d.description.as_deref(), "", true, &mut out);
    out.push_str("directive @");
    out.push_str(&d.name);
    push_arguments_block(&d.arguments, "", &mut out);
    push_directives(&d.directives, &mut out);
    if d.repeatable {
        out.push_str(" repeatable");
    }
    out.push_str(" on ");
    out.push_str(&d.locations.join(" | "));
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn formats_messy_sdl_preserving_descriptions_and_directives() {
        let messy = r#"
"""Root API schema"""
schema @link(url: "https://specs.apollo.dev/federation/v2.3", import: ["@key"]) { query: RootQuery, mutation: RootMutation }

"ISO-8601 timestamp" scalar DateTime @specifiedBy(url: "https://scalars.graphql.org/andimarek/date-time")

directive @auth(  """Required role""" role: Role = USER ) repeatable on FIELD_DEFINITION | OBJECT

"""Account status""" enum Role { ADMIN, "Regular user" USER @deprecated(reason: "Use MEMBER"), MEMBER }

input FilterInput @oneOf { "Lookup by ID" id: ID, email: String }

interface Node { id: ID! }

type User implements Node & Entity @key(fields: "id") {
  "Primary key" id: ID!,
  """User display name"""
  name(
    "Include title prefix" withTitle: Boolean = false
  ): String! @auth(role: ADMIN)
}

union SearchResult = User | Post

extend type User { extra: Int }
"#;
        let formatted = format_graphql(messy).expect("format succeeds");
        // Verify idempotence
        let second = format_graphql(&formatted).expect("second format succeeds");
        assert_eq!(formatted, second, "formatter must be idempotent");
        // Verify descriptions and directives preserved
        assert!(formatted.contains("\"\"\"Root API schema\"\"\""));
        assert!(formatted.contains("@link(url: \"https://specs.apollo.dev/federation/v2.3\""));
        assert!(formatted
            .contains("@specifiedBy(url: \"https://scalars.graphql.org/andimarek/date-time\")"));
        assert!(formatted.contains("repeatable on FIELD_DEFINITION | OBJECT"));
        assert!(formatted.contains("@deprecated(reason: \"Use MEMBER\")"));
        assert!(formatted.contains("input FilterInput @oneOf"));
        assert!(formatted.contains("type User implements Node & Entity @key(fields: \"id\")"));
        assert!(formatted.contains("extend type User"));
    }

    #[test]
    fn formats_executable_documents_idempotently() {
        let messy = r#"
fragment   UserFields   on   User  @defer { id, name, profile { avatarUrl } }
query   GetUser( $id : ID! , $withPosts : Boolean = false ) @live {
  me: user( id: $id ) { ...UserFields, ... on Admin { permissions }, posts @include(if: $withPosts) { id title } }
}
"#;
        let formatted = format_graphql(messy).expect("format succeeds");
        let second = format_graphql(&formatted).expect("second format succeeds");
        assert_eq!(formatted, second);
        assert!(formatted.contains("fragment UserFields on User @defer"));
        assert!(formatted.contains("query GetUser($id: ID!, $withPosts: Boolean = false) @live"));
        assert!(formatted.contains("me: user(id: $id)"));
    }

    #[test]
    fn empty_and_comment_only_documents_format_to_empty() {
        assert_eq!(format_graphql("").expect("empty"), "");
        assert_eq!(
            format_graphql("  # just a comment\n\n").expect("comment"),
            ""
        );
    }
}
