//! Recursive-descent parser for the complete GraphQL grammar: type system definitions and
//! extensions (schema, scalar, type, interface, union, enum, input, directive) and executable
//! definitions (operations, fragments, selection sets, aliases, arguments, variables with
//! default values, inline fragments, directives).
//!
//! Nesting depth is bounded (see [`MAX_DEPTH`]) so adversarial input returns a typed error
//! instead of exhausting the stack.

use crate::ast::*;
use crate::lexer::{Lexer, Token, TokenKind};
use crate::CodegenError;

/// Maximum nesting depth of selection sets, list/object values and list types.
pub const MAX_DEPTH: usize = 128;

pub struct Parser<'a> {
    lexer: Lexer<'a>,
    token: Token,
    depth: usize,
}

/// Parses a GraphQL document (SDL and/or executable definitions).
pub fn parse_document(source: &str) -> Result<Document, CodegenError> {
    let mut parser = Parser::new(source)?;
    parser.document()
}

/// Parses a GraphQL document whose 1-based starting position in its host file is
/// `(start_line, start_col)` (e.g. an embedded template literal in a `.ts`/`.tsx`/`.vue` file).
pub fn parse_document_with_offset(
    source: &str,
    start_line: usize,
    start_col: usize,
) -> Result<Document, CodegenError> {
    let mut parser = Parser::new_with_offset(source, start_line, start_col)?;
    parser.document()
}

/// Parses a single constant GraphQL value literal (e.g. `defaultValue` from introspection JSON).
pub fn parse_value(source: &str) -> Result<Value, CodegenError> {
    let mut parser = Parser::new(source)?;
    let val = parser.value(true)?;
    if !parser.peek(&TokenKind::Eof) {
        return Err(parser.unexpected());
    }
    Ok(val)
}

impl<'a> Parser<'a> {
    pub fn new(source: &'a str) -> Result<Self, CodegenError> {
        Self::new_with_offset(source, 1, 1)
    }

    pub fn new_with_offset(
        source: &'a str,
        start_line: usize,
        start_col: usize,
    ) -> Result<Self, CodegenError> {
        let mut lexer = Lexer::new_with_offset(source, start_line, start_col);
        let token = lexer.next_token()?;
        Ok(Parser {
            lexer,
            token,
            depth: 0,
        })
    }

    fn current_span(&self) -> Span {
        Span::new(self.token.line, self.token.column)
    }

    fn advance(&mut self) -> Result<Token, CodegenError> {
        let next = self.lexer.next_token()?;
        Ok(std::mem::replace(&mut self.token, next))
    }

    fn unexpected(&self) -> CodegenError {
        self.error_here(format!("Unexpected {}.", self.token.kind.describe()))
    }

    fn error_here(&self, message: String) -> CodegenError {
        CodegenError::Syntax {
            line: self.token.line,
            column: self.token.column,
            message,
        }
    }

    fn enter(&mut self) -> Result<(), CodegenError> {
        self.depth += 1;
        if self.depth > MAX_DEPTH {
            return Err(self.error_here(format!(
                "Document nesting exceeds the maximum depth of {MAX_DEPTH}."
            )));
        }
        Ok(())
    }

    fn leave(&mut self) {
        self.depth = self.depth.saturating_sub(1);
    }

    fn peek(&self, kind: &TokenKind) -> bool {
        &self.token.kind == kind
    }

    fn peek_keyword(&self, keyword: &str) -> bool {
        matches!(&self.token.kind, TokenKind::Name(n) if n == keyword)
    }

    fn skip(&mut self, kind: &TokenKind) -> Result<bool, CodegenError> {
        if self.peek(kind) {
            self.advance()?;
            Ok(true)
        } else {
            Ok(false)
        }
    }

    fn expect(&mut self, kind: &TokenKind) -> Result<(), CodegenError> {
        if self.peek(kind) {
            self.advance()?;
            Ok(())
        } else {
            Err(self.error_here(format!(
                "Expected {}, found {}.",
                kind.describe(),
                self.token.kind.describe()
            )))
        }
    }

    fn expect_keyword(&mut self, keyword: &str) -> Result<(), CodegenError> {
        if self.peek_keyword(keyword) {
            self.advance()?;
            Ok(())
        } else {
            Err(self.error_here(format!(
                "Expected \"{keyword}\", found {}.",
                self.token.kind.describe()
            )))
        }
    }

    fn name(&mut self) -> Result<String, CodegenError> {
        if let TokenKind::Name(_) = &self.token.kind {
            if let TokenKind::Name(n) = self.advance()?.kind {
                return Ok(n);
            }
        }
        Err(self.error_here(format!(
            "Expected Name, found {}.",
            self.token.kind.describe()
        )))
    }

    fn document(&mut self) -> Result<Document, CodegenError> {
        let mut definitions = Vec::new();
        if self.peek(&TokenKind::Eof) {
            return Err(self.error_here("Syntax Error: Unexpected <EOF>.".into()));
        }
        while !self.peek(&TokenKind::Eof) {
            definitions.push(self.definition()?);
        }
        Ok(Document { definitions })
    }

    fn description(&mut self) -> Result<Option<String>, CodegenError> {
        match &self.token.kind {
            TokenKind::String(_) | TokenKind::BlockString(_) => match self.advance()?.kind {
                TokenKind::String(s) | TokenKind::BlockString(s) => Ok(Some(s)),
                _ => Ok(None),
            },
            _ => Ok(None),
        }
    }

    fn definition(&mut self) -> Result<Definition, CodegenError> {
        if self.peek(&TokenKind::BraceL) {
            let span = self.current_span();
            return Ok(Definition::Operation(OperationDefinition {
                kind: OperationKind::Query,
                name: None,
                variable_definitions: Vec::new(),
                directives: Vec::new(),
                selection_set: self.selection_set()?,
                span,
            }));
        }
        let description = self.description()?;
        let keyword = match &self.token.kind {
            TokenKind::Name(n) => n.clone(),
            _ => return Err(self.unexpected()),
        };
        if description.is_some()
            && matches!(
                keyword.as_str(),
                "query" | "mutation" | "subscription" | "fragment" | "extend"
            )
        {
            return Err(self.error_here(format!("Unexpected description before \"{keyword}\".")));
        }
        match keyword.as_str() {
            "query" | "mutation" | "subscription" => {
                Ok(Definition::Operation(self.operation_definition()?))
            }
            "fragment" => Ok(Definition::Fragment(self.fragment_definition()?)),
            "schema" => {
                self.advance()?;
                Ok(Definition::Schema(self.schema_body(description, false)?))
            }
            "scalar" | "type" | "interface" | "union" | "enum" | "input" => {
                Ok(Definition::Type(self.type_definition(description, false)?))
            }
            "directive" => Ok(Definition::Directive(
                self.directive_definition(description)?,
            )),
            "extend" => {
                self.advance()?;
                if self.peek_keyword("schema") {
                    self.advance()?;
                    Ok(Definition::SchemaExtension(self.schema_body(None, true)?))
                } else {
                    Ok(Definition::TypeExtension(self.type_definition(None, true)?))
                }
            }
            _ => Err(self.unexpected()),
        }
    }

    fn operation_kind(&mut self) -> Result<OperationKind, CodegenError> {
        let kind = match &self.token.kind {
            TokenKind::Name(n) if n == "query" => OperationKind::Query,
            TokenKind::Name(n) if n == "mutation" => OperationKind::Mutation,
            TokenKind::Name(n) if n == "subscription" => OperationKind::Subscription,
            _ => return Err(self.unexpected()),
        };
        self.advance()?;
        Ok(kind)
    }

    fn operation_definition(&mut self) -> Result<OperationDefinition, CodegenError> {
        let kw_span = self.current_span();
        let kind = self.operation_kind()?;
        let (name, span) = if let TokenKind::Name(_) = self.token.kind {
            let name_span = self.current_span();
            (Some(self.name()?), name_span)
        } else {
            (None, kw_span)
        };
        let variable_definitions = self.variable_definitions()?;
        let directives = self.directives(false)?;
        let selection_set = self.selection_set()?;
        Ok(OperationDefinition {
            kind,
            name,
            variable_definitions,
            directives,
            selection_set,
            span,
        })
    }

    fn variable_definitions(&mut self) -> Result<Vec<VariableDefinition>, CodegenError> {
        let mut defs = Vec::new();
        if self.skip(&TokenKind::ParenL)? {
            if self.peek(&TokenKind::ParenR) {
                return Err(self.unexpected());
            }
            while !self.skip(&TokenKind::ParenR)? {
                let var_span = self.current_span();
                self.expect(&TokenKind::Dollar)?;
                let name = self.name()?;
                self.expect(&TokenKind::Colon)?;
                let type_span = self.current_span();
                let ty = self.type_ref()?;
                let default_value = if self.skip(&TokenKind::Equals)? {
                    Some(self.value(true)?)
                } else {
                    None
                };
                let directives = self.directives(true)?;
                defs.push(VariableDefinition {
                    name,
                    ty,
                    default_value,
                    directives,
                    span: var_span,
                    type_span,
                });
            }
        }
        Ok(defs)
    }

    fn fragment_definition(&mut self) -> Result<FragmentDefinition, CodegenError> {
        self.expect_keyword("fragment")?;
        let name_span = self.current_span();
        let name = self.name()?;
        if name == "on" {
            return Err(self.error_here("Unexpected Name \"on\".".into()));
        }
        self.expect_keyword("on")?;
        let type_condition_span = self.current_span();
        let type_condition = self.name()?;
        let directives = self.directives(false)?;
        let selection_set = self.selection_set()?;
        Ok(FragmentDefinition {
            name,
            type_condition,
            directives,
            selection_set,
            span: name_span,
            type_condition_span,
        })
    }

    fn selection_set(&mut self) -> Result<SelectionSet, CodegenError> {
        self.enter()?;
        self.expect(&TokenKind::BraceL)?;
        let mut selections = Vec::new();
        if self.peek(&TokenKind::BraceR) {
            return Err(self.unexpected());
        }
        while !self.skip(&TokenKind::BraceR)? {
            selections.push(self.selection()?);
        }
        self.leave();
        Ok(SelectionSet { selections })
    }

    fn selection(&mut self) -> Result<Selection, CodegenError> {
        let start_span = self.current_span();
        if self.skip(&TokenKind::Spread)? {
            if self.peek_keyword("on") {
                self.advance()?;
                let tc_span = self.current_span();
                let type_condition = Some(self.name()?);
                let directives = self.directives(false)?;
                let selection_set = self.selection_set()?;
                return Ok(Selection::InlineFragment(InlineFragment {
                    type_condition,
                    directives,
                    selection_set,
                    span: start_span,
                    type_condition_span: tc_span,
                }));
            }
            if let TokenKind::Name(_) = self.token.kind {
                let name = self.name()?;
                let directives = self.directives(false)?;
                return Ok(Selection::FragmentSpread(FragmentSpread {
                    name,
                    directives,
                    span: start_span,
                }));
            }
            let directives = self.directives(false)?;
            let selection_set = self.selection_set()?;
            return Ok(Selection::InlineFragment(InlineFragment {
                type_condition: None,
                directives,
                selection_set,
                span: start_span,
                type_condition_span: Span::default(),
            }));
        }
        let first_span = self.current_span();
        let first = self.name()?;
        let (alias, name, field_span) = if self.skip(&TokenKind::Colon)? {
            let ns = self.current_span();
            (Some(first), self.name()?, ns)
        } else {
            (None, first, first_span)
        };
        let arguments = self.arguments(false)?;
        let directives = self.directives(false)?;
        let selection_set = if self.peek(&TokenKind::BraceL) {
            Some(self.selection_set()?)
        } else {
            None
        };
        Ok(Selection::Field(Field {
            alias,
            name,
            arguments,
            directives,
            selection_set,
            span: field_span,
        }))
    }

    fn arguments(&mut self, is_const: bool) -> Result<Vec<Argument>, CodegenError> {
        let mut args = Vec::new();
        if self.skip(&TokenKind::ParenL)? {
            if self.peek(&TokenKind::ParenR) {
                return Err(self.unexpected());
            }
            while !self.skip(&TokenKind::ParenR)? {
                let arg_span = self.current_span();
                let name = self.name()?;
                self.expect(&TokenKind::Colon)?;
                let value = self.value(is_const)?;
                args.push(Argument {
                    name,
                    value,
                    span: arg_span,
                });
            }
        }
        Ok(args)
    }

    fn directives(&mut self, is_const: bool) -> Result<Vec<Directive>, CodegenError> {
        let mut directives = Vec::new();
        while self.skip(&TokenKind::At)? {
            let name = self.name()?;
            let arguments = self.arguments(is_const)?;
            directives.push(Directive { name, arguments });
        }
        Ok(directives)
    }

    fn value(&mut self, is_const: bool) -> Result<Value, CodegenError> {
        match self.token.kind.clone() {
            TokenKind::BracketL => {
                self.enter()?;
                self.advance()?;
                let mut items = Vec::new();
                while !self.skip(&TokenKind::BracketR)? {
                    items.push(self.value(is_const)?);
                }
                self.leave();
                Ok(Value::List(items))
            }
            TokenKind::BraceL => {
                self.enter()?;
                self.advance()?;
                let mut fields = Vec::new();
                while !self.skip(&TokenKind::BraceR)? {
                    let name = self.name()?;
                    self.expect(&TokenKind::Colon)?;
                    fields.push((name, self.value(is_const)?));
                }
                self.leave();
                Ok(Value::Object(fields))
            }
            TokenKind::Int(n) => {
                self.advance()?;
                Ok(Value::Int(n))
            }
            TokenKind::Float(n) => {
                self.advance()?;
                Ok(Value::Float(n))
            }
            TokenKind::String(s) => {
                self.advance()?;
                Ok(Value::String {
                    value: s,
                    block: false,
                })
            }
            TokenKind::BlockString(s) => {
                self.advance()?;
                Ok(Value::String {
                    value: s,
                    block: true,
                })
            }
            TokenKind::Name(n) => {
                self.advance()?;
                Ok(match n.as_str() {
                    "true" => Value::Boolean(true),
                    "false" => Value::Boolean(false),
                    "null" => Value::Null,
                    _ => Value::Enum(n),
                })
            }
            TokenKind::Dollar if !is_const => {
                self.advance()?;
                Ok(Value::Variable(self.name()?))
            }
            _ => Err(self.unexpected()),
        }
    }

    fn type_ref(&mut self) -> Result<Type, CodegenError> {
        let ty = if self.skip(&TokenKind::BracketL)? {
            self.enter()?;
            let inner = self.type_ref()?;
            self.expect(&TokenKind::BracketR)?;
            self.leave();
            Type::List(Box::new(inner))
        } else {
            Type::Named(self.name()?)
        };
        if self.skip(&TokenKind::Bang)? {
            Ok(Type::NonNull(Box::new(ty)))
        } else {
            Ok(ty)
        }
    }

    fn schema_body(
        &mut self,
        description: Option<String>,
        is_extension: bool,
    ) -> Result<SchemaDefinition, CodegenError> {
        let span = self.current_span();
        let directives = self.directives(true)?;
        let mut operation_types = Vec::new();
        if self.peek(&TokenKind::BraceL) || !is_extension {
            self.expect(&TokenKind::BraceL)?;
            if self.peek(&TokenKind::BraceR) {
                return Err(self.unexpected());
            }
            while !self.skip(&TokenKind::BraceR)? {
                let kind = self.operation_kind()?;
                self.expect(&TokenKind::Colon)?;
                operation_types.push((kind, self.name()?));
            }
        }
        Ok(SchemaDefinition {
            description,
            directives,
            operation_types,
            span,
        })
    }

    fn implements(&mut self) -> Result<Vec<String>, CodegenError> {
        let mut interfaces = Vec::new();
        if self.peek_keyword("implements") {
            self.advance()?;
            self.skip(&TokenKind::Amp)?;
            interfaces.push(self.name()?);
            while self.skip(&TokenKind::Amp)? {
                interfaces.push(self.name()?);
            }
        }
        Ok(interfaces)
    }

    fn fields_definition(&mut self) -> Result<Vec<FieldDefinition>, CodegenError> {
        let mut fields = Vec::new();
        if self.skip(&TokenKind::BraceL)? {
            if self.peek(&TokenKind::BraceR) {
                return Err(self.unexpected());
            }
            while !self.skip(&TokenKind::BraceR)? {
                let description = self.description()?;
                let field_span = self.current_span();
                let name = self.name()?;
                let arguments = self.arguments_definition()?;
                self.expect(&TokenKind::Colon)?;
                let type_span = self.current_span();
                let ty = self.type_ref()?;
                let directives = self.directives(true)?;
                fields.push(FieldDefinition {
                    description,
                    name,
                    arguments,
                    ty,
                    directives,
                    span: field_span,
                    type_span,
                });
            }
        }
        Ok(fields)
    }

    fn input_value_definition(&mut self) -> Result<InputValueDefinition, CodegenError> {
        let description = self.description()?;
        let val_span = self.current_span();
        let name = self.name()?;
        self.expect(&TokenKind::Colon)?;
        let type_span = self.current_span();
        let ty = self.type_ref()?;
        let default_value = if self.skip(&TokenKind::Equals)? {
            Some(self.value(true)?)
        } else {
            None
        };
        let directives = self.directives(true)?;
        Ok(InputValueDefinition {
            description,
            name,
            ty,
            default_value,
            directives,
            span: val_span,
            type_span,
        })
    }

    fn arguments_definition(&mut self) -> Result<Vec<InputValueDefinition>, CodegenError> {
        let mut args = Vec::new();
        if self.skip(&TokenKind::ParenL)? {
            if self.peek(&TokenKind::ParenR) {
                return Err(self.unexpected());
            }
            while !self.skip(&TokenKind::ParenR)? {
                args.push(self.input_value_definition()?);
            }
        }
        Ok(args)
    }

    fn type_definition(
        &mut self,
        description: Option<String>,
        is_extension: bool,
    ) -> Result<TypeDefinition, CodegenError> {
        let keyword = match &self.token.kind {
            TokenKind::Name(n) => n.clone(),
            _ => return Err(self.unexpected()),
        };
        self.advance()?;
        let name_span = self.current_span();
        let name = self.name()?;
        let def = match keyword.as_str() {
            "scalar" => {
                let directives = self.directives(true)?;
                if is_extension && directives.is_empty() {
                    return Err(self.unexpected());
                }
                TypeDefinition::Scalar(ScalarTypeDefinition {
                    description,
                    name,
                    directives,
                    span: name_span,
                })
            }
            "type" | "interface" => {
                let interfaces = self.implements()?;
                let directives = self.directives(true)?;
                let fields = self.fields_definition()?;
                if is_extension
                    && interfaces.is_empty()
                    && directives.is_empty()
                    && fields.is_empty()
                {
                    return Err(self.unexpected());
                }
                let def = ObjectTypeDefinition {
                    description,
                    name,
                    interfaces,
                    directives,
                    fields,
                    span: name_span,
                };
                if keyword == "type" {
                    TypeDefinition::Object(def)
                } else {
                    TypeDefinition::Interface(def)
                }
            }
            "union" => {
                let directives = self.directives(true)?;
                let mut members = Vec::new();
                if self.skip(&TokenKind::Equals)? {
                    self.skip(&TokenKind::Pipe)?;
                    members.push(self.name()?);
                    while self.skip(&TokenKind::Pipe)? {
                        members.push(self.name()?);
                    }
                }
                if is_extension && directives.is_empty() && members.is_empty() {
                    return Err(self.unexpected());
                }
                TypeDefinition::Union(UnionTypeDefinition {
                    description,
                    name,
                    directives,
                    members,
                    span: name_span,
                })
            }
            "enum" => {
                let directives = self.directives(true)?;
                let mut values = Vec::new();
                if self.skip(&TokenKind::BraceL)? {
                    if self.peek(&TokenKind::BraceR) {
                        return Err(self.unexpected());
                    }
                    while !self.skip(&TokenKind::BraceR)? {
                        let description = self.description()?;
                        let val_span = self.current_span();
                        let value_name = self.name()?;
                        if matches!(value_name.as_str(), "true" | "false" | "null") {
                            return Err(self.error_here(format!(
                                "Name \"{value_name}\" is reserved and cannot be used for an enum value."
                            )));
                        }
                        let directives = self.directives(true)?;
                        values.push(EnumValueDefinition {
                            description,
                            name: value_name,
                            directives,
                            span: val_span,
                        });
                    }
                }
                if is_extension && directives.is_empty() && values.is_empty() {
                    return Err(self.unexpected());
                }
                TypeDefinition::Enum(EnumTypeDefinition {
                    description,
                    name,
                    directives,
                    values,
                    span: name_span,
                })
            }
            "input" => {
                let directives = self.directives(true)?;
                let mut fields = Vec::new();
                if self.skip(&TokenKind::BraceL)? {
                    if self.peek(&TokenKind::BraceR) {
                        return Err(self.unexpected());
                    }
                    while !self.skip(&TokenKind::BraceR)? {
                        fields.push(self.input_value_definition()?);
                    }
                }
                if is_extension && directives.is_empty() && fields.is_empty() {
                    return Err(self.unexpected());
                }
                TypeDefinition::InputObject(InputObjectTypeDefinition {
                    description,
                    name,
                    directives,
                    fields,
                    span: name_span,
                })
            }
            _ => return Err(self.unexpected()),
        };
        Ok(def)
    }

    fn directive_definition(
        &mut self,
        description: Option<String>,
    ) -> Result<DirectiveDefinition, CodegenError> {
        self.expect_keyword("directive")?;
        self.expect(&TokenKind::At)?;
        let name_span = self.current_span();
        let name = self.name()?;
        let arguments = self.arguments_definition()?;
        let directives = self.directives(true)?;
        let repeatable = if self.peek_keyword("repeatable") {
            self.advance()?;
            true
        } else {
            false
        };
        self.expect_keyword("on")?;
        self.skip(&TokenKind::Pipe)?;
        let mut locations = vec![self.directive_location()?];
        while self.skip(&TokenKind::Pipe)? {
            locations.push(self.directive_location()?);
        }
        Ok(DirectiveDefinition {
            description,
            name,
            arguments,
            directives,
            repeatable,
            locations,
            span: name_span,
        })
    }

    fn directive_location(&mut self) -> Result<String, CodegenError> {
        const LOCATIONS: &[&str] = &[
            "QUERY",
            "MUTATION",
            "SUBSCRIPTION",
            "FIELD",
            "FRAGMENT_DEFINITION",
            "FRAGMENT_SPREAD",
            "INLINE_FRAGMENT",
            "VARIABLE_DEFINITION",
            "FRAGMENT_VARIABLE_DEFINITION",
            "SCHEMA",
            "SCALAR",
            "OBJECT",
            "FIELD_DEFINITION",
            "ARGUMENT_DEFINITION",
            "INTERFACE",
            "UNION",
            "ENUM",
            "ENUM_VALUE",
            "INPUT_OBJECT",
            "INPUT_FIELD_DEFINITION",
            "DIRECTIVE_DEFINITION",
        ];
        let name = self.name()?;
        if LOCATIONS.contains(&name.as_str()) {
            Ok(name)
        } else {
            Err(self.error_here(format!("Unexpected Name \"{name}\".")))
        }
    }
}
