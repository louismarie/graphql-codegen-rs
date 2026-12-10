//! GraphQL abstract syntax tree covering the full SDL (type system) and executable
//! document grammar of the GraphQL specification (October 2021 + `@oneOf`).

use serde::Serialize;

/// 1-based source location (`line:column`) captured during lexing/parsing.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default, Serialize)]
pub struct Span {
    pub line: usize,
    pub column: usize,
}

impl Span {
    pub const fn new(line: usize, column: usize) -> Self {
        Span { line, column }
    }

    pub const fn is_known(self) -> bool {
        self.line > 0
    }
}

/// A parsed GraphQL document (SDL, executable definitions, or both).
#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Document {
    pub definitions: Vec<Definition>,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub enum Definition {
    Schema(SchemaDefinition),
    SchemaExtension(SchemaDefinition),
    Type(TypeDefinition),
    TypeExtension(TypeDefinition),
    Directive(DirectiveDefinition),
    Operation(OperationDefinition),
    Fragment(FragmentDefinition),
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize)]
pub enum OperationKind {
    Query,
    Mutation,
    Subscription,
}

impl OperationKind {
    pub fn as_str(self) -> &'static str {
        match self {
            OperationKind::Query => "query",
            OperationKind::Mutation => "mutation",
            OperationKind::Subscription => "subscription",
        }
    }

    /// `pascalCase(operation)` as used for operation type suffixes.
    pub fn pascal(self) -> &'static str {
        match self {
            OperationKind::Query => "Query",
            OperationKind::Mutation => "Mutation",
            OperationKind::Subscription => "Subscription",
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct SchemaDefinition {
    pub description: Option<String>,
    pub directives: Vec<Directive>,
    pub operation_types: Vec<(OperationKind, String)>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub enum TypeDefinition {
    Scalar(ScalarTypeDefinition),
    Object(ObjectTypeDefinition),
    Interface(ObjectTypeDefinition),
    Union(UnionTypeDefinition),
    Enum(EnumTypeDefinition),
    InputObject(InputObjectTypeDefinition),
}

impl TypeDefinition {
    pub fn name(&self) -> &str {
        match self {
            TypeDefinition::Scalar(t) => &t.name,
            TypeDefinition::Object(t) | TypeDefinition::Interface(t) => &t.name,
            TypeDefinition::Union(t) => &t.name,
            TypeDefinition::Enum(t) => &t.name,
            TypeDefinition::InputObject(t) => &t.name,
        }
    }

    pub fn kind_str(&self) -> &'static str {
        match self {
            TypeDefinition::Scalar(_) => "scalar",
            TypeDefinition::Object(_) => "type",
            TypeDefinition::Interface(_) => "interface",
            TypeDefinition::Union(_) => "union",
            TypeDefinition::Enum(_) => "enum",
            TypeDefinition::InputObject(_) => "input",
        }
    }

    pub fn span(&self) -> Span {
        match self {
            TypeDefinition::Scalar(t) => t.span,
            TypeDefinition::Object(t) | TypeDefinition::Interface(t) => t.span,
            TypeDefinition::Union(t) => t.span,
            TypeDefinition::Enum(t) => t.span,
            TypeDefinition::InputObject(t) => t.span,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct ScalarTypeDefinition {
    pub description: Option<String>,
    pub name: String,
    pub directives: Vec<Directive>,
    #[serde(skip)]
    pub span: Span,
}

/// Shared shape of `type` and `interface` definitions.
#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct ObjectTypeDefinition {
    pub description: Option<String>,
    pub name: String,
    pub interfaces: Vec<String>,
    pub directives: Vec<Directive>,
    pub fields: Vec<FieldDefinition>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct FieldDefinition {
    pub description: Option<String>,
    pub name: String,
    pub arguments: Vec<InputValueDefinition>,
    pub ty: Type,
    pub directives: Vec<Directive>,
    #[serde(skip)]
    pub span: Span,
    #[serde(skip)]
    pub type_span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct InputValueDefinition {
    pub description: Option<String>,
    pub name: String,
    pub ty: Type,
    pub default_value: Option<Value>,
    pub directives: Vec<Directive>,
    #[serde(skip)]
    pub span: Span,
    #[serde(skip)]
    pub type_span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct UnionTypeDefinition {
    pub description: Option<String>,
    pub name: String,
    pub directives: Vec<Directive>,
    pub members: Vec<String>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct EnumTypeDefinition {
    pub description: Option<String>,
    pub name: String,
    pub directives: Vec<Directive>,
    pub values: Vec<EnumValueDefinition>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct EnumValueDefinition {
    pub description: Option<String>,
    pub name: String,
    pub directives: Vec<Directive>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct InputObjectTypeDefinition {
    pub description: Option<String>,
    pub name: String,
    pub directives: Vec<Directive>,
    pub fields: Vec<InputValueDefinition>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct DirectiveDefinition {
    pub description: Option<String>,
    pub name: String,
    pub arguments: Vec<InputValueDefinition>,
    pub directives: Vec<Directive>,
    pub repeatable: bool,
    pub locations: Vec<String>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Eq, Hash, Serialize)]
pub enum Type {
    Named(String),
    List(Box<Type>),
    NonNull(Box<Type>),
}

impl Type {
    /// The innermost named type.
    pub fn named(&self) -> &str {
        match self {
            Type::Named(n) => n,
            Type::List(t) | Type::NonNull(t) => t.named(),
        }
    }

    pub fn is_non_null(&self) -> bool {
        matches!(self, Type::NonNull(_))
    }
}

impl std::fmt::Display for Type {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Type::Named(n) => write!(f, "{n}"),
            Type::List(t) => write!(f, "[{t}]"),
            Type::NonNull(t) => write!(f, "{t}!"),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Directive {
    pub name: String,
    pub arguments: Vec<Argument>,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Argument {
    pub name: String,
    pub value: Value,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub enum Value {
    Variable(String),
    Int(String),
    Float(String),
    String { value: String, block: bool },
    Boolean(bool),
    Null,
    Enum(String),
    List(Vec<Value>),
    Object(Vec<(String, Value)>),
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct OperationDefinition {
    pub kind: OperationKind,
    pub name: Option<String>,
    pub variable_definitions: Vec<VariableDefinition>,
    pub directives: Vec<Directive>,
    pub selection_set: SelectionSet,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct VariableDefinition {
    pub name: String,
    pub ty: Type,
    pub default_value: Option<Value>,
    pub directives: Vec<Directive>,
    #[serde(skip)]
    pub span: Span,
    #[serde(skip)]
    pub type_span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct SelectionSet {
    pub selections: Vec<Selection>,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub enum Selection {
    Field(Field),
    FragmentSpread(FragmentSpread),
    InlineFragment(InlineFragment),
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct Field {
    pub alias: Option<String>,
    pub name: String,
    pub arguments: Vec<Argument>,
    pub directives: Vec<Directive>,
    pub selection_set: Option<SelectionSet>,
    #[serde(skip)]
    pub span: Span,
}

impl Field {
    /// Response key (`alias` when present, else the field name).
    pub fn response_name(&self) -> &str {
        self.alias.as_deref().unwrap_or(&self.name)
    }
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct FragmentSpread {
    pub name: String,
    pub directives: Vec<Directive>,
    #[serde(skip)]
    pub span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct InlineFragment {
    pub type_condition: Option<String>,
    pub directives: Vec<Directive>,
    pub selection_set: SelectionSet,
    #[serde(skip)]
    pub span: Span,
    #[serde(skip)]
    pub type_condition_span: Span,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct FragmentDefinition {
    pub name: String,
    pub type_condition: String,
    pub directives: Vec<Directive>,
    pub selection_set: SelectionSet,
    #[serde(skip)]
    pub span: Span,
    #[serde(skip)]
    pub type_condition_span: Span,
}

/// Prints a block string the way `graphql-js` `printBlockString()` does.
pub fn print_block_string(value: &str) -> String {
    let escaped = value.replace("\"\"\"", "\\\"\"\"");
    let normalized = escaped.replace("\r\n", "\n").replace('\r', "\n");
    let lines: Vec<&str> = normalized.split('\n').collect();
    let is_single_line = lines.len() == 1;
    let force_leading_newline = lines.len() > 1
        && lines
            .iter()
            .skip(1)
            .all(|line| line.is_empty() || matches!(line.as_bytes().first(), Some(b' ' | b'\t')));
    let has_trailing_triple_quotes = escaped.ends_with("\\\"\"\"");
    let has_trailing_quote = value.ends_with('"') && !has_trailing_triple_quotes;
    let has_trailing_slash = value.ends_with('\\');
    let force_trailing_newline = has_trailing_quote || has_trailing_slash;
    let print_as_multiple_lines = !is_single_line
        || value.encode_utf16().count() > 70
        || force_trailing_newline
        || force_leading_newline
        || has_trailing_triple_quotes;
    let skip_leading_newline =
        is_single_line && matches!(value.as_bytes().first(), Some(b' ' | b'\t'));
    let mut out = String::with_capacity(escaped.len() + 8);
    out.push_str("\"\"\"");
    if (print_as_multiple_lines && !skip_leading_newline) || force_leading_newline {
        out.push('\n');
    }
    out.push_str(&escaped);
    if print_as_multiple_lines || force_trailing_newline {
        out.push('\n');
    }
    out.push_str("\"\"\"");
    out
}

/// Prints a value the way `graphql-js` `print()` does (used for cache keys).
pub fn print_value(value: &Value, out: &mut String) {
    match value {
        Value::Variable(v) => {
            out.push('$');
            out.push_str(v);
        }
        Value::Int(s) | Value::Float(s) | Value::Enum(s) => out.push_str(s),
        Value::String { value, block } => {
            if *block {
                out.push_str(&print_block_string(value));
            } else {
                out.push('"');
                for c in value.chars() {
                    match c {
                        '"' => out.push_str("\\\""),
                        '\\' => out.push_str("\\\\"),
                        '\n' => out.push_str("\\n"),
                        '\r' => out.push_str("\\r"),
                        '\t' => out.push_str("\\t"),
                        '\u{8}' => out.push_str("\\b"),
                        '\u{c}' => out.push_str("\\f"),
                        c if (c as u32) < 0x20 || (0x7f..=0x9f).contains(&(c as u32)) => {
                            out.push_str(&format!("\\u{:04X}", c as u32));
                        }
                        c => out.push(c),
                    }
                }
                out.push('"');
            }
        }
        Value::Boolean(b) => out.push_str(if *b { "true" } else { "false" }),
        Value::Null => out.push_str("null"),
        Value::List(items) => {
            out.push('[');
            for (i, item) in items.iter().enumerate() {
                if i > 0 {
                    out.push_str(", ");
                }
                print_value(item, out);
            }
            out.push(']');
        }
        Value::Object(fields) => {
            out.push('{');
            for (i, (k, v)) in fields.iter().enumerate() {
                if i > 0 {
                    out.push_str(", ");
                }
                out.push_str(k);
                out.push_str(": ");
                print_value(v, out);
            }
            out.push('}');
        }
    }
}

/// Prints a directive the way `graphql-js` `print()` does.
pub fn print_directive(directive: &Directive) -> String {
    let mut out = String::from("@");
    out.push_str(&directive.name);
    if !directive.arguments.is_empty() {
        out.push('(');
        for (i, arg) in directive.arguments.iter().enumerate() {
            if i > 0 {
                out.push_str(", ");
            }
            out.push_str(&arg.name);
            out.push_str(": ");
            print_value(&arg.value, &mut out);
        }
        out.push(')');
    }
    out
}

fn print_directives(directives: &[Directive], out: &mut String) {
    for d in directives {
        out.push(' ');
        out.push_str(&print_directive(d));
    }
}

const MAX_LINE_LENGTH: usize = 80;

fn print_field_arguments(prefix_len: usize, args: &[Argument], out: &mut String) {
    if args.is_empty() {
        return;
    }
    let rendered: Vec<String> = args
        .iter()
        .map(|a| {
            let mut s = format!("{}: ", a.name);
            print_value(&a.value, &mut s);
            s
        })
        .collect();
    let joined_len: usize =
        rendered.iter().map(String::len).sum::<usize>() + rendered.len().saturating_sub(1) * 2;
    if prefix_len + joined_len + 2 > MAX_LINE_LENGTH {
        out.push_str("(\n");
        for (i, item) in rendered.iter().enumerate() {
            if i > 0 {
                out.push('\n');
            }
            out.push_str("  ");
            push_indented(item, "  ", out);
        }
        out.push_str("\n)");
    } else {
        out.push('(');
        for (i, item) in rendered.iter().enumerate() {
            if i > 0 {
                out.push_str(", ");
            }
            out.push_str(item);
        }
        out.push(')');
    }
}

fn push_indented(text: &str, pad: &str, out: &mut String) {
    if pad.is_empty() || !text.contains('\n') {
        out.push_str(text);
        return;
    }
    for (idx, line) in text.split('\n').enumerate() {
        if idx > 0 {
            out.push('\n');
            out.push_str(pad);
        }
        out.push_str(line);
    }
}

fn print_selection_set_indented(set: &SelectionSet, indent_level: usize, out: &mut String) {
    out.push_str("{\n");
    let pad = "  ".repeat(indent_level + 1);
    for sel in &set.selections {
        out.push_str(&pad);
        match sel {
            Selection::Field(f) => {
                let mut prefix_len = f.name.len();
                if let Some(alias) = &f.alias {
                    out.push_str(alias);
                    out.push_str(": ");
                    prefix_len += alias.len() + 2;
                }
                out.push_str(&f.name);
                if !f.arguments.is_empty() {
                    let mut buf = String::new();
                    print_field_arguments(prefix_len, &f.arguments, &mut buf);
                    push_indented(&buf, &pad, out);
                }
                if !f.directives.is_empty() {
                    let mut buf = String::new();
                    print_directives(&f.directives, &mut buf);
                    push_indented(&buf, &pad, out);
                }
                if let Some(sub) = &f.selection_set {
                    out.push(' ');
                    print_selection_set_indented(sub, indent_level + 1, out);
                }
            }
            Selection::FragmentSpread(s) => {
                out.push_str("...");
                out.push_str(&s.name);
                if !s.directives.is_empty() {
                    let mut buf = String::new();
                    print_directives(&s.directives, &mut buf);
                    push_indented(&buf, &pad, out);
                }
            }
            Selection::InlineFragment(i) => {
                out.push_str("...");
                if let Some(tc) = &i.type_condition {
                    out.push_str(" on ");
                    out.push_str(tc);
                }
                if !i.directives.is_empty() {
                    let mut buf = String::new();
                    print_directives(&i.directives, &mut buf);
                    push_indented(&buf, &pad, out);
                }
                out.push(' ');
                print_selection_set_indented(&i.selection_set, indent_level + 1, out);
            }
        }
        out.push('\n');
    }
    out.push_str(&"  ".repeat(indent_level));
    out.push('}');
}

/// Prints an executable operation definition the way `graphql-js` `print()` does.
pub fn print_operation(op: &OperationDefinition) -> String {
    let mut out = String::new();
    let shorthand = op.kind == OperationKind::Query
        && op.name.is_none()
        && op.variable_definitions.is_empty()
        && op.directives.is_empty();
    if !shorthand {
        out.push_str(op.kind.as_str());
        if let Some(name) = &op.name {
            out.push(' ');
            out.push_str(name);
        }
        if !op.variable_definitions.is_empty() {
            out.push('(');
            for (i, v) in op.variable_definitions.iter().enumerate() {
                if i > 0 {
                    out.push_str(", ");
                }
                out.push('$');
                out.push_str(&v.name);
                out.push_str(": ");
                out.push_str(&v.ty.to_string());
                if let Some(def) = &v.default_value {
                    out.push_str(" = ");
                    print_value(def, &mut out);
                }
                print_directives(&v.directives, &mut out);
            }
            out.push(')');
        }
        print_directives(&op.directives, &mut out);
        out.push(' ');
    }
    print_selection_set_indented(&op.selection_set, 0, &mut out);
    out
}

/// Prints an executable document the way `graphql-js` `print()` does (definitions joined by a
/// blank line, no trailing newline, comments dropped). Type-system definitions are skipped.
pub fn print_executable_document(doc: &Document) -> String {
    let mut parts: Vec<String> = Vec::with_capacity(doc.definitions.len());
    for def in &doc.definitions {
        match def {
            Definition::Operation(op) => parts.push(print_operation(op)),
            Definition::Fragment(f) => parts.push(print_fragment(f)),
            _ => {}
        }
    }
    parts.join("\n\n")
}

/// Prints a fragment definition the way `graphql-js` `print()` does.
pub fn print_fragment(frag: &FragmentDefinition) -> String {
    let mut out = String::from("fragment ");
    out.push_str(&frag.name);
    out.push_str(" on ");
    out.push_str(&frag.type_condition);
    print_directives(&frag.directives, &mut out);
    out.push(' ');
    print_selection_set_indented(&frag.selection_set, 0, &mut out);
    out
}
