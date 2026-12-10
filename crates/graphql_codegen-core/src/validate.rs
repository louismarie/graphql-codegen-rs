//! Full GraphQL spec validator with accurate `file:line:col` span diagnostics.
//!
//! Validates both SDL schemas and executable documents (including GraphQL extracted from
//! `.ts`, `.tsx`, `.js`, `.jsx`, and `.vue` SFC files) against GraphQL specification rules:
//!
//! - **Schema rules**: duplicate type/field/enum-value/argument/directive names, unknown
//!   type references, input/output type mismatches, invalid `implements` / `union` members,
//!   extension kind mismatches.
//! - **Document rules**: duplicate operation/fragment/variable names, lone anonymous
//!   operation, unknown types/fields/fragments/arguments, missing required arguments,
//!   non-composite fragment conditions, scalar leaf selection rules, impossible fragment
//!   spreads, cyclic fragment spreads (`A -> B -> A`), non-input variable types, undefined
//!   variables, unused variables, and unused fragments.

use crate::ast::{
    print_fragment, Definition, Document, Field, FragmentDefinition, FragmentSpread,
    InlineFragment, OperationDefinition, Selection, SelectionSet, Span, Type, TypeDefinition,
    Value,
};
use crate::config::SkipDocumentsValidation;
use crate::schema::{Schema, TypeDef, BUILT_IN_SCALARS};
use crate::{extract, introspection, lexer, parser, CodegenError, Source};
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Severity of a validation diagnostic.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum DiagnosticSeverity {
    Error,
    Warning,
}

impl fmt::Display for DiagnosticSeverity {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            DiagnosticSeverity::Error => write!(f, "error"),
            DiagnosticSeverity::Warning => write!(f, "warning"),
        }
    }
}

/// 1-based `file:line:col` location of a diagnostic.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Serialize)]
pub struct DiagnosticLocation {
    pub file: String,
    pub line: usize,
    pub column: usize,
}

impl DiagnosticLocation {
    pub fn new(file: impl Into<String>, span: Span) -> Option<Self> {
        let file = file.into();
        if file.is_empty() && !span.is_known() {
            return None;
        }
        Some(DiagnosticLocation {
            file,
            line: span.line.max(1),
            column: span.column.max(1),
        })
    }
}

impl fmt::Display for DiagnosticLocation {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        if self.file.is_empty() {
            write!(f, "{}:{}", self.line, self.column)
        } else {
            write!(f, "{}:{}:{}", self.file, self.line, self.column)
        }
    }
}

/// A single structured GraphQL validation diagnostic.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ValidationDiagnostic {
    pub severity: DiagnosticSeverity,
    pub rule: &'static str,
    pub message: String,
    pub location: Option<DiagnosticLocation>,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub related: Vec<DiagnosticLocation>,
}

impl fmt::Display for ValidationDiagnostic {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        if let Some(loc) = &self.location {
            write!(f, "{loc}: ")?;
        }
        write!(f, "{} [{}]: {}", self.severity, self.rule, self.message)?;
        if !self.related.is_empty() {
            let locs: Vec<String> = self.related.iter().map(ToString::to_string).collect();
            write!(f, " (see also: {})", locs.join(", "))?;
        }
        Ok(())
    }
}

/// Collection of diagnostics produced by [`validate_project`] or [`validate_schema_sources`].
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct ValidationReport {
    pub diagnostics: Vec<ValidationDiagnostic>,
}

impl ValidationReport {
    pub fn is_ok(&self) -> bool {
        !self.has_errors()
    }

    pub fn has_errors(&self) -> bool {
        self.diagnostics
            .iter()
            .any(|d| d.severity == DiagnosticSeverity::Error)
    }

    pub fn error_count(&self) -> usize {
        self.diagnostics
            .iter()
            .filter(|d| d.severity == DiagnosticSeverity::Error)
            .count()
    }

    pub fn warning_count(&self) -> usize {
        self.diagnostics
            .iter()
            .filter(|d| d.severity == DiagnosticSeverity::Warning)
            .count()
    }

    pub fn into_codegen_result(self) -> Result<(), CodegenError> {
        if let Some(first) = self
            .diagnostics
            .iter()
            .find(|d| d.severity == DiagnosticSeverity::Error)
        {
            return Err(CodegenError::Validation(first.to_string()));
        }
        Ok(())
    }
}

/// Feature toggles controlling strictness of the GraphQL spec validator.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ValidationOptions {
    /// Report `NoUnusedFragments` (`Fragment "X" is never used.`).
    pub check_unused_fragments: bool,
    /// Report `NoUnusedVariables` (`Variable "$x" is never used in operation "Y".`).
    pub check_unused_variables: bool,
    /// Report `KnownArgumentNames` and `ProvidedRequiredArguments`.
    pub check_arguments: bool,
    /// Report `PossibleFragmentSpreads`.
    pub check_possible_fragment_spreads: bool,
    /// Allow identical duplicate fragment definitions across files (matching `@graphql-codegen/cli`).
    pub allow_identical_duplicate_fragments: bool,
    /// Skip duplicate operation/fragment name validation (`skipDocumentsValidation.skipDuplicateValidation`).
    pub skip_duplicate_validation: bool,
    /// Skip schema validation of executable documents (`skipDocumentsValidation.skipValidationAgainstSchema`).
    pub skip_validation_against_schema: bool,
    /// List of GraphQL validation rule names (or prefixes) to suppress (`skipDocumentsValidation.ignoreRules`).
    pub ignore_rules: Vec<String>,
}

impl ValidationOptions {
    /// Strict spec validation used by the `validate` subcommand.
    pub fn strict() -> Self {
        Self {
            check_unused_fragments: true,
            check_unused_variables: true,
            check_arguments: true,
            check_possible_fragment_spreads: true,
            allow_identical_duplicate_fragments: false,
            skip_duplicate_validation: false,
            skip_validation_against_schema: false,
            ignore_rules: Vec::new(),
        }
    }

    /// Pre-codegen validation matching `@graphql-codegen/cli` (allows standalone exported
    /// fragments that are not spread in operations in the same run).
    pub fn codegen() -> Self {
        Self {
            check_unused_fragments: false,
            check_unused_variables: false,
            check_arguments: false,
            check_possible_fragment_spreads: false,
            allow_identical_duplicate_fragments: true,
            skip_duplicate_validation: false,
            skip_validation_against_schema: false,
            ignore_rules: Vec::new(),
        }
    }

    /// Pre-codegen validation configured with `skipDocumentsValidation`.
    pub fn for_codegen(skip: Option<&SkipDocumentsValidation>) -> Self {
        let mut opts = Self::codegen();
        match skip {
            Some(SkipDocumentsValidation::Bool(true)) => {
                opts.skip_duplicate_validation = true;
                opts.skip_validation_against_schema = true;
            }
            Some(SkipDocumentsValidation::Bool(false)) | None => {}
            Some(SkipDocumentsValidation::Object(o)) => {
                opts.skip_duplicate_validation = o.skip_duplicate_validation;
                opts.skip_validation_against_schema = o.skip_validation_against_schema;
                opts.ignore_rules = o.ignore_rules.clone();
            }
        }
        opts
    }
}

fn is_rule_ignored(rule: &str, ignore_rules: &[String]) -> bool {
    if ignore_rules.is_empty() {
        return false;
    }
    let with_rule_suffix = format!("{rule}Rule");
    ignore_rules.iter().any(|ignored| {
        let trimmed = ignored.trim_end_matches("Rule");
        rule == ignored
            || rule == trimmed
            || with_rule_suffix.starts_with(ignored.as_str())
            || rule.starts_with(ignored.as_str())
    })
}

impl Default for ValidationOptions {
    fn default() -> Self {
        Self::strict()
    }
}

/// A parsed executable document tagged with its source file name for span diagnostics.
#[derive(Debug, Clone)]
pub struct SourcedDocument<'a> {
    pub source_name: &'a str,
    pub document: &'a Document,
}

fn push_error(
    out: &mut Vec<ValidationDiagnostic>,
    rule: &'static str,
    message: String,
    file: &str,
    span: Span,
    related: Vec<DiagnosticLocation>,
) {
    out.push(ValidationDiagnostic {
        severity: DiagnosticSeverity::Error,
        rule,
        message,
        location: DiagnosticLocation::new(file, span),
        related,
    });
}

fn is_blank_source(body: &str) -> bool {
    let mut lex = lexer::Lexer::new(body);
    matches!(
        lex.next_token(),
        Ok(lexer::Token {
            kind: lexer::TokenKind::Eof,
            ..
        })
    )
}

// ---------------------------------------------------------------------------------------------
// Schema SDL Validation
// ---------------------------------------------------------------------------------------------

/// Validates schema SDL / Introspection JSON sources with exact `file:line:col` span diagnostics.
pub fn validate_schema_sources(sources: &[Source]) -> ValidationReport {
    let mut diagnostics = Vec::new();
    let mut parsed_docs: Vec<(&str, Document)> = Vec::new();

    for s in sources {
        if introspection::is_introspection_json(&s.name, &s.body) {
            match introspection::parse_introspection_json(&s.body) {
                Ok(doc) => parsed_docs.push((&s.name, doc)),
                Err(e) => push_error(
                    &mut diagnostics,
                    "SchemaSyntax",
                    e.to_string(),
                    &s.name,
                    Span::new(1, 1),
                    Vec::new(),
                ),
            }
            continue;
        }
        if is_blank_source(&s.body) {
            continue;
        }
        match parser::parse_document(&s.body) {
            Ok(doc) => parsed_docs.push((&s.name, doc)),
            Err(CodegenError::Syntax {
                line,
                column,
                message,
            }) => push_error(
                &mut diagnostics,
                "SyntaxError",
                message,
                &s.name,
                Span::new(line, column),
                Vec::new(),
            ),
            Err(e) => push_error(
                &mut diagnostics,
                "SyntaxError",
                e.to_string(),
                &s.name,
                Span::new(1, 1),
                Vec::new(),
            ),
        }
    }

    if parsed_docs.is_empty() && diagnostics.is_empty() {
        push_error(
            &mut diagnostics,
            "SchemaDefinitions",
            "No type definitions found in schema sources.".to_string(),
            "",
            Span::default(),
            Vec::new(),
        );
        return ValidationReport { diagnostics };
    }

    // Track type kinds and first definition location across all schema files.
    let mut defined_types: BTreeMap<&str, (&'static str, Option<DiagnosticLocation>)> =
        BTreeMap::new();
    let mut all_type_kinds: BTreeMap<&str, &'static str> = BTreeMap::new();
    for builtin in BUILT_IN_SCALARS {
        all_type_kinds.insert(builtin, "scalar");
    }
    let mut defined_directives: BTreeMap<&str, Option<DiagnosticLocation>> = BTreeMap::new();
    let mut type_fields: BTreeMap<&str, BTreeMap<&str, Option<DiagnosticLocation>>> =
        BTreeMap::new();
    let mut enum_values: BTreeMap<&str, BTreeMap<&str, Option<DiagnosticLocation>>> =
        BTreeMap::new();

    for (file, doc) in &parsed_docs {
        for def in &doc.definitions {
            match def {
                Definition::Type(t) => {
                    let name = t.name();
                    let kind = t.kind_str();
                    let loc = DiagnosticLocation::new(*file, t.span());
                    if let Some((prev_kind, prev_loc)) = defined_types.get(name) {
                        let related = prev_loc.clone().into_iter().collect();
                        if *prev_kind != kind {
                            push_error(
                                &mut diagnostics,
                                "UniqueTypeNames",
                                format!(
                                    "There can be only one type named \"{name}\" (redefined as {kind}, previously {prev_kind})."
                                ),
                                file,
                                t.span(),
                                related,
                            );
                        } else {
                            push_error(
                                &mut diagnostics,
                                "UniqueTypeNames",
                                format!("There can be only one type named \"{name}\"."),
                                file,
                                t.span(),
                                related,
                            );
                        }
                    } else {
                        defined_types.insert(name, (kind, loc));
                    }
                    if let Some(prev_kind) = all_type_kinds.get(name) {
                        if *prev_kind != kind && !defined_types.contains_key(name) {
                            push_error(
                                &mut diagnostics,
                                "TypeKindMismatch",
                                format!(
                                    "Type \"{name}\" is defined as {prev_kind} but redefined as {kind}."
                                ),
                                file,
                                t.span(),
                                Vec::new(),
                            );
                        }
                    } else {
                        all_type_kinds.insert(name, kind);
                    }
                    check_type_member_uniqueness(
                        file,
                        t,
                        &mut type_fields,
                        &mut enum_values,
                        &mut diagnostics,
                    );
                }
                Definition::TypeExtension(t) => {
                    let name = t.name();
                    let kind = t.kind_str();
                    if let Some(prev_kind) = all_type_kinds.get(name) {
                        if *prev_kind != kind {
                            let related = defined_types
                                .get(name)
                                .and_then(|(_, l)| l.clone())
                                .into_iter()
                                .collect();
                            push_error(
                                &mut diagnostics,
                                "TypeKindMismatch",
                                format!("Cannot extend {prev_kind} \"{name}\" as {kind}."),
                                file,
                                t.span(),
                                related,
                            );
                        }
                    } else {
                        all_type_kinds.insert(name, kind);
                    }
                    check_type_member_uniqueness(
                        file,
                        t,
                        &mut type_fields,
                        &mut enum_values,
                        &mut diagnostics,
                    );
                }
                Definition::Directive(d) => {
                    let loc = DiagnosticLocation::new(*file, d.span);
                    if let Some(prev_loc) = defined_directives.get(d.name.as_str()) {
                        push_error(
                            &mut diagnostics,
                            "UniqueDirectiveNames",
                            format!("There can be only one directive named \"@{}\".", d.name),
                            file,
                            d.span,
                            prev_loc.clone().into_iter().collect(),
                        );
                    } else {
                        defined_directives.insert(d.name.as_str(), loc);
                    }
                    check_unique_args(file, &d.arguments, &mut diagnostics);
                }
                Definition::Schema(_) | Definition::SchemaExtension(_) => {}
                Definition::Operation(op) => push_error(
                    &mut diagnostics,
                    "ExecutableDefinitionsInSchema",
                    "Executable definitions (operations/fragments) are not allowed in the schema."
                        .to_string(),
                    file,
                    op.span,
                    Vec::new(),
                ),
                Definition::Fragment(f) => push_error(
                    &mut diagnostics,
                    "ExecutableDefinitionsInSchema",
                    "Executable definitions (operations/fragments) are not allowed in the schema."
                        .to_string(),
                    file,
                    f.span,
                    Vec::new(),
                ),
            }
        }
    }

    // Second pass: validate type references in schema definitions with exact spans.
    let is_input_kind = |k: &str| matches!(k, "scalar" | "enum" | "input");
    let is_output_kind = |k: &str| matches!(k, "scalar" | "enum" | "type" | "interface" | "union");

    for (file, doc) in &parsed_docs {
        for def in &doc.definitions {
            match def {
                Definition::Schema(s) | Definition::SchemaExtension(s) => {
                    for (_, root_name) in &s.operation_types {
                        match all_type_kinds.get(root_name.as_str()).copied() {
                            Some("type") => {}
                            Some(other) => push_error(
                                &mut diagnostics,
                                "KnownTypeNames",
                                format!(
                                    "Root operation type \"{root_name}\" must be an object type, found {other}."
                                ),
                                file,
                                s.span,
                                Vec::new(),
                            ),
                            None => push_error(
                                &mut diagnostics,
                                "KnownTypeNames",
                                format!("Unknown root operation type \"{root_name}\"."),
                                file,
                                s.span,
                                Vec::new(),
                            ),
                        }
                    }
                }
                Definition::Type(t) | Definition::TypeExtension(t) => match t {
                    TypeDefinition::Object(o) | TypeDefinition::Interface(o) => {
                        for iface in &o.interfaces {
                            match all_type_kinds.get(iface.as_str()).copied() {
                                Some("interface") => {}
                                Some(_) => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!(
                                        "Type \"{}\" can only implement interfaces, \"{iface}\" is not one.",
                                        o.name
                                    ),
                                    file,
                                    o.span,
                                    Vec::new(),
                                ),
                                None => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!("Unknown type \"{iface}\"."),
                                    file,
                                    o.span,
                                    Vec::new(),
                                ),
                            }
                        }
                        for f in &o.fields {
                            let target = f.ty.named();
                            match all_type_kinds.get(target).copied() {
                                Some(k) if is_output_kind(k) => {}
                                Some(_) => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!(
                                        "Field \"{}.{}\" must be an output type, found \"{}\".",
                                        o.name, f.name, f.ty
                                    ),
                                    file,
                                    f.type_span,
                                    Vec::new(),
                                ),
                                None => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!("Unknown type \"{target}\"."),
                                    file,
                                    f.type_span,
                                    Vec::new(),
                                ),
                            }
                            for a in &f.arguments {
                                let at = a.ty.named();
                                match all_type_kinds.get(at).copied() {
                                    Some(k) if is_input_kind(k) => {}
                                    Some(_) => push_error(
                                        &mut diagnostics,
                                        "KnownTypeNames",
                                        format!(
                                            "Argument \"{}.{}({})\" must be an input type, found \"{}\".",
                                            o.name, f.name, a.name, a.ty
                                        ),
                                        file,
                                        a.type_span,
                                        Vec::new(),
                                    ),
                                    None => push_error(
                                        &mut diagnostics,
                                        "KnownTypeNames",
                                        format!("Unknown type \"{at}\"."),
                                        file,
                                        a.type_span,
                                        Vec::new(),
                                    ),
                                }
                            }
                        }
                    }
                    TypeDefinition::Union(u) => {
                        for m in &u.members {
                            match all_type_kinds.get(m.as_str()).copied() {
                                Some("type") => {}
                                Some(_) => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!(
                                        "Union \"{}\" can only include object types, \"{m}\" is not one.",
                                        u.name
                                    ),
                                    file,
                                    u.span,
                                    Vec::new(),
                                ),
                                None => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!("Unknown type \"{m}\"."),
                                    file,
                                    u.span,
                                    Vec::new(),
                                ),
                            }
                        }
                    }
                    TypeDefinition::InputObject(i) => {
                        for f in &i.fields {
                            let ft = f.ty.named();
                            match all_type_kinds.get(ft).copied() {
                                Some(k) if is_input_kind(k) => {}
                                Some(_) => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!(
                                        "Input field \"{}.{}\" must be an input type, found \"{}\".",
                                        i.name, f.name, f.ty
                                    ),
                                    file,
                                    f.type_span,
                                    Vec::new(),
                                ),
                                None => push_error(
                                    &mut diagnostics,
                                    "KnownTypeNames",
                                    format!("Unknown type \"{ft}\"."),
                                    file,
                                    f.type_span,
                                    Vec::new(),
                                ),
                            }
                        }
                    }
                    TypeDefinition::Scalar(_) | TypeDefinition::Enum(_) => {}
                },
                Definition::Directive(d) => {
                    for a in &d.arguments {
                        let at = a.ty.named();
                        match all_type_kinds.get(at).copied() {
                            Some(k) if is_input_kind(k) => {}
                            Some(_) => push_error(
                                &mut diagnostics,
                                "KnownTypeNames",
                                format!(
                                    "Directive argument \"@{}({})\" must be an input type, found \"{}\".",
                                    d.name, a.name, a.ty
                                ),
                                file,
                                a.type_span,
                                Vec::new(),
                            ),
                            None => push_error(
                                &mut diagnostics,
                                "KnownTypeNames",
                                format!("Unknown type \"{at}\"."),
                                file,
                                a.type_span,
                                Vec::new(),
                            ),
                        }
                    }
                }
                Definition::Operation(_) | Definition::Fragment(_) => {}
            }
        }
    }

    ValidationReport { diagnostics }
}

fn check_unique_args(
    file: &str,
    args: &[crate::ast::InputValueDefinition],
    diagnostics: &mut Vec<ValidationDiagnostic>,
) {
    let mut seen: BTreeMap<&str, Option<DiagnosticLocation>> = BTreeMap::new();
    for a in args {
        let loc = DiagnosticLocation::new(file, a.span);
        if let Some(prev) = seen.get(a.name.as_str()) {
            push_error(
                diagnostics,
                "UniqueArgumentDefinitionNames",
                format!("There can be only one argument named \"{}\".", a.name),
                file,
                a.span,
                prev.clone().into_iter().collect(),
            );
        } else {
            seen.insert(a.name.as_str(), loc);
        }
    }
}

fn check_type_member_uniqueness<'a>(
    file: &str,
    t: &'a TypeDefinition,
    type_fields: &mut BTreeMap<&'a str, BTreeMap<&'a str, Option<DiagnosticLocation>>>,
    enum_values: &mut BTreeMap<&'a str, BTreeMap<&'a str, Option<DiagnosticLocation>>>,
    diagnostics: &mut Vec<ValidationDiagnostic>,
) {
    match t {
        TypeDefinition::Object(o) | TypeDefinition::Interface(o) => {
            let fields_map = type_fields.entry(o.name.as_str()).or_default();
            for f in &o.fields {
                let loc = DiagnosticLocation::new(file, f.span);
                if let Some(prev) = fields_map.get(f.name.as_str()) {
                    push_error(
                        diagnostics,
                        "UniqueFieldDefinitionNames",
                        format!("Field \"{}.{}\" can only be defined once.", o.name, f.name),
                        file,
                        f.span,
                        prev.clone().into_iter().collect(),
                    );
                } else {
                    fields_map.insert(f.name.as_str(), loc);
                }
                check_unique_args(file, &f.arguments, diagnostics);
            }
        }
        TypeDefinition::InputObject(i) => {
            let fields_map = type_fields.entry(i.name.as_str()).or_default();
            for f in &i.fields {
                let loc = DiagnosticLocation::new(file, f.span);
                if let Some(prev) = fields_map.get(f.name.as_str()) {
                    push_error(
                        diagnostics,
                        "UniqueInputFieldNames",
                        format!(
                            "Input field \"{}.{}\" can only be defined once.",
                            i.name, f.name
                        ),
                        file,
                        f.span,
                        prev.clone().into_iter().collect(),
                    );
                } else {
                    fields_map.insert(f.name.as_str(), loc);
                }
            }
        }
        TypeDefinition::Enum(e) => {
            let vals_map = enum_values.entry(e.name.as_str()).or_default();
            for v in &e.values {
                let loc = DiagnosticLocation::new(file, v.span);
                if let Some(prev) = vals_map.get(v.name.as_str()) {
                    push_error(
                        diagnostics,
                        "UniqueEnumValueNames",
                        format!(
                            "Enum value \"{}.{}\" can only be defined once.",
                            e.name, v.name
                        ),
                        file,
                        v.span,
                        prev.clone().into_iter().collect(),
                    );
                } else {
                    vals_map.insert(v.name.as_str(), loc);
                }
            }
        }
        TypeDefinition::Scalar(_) | TypeDefinition::Union(_) => {}
    }
}

// ---------------------------------------------------------------------------------------------
// Executable Document Validation
// ---------------------------------------------------------------------------------------------

/// Pre-codegen document validation (returns the first error as `CodegenError::Validation`).
pub fn validate_documents(schema: &Schema, documents: &[Document]) -> Result<(), CodegenError> {
    validate_documents_with_options(schema, documents, &ValidationOptions::codegen())
}

/// Pre-codegen document validation with explicit [`ValidationOptions`] (honoring
/// `skipDocumentsValidation` and `ignoreRules`).
pub fn validate_documents_with_options(
    schema: &Schema,
    documents: &[Document],
    options: &ValidationOptions,
) -> Result<(), CodegenError> {
    let sourced: Vec<SourcedDocument<'_>> = documents
        .iter()
        .map(|document| SourcedDocument {
            source_name: "",
            document,
        })
        .collect();
    validate_sourced_documents(schema, &sourced, options).into_codegen_result()
}

/// Validates a full GraphQL project (schema sources + document sources including `.ts`/`.tsx`/`.vue`)
/// and returns all diagnostics with exact `file:line:col` locations.
pub fn validate_project(
    schema_sources: &[Source],
    document_sources: &[Source],
    options: &ValidationOptions,
) -> ValidationReport {
    let mut report = validate_schema_sources(schema_sources);

    let schema = match crate::build_schema(schema_sources) {
        Ok(s) => s,
        Err(e) => {
            if !report.has_errors() {
                push_error(
                    &mut report.diagnostics,
                    "Schema",
                    e.to_string(),
                    "",
                    Span::default(),
                    Vec::new(),
                );
            }
            return report;
        }
    };

    if document_sources.is_empty() {
        return report;
    }

    let mut sorted: Vec<&Source> = document_sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));

    let mut owned_docs: Vec<(String, Document)> = Vec::new();
    for s in sorted {
        if extract::is_extractable_code_file(&s.name) {
            let extracted = extract::extract_documents(&s.name, &s.body);
            for item in extracted.documents {
                if is_blank_source(&item.body) {
                    continue;
                }
                match parser::parse_document_with_offset(&item.body, item.line, item.column) {
                    Ok(doc) => owned_docs.push((s.name.clone(), doc)),
                    Err(CodegenError::Syntax {
                        line,
                        column,
                        message,
                    }) => push_error(
                        &mut report.diagnostics,
                        "SyntaxError",
                        message,
                        &s.name,
                        Span::new(line, column),
                        Vec::new(),
                    ),
                    Err(e) => push_error(
                        &mut report.diagnostics,
                        "SyntaxError",
                        e.to_string(),
                        &s.name,
                        Span::new(item.line, item.column),
                        Vec::new(),
                    ),
                }
            }
        } else if !is_blank_source(&s.body) {
            match parser::parse_document(&s.body) {
                Ok(doc) => owned_docs.push((s.name.clone(), doc)),
                Err(CodegenError::Syntax {
                    line,
                    column,
                    message,
                }) => push_error(
                    &mut report.diagnostics,
                    "SyntaxError",
                    message,
                    &s.name,
                    Span::new(line, column),
                    Vec::new(),
                ),
                Err(e) => push_error(
                    &mut report.diagnostics,
                    "SyntaxError",
                    e.to_string(),
                    &s.name,
                    Span::new(1, 1),
                    Vec::new(),
                ),
            }
        }
    }

    let sourced: Vec<SourcedDocument<'_>> = owned_docs
        .iter()
        .map(|(name, document)| SourcedDocument {
            source_name: name.as_str(),
            document,
        })
        .collect();
    let doc_report = validate_sourced_documents(&schema, &sourced, options);
    report.diagnostics.extend(doc_report.diagnostics);
    report
}

struct FragmentEntry<'a> {
    file: &'a str,
    def: &'a FragmentDefinition,
}

/// Validates parsed sourced executable documents against a built [`Schema`], collecting all
/// diagnostics with exact `file:line:col` spans.
pub fn validate_sourced_documents(
    schema: &Schema,
    documents: &[SourcedDocument<'_>],
    options: &ValidationOptions,
) -> ValidationReport {
    if options.skip_duplicate_validation && options.skip_validation_against_schema {
        return ValidationReport::default();
    }

    let mut diagnostics = Vec::new();
    let mut fragments: BTreeMap<&str, FragmentEntry<'_>> = BTreeMap::new();
    let mut operation_names: BTreeMap<&str, Option<DiagnosticLocation>> = BTreeMap::new();
    let mut operation_count = 0usize;
    let mut anonymous_ops: Vec<(&str, Span)> = Vec::new();

    for sd in documents {
        for def in &sd.document.definitions {
            match def {
                Definition::Fragment(f) => {
                    if let Some(prev) = fragments.get(f.name.as_str()) {
                        let identical = print_fragment(prev.def) == print_fragment(f);
                        if !options.skip_duplicate_validation
                            && (!identical || !options.allow_identical_duplicate_fragments)
                        {
                            let related = DiagnosticLocation::new(prev.file, prev.def.span)
                                .into_iter()
                                .collect();
                            push_error(
                                &mut diagnostics,
                                "UniqueFragmentNames",
                                format!("There can be only one fragment named \"{}\".", f.name),
                                sd.source_name,
                                f.span,
                                related,
                            );
                        }
                    } else {
                        fragments.insert(
                            f.name.as_str(),
                            FragmentEntry {
                                file: sd.source_name,
                                def: f,
                            },
                        );
                    }
                }
                Definition::Operation(op) => {
                    operation_count += 1;
                    match &op.name {
                        Some(n) => {
                            if let Some(prev) = operation_names.get(n.as_str()) {
                                if !options.skip_duplicate_validation {
                                    push_error(
                                        &mut diagnostics,
                                        "UniqueOperationNames",
                                        format!("There can be only one operation named \"{n}\"."),
                                        sd.source_name,
                                        op.span,
                                        prev.clone().into_iter().collect(),
                                    );
                                }
                            } else {
                                operation_names.insert(
                                    n.as_str(),
                                    DiagnosticLocation::new(sd.source_name, op.span),
                                );
                            }
                        }
                        None => anonymous_ops.push((sd.source_name, op.span)),
                    }
                }
                Definition::Type(t) | Definition::TypeExtension(t) => {
                    if !options.skip_validation_against_schema {
                        push_error(
                            &mut diagnostics,
                            "ExecutableDefinitions",
                            "Type system definitions are not allowed in operation documents."
                                .to_string(),
                            sd.source_name,
                            t.span(),
                            Vec::new(),
                        );
                    }
                }
                Definition::Schema(s) | Definition::SchemaExtension(s) => {
                    if !options.skip_validation_against_schema {
                        push_error(
                            &mut diagnostics,
                            "ExecutableDefinitions",
                            "Type system definitions are not allowed in operation documents."
                                .to_string(),
                            sd.source_name,
                            s.span,
                            Vec::new(),
                        );
                    }
                }
                Definition::Directive(d) => {
                    if !options.skip_validation_against_schema {
                        push_error(
                            &mut diagnostics,
                            "ExecutableDefinitions",
                            "Type system definitions are not allowed in operation documents."
                                .to_string(),
                            sd.source_name,
                            d.span,
                            Vec::new(),
                        );
                    }
                }
            }
        }
    }

    if options.skip_validation_against_schema {
        diagnostics.retain(|d| !is_rule_ignored(d.rule, &options.ignore_rules));
        return ValidationReport { diagnostics };
    }

    if !anonymous_ops.is_empty() && operation_count > 1 {
        for (file, span) in &anonymous_ops {
            push_error(
                &mut diagnostics,
                "LoneAnonymousOperation",
                "This anonymous operation must be the only defined operation.".to_string(),
                file,
                *span,
                Vec::new(),
            );
        }
    }

    let ctx = Validator {
        schema,
        fragments: &fragments,
        options,
    };

    for entry in fragments.values() {
        let f = entry.def;
        if !schema.is_composite(&f.type_condition) {
            let (rule, msg) = match schema.get(&f.type_condition) {
                None => (
                    "KnownTypeNames",
                    format!("Unknown type \"{}\".", f.type_condition),
                ),
                Some(_) => (
                    "FragmentsOnCompositeTypes",
                    format!(
                        "Fragment \"{}\" cannot condition on non composite type \"{}\".",
                        f.name, f.type_condition
                    ),
                ),
            };
            let span = if f.type_condition_span.is_known() {
                f.type_condition_span
            } else {
                f.span
            };
            push_error(&mut diagnostics, rule, msg, entry.file, span, Vec::new());
        } else {
            ctx.selection_set(
                entry.file,
                &f.type_condition,
                &f.selection_set,
                &mut diagnostics,
            );
        }
    }

    ctx.check_fragment_cycles(&mut diagnostics);

    let mut used_fragments_globally: BTreeSet<&str> = BTreeSet::new();
    for sd in documents {
        for def in &sd.document.definitions {
            let Definition::Operation(op) = def else {
                continue;
            };
            ctx.validate_operation(
                sd.source_name,
                op,
                &mut used_fragments_globally,
                &mut diagnostics,
            );
        }
    }

    if options.check_unused_fragments {
        for (name, entry) in &fragments {
            if !used_fragments_globally.contains(name) {
                push_error(
                    &mut diagnostics,
                    "NoUnusedFragments",
                    format!("Fragment \"{name}\" is never used."),
                    entry.file,
                    entry.def.span,
                    Vec::new(),
                );
            }
        }
    }

    if !options.ignore_rules.is_empty() {
        diagnostics.retain(|d| !is_rule_ignored(d.rule, &options.ignore_rules));
    }

    ValidationReport { diagnostics }
}

fn collect_variables(value: &Value, out: &mut BTreeSet<String>) {
    match value {
        Value::Variable(v) => {
            out.insert(v.clone());
        }
        Value::List(items) => items.iter().for_each(|i| collect_variables(i, out)),
        Value::Object(fields) => fields.iter().for_each(|(_, v)| collect_variables(v, out)),
        _ => {}
    }
}

struct Validator<'a> {
    schema: &'a Schema,
    fragments: &'a BTreeMap<&'a str, FragmentEntry<'a>>,
    options: &'a ValidationOptions,
}

impl<'a> Validator<'a> {
    fn validate_operation(
        &self,
        file: &'a str,
        op: &'a OperationDefinition,
        used_fragments_globally: &mut BTreeSet<&'a str>,
        diagnostics: &mut Vec<ValidationDiagnostic>,
    ) {
        let label = op.name.as_deref().unwrap_or("<anonymous>");
        let Some(root) = self.schema.root_type(op.kind) else {
            push_error(
                diagnostics,
                "KnownRootType",
                format!(
                    "Schema is not configured to execute {} operation \"{label}\".",
                    op.kind.as_str()
                ),
                file,
                op.span,
                Vec::new(),
            );
            return;
        };

        let mut defined: BTreeMap<&str, (Span, Option<DiagnosticLocation>)> = BTreeMap::new();
        for v in &op.variable_definitions {
            let loc = DiagnosticLocation::new(file, v.span);
            if let Some((_, prev_loc)) = defined.get(v.name.as_str()) {
                push_error(
                    diagnostics,
                    "UniqueVariableNames",
                    format!("There can be only one variable named \"${}\".", v.name),
                    file,
                    v.span,
                    prev_loc.clone().into_iter().collect(),
                );
            } else {
                defined.insert(v.name.as_str(), (v.span, loc));
            }
            let type_span = if v.type_span.is_known() {
                v.type_span
            } else {
                v.span
            };
            match self.schema.get(v.ty.named()).map(|t| &t.def) {
                Some(TypeDef::Scalar | TypeDef::Enum(_) | TypeDef::InputObject(_)) => {}
                Some(_) => push_error(
                    diagnostics,
                    "VariablesAreInputTypes",
                    format!(
                        "Variable \"${}\" cannot be non-input type \"{}\".",
                        v.name, v.ty
                    ),
                    file,
                    type_span,
                    Vec::new(),
                ),
                None => push_error(
                    diagnostics,
                    "KnownTypeNames",
                    format!("Unknown type \"{}\".", v.ty.named()),
                    file,
                    type_span,
                    Vec::new(),
                ),
            }
        }

        self.selection_set(file, root, &op.selection_set, diagnostics);

        let mut used_vars: BTreeSet<String> = BTreeSet::new();
        let mut visited_frags: BTreeSet<&'a str> = BTreeSet::new();
        for d in &op.directives {
            for a in &d.arguments {
                collect_variables(&a.value, &mut used_vars);
            }
        }
        self.used_variables_and_fragments(&op.selection_set, &mut used_vars, &mut visited_frags);
        used_fragments_globally.extend(visited_frags.iter().copied());

        for v in &used_vars {
            if !defined.contains_key(v.as_str()) {
                push_error(
                    diagnostics,
                    "NoUndefinedVariables",
                    format!("Variable \"${v}\" is not defined by operation \"{label}\"."),
                    file,
                    op.span,
                    Vec::new(),
                );
            }
        }

        if self.options.check_unused_variables {
            for v in &op.variable_definitions {
                if !used_vars.contains(&v.name) {
                    push_error(
                        diagnostics,
                        "NoUnusedVariables",
                        format!(
                            "Variable \"${}\" is never used in operation \"{label}\".",
                            v.name
                        ),
                        file,
                        v.span,
                        Vec::new(),
                    );
                }
            }
        }
    }

    fn types_overlap(&self, parent: &str, cond: &str) -> bool {
        if parent == cond {
            return true;
        }
        let parent_possible = self.schema.possible_types(parent);
        let cond_possible = self.schema.possible_types(cond);
        parent_possible.iter().any(|p| cond_possible.contains(p))
    }

    fn selection_set(
        &self,
        file: &str,
        parent: &str,
        set: &SelectionSet,
        diagnostics: &mut Vec<ValidationDiagnostic>,
    ) {
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => self.validate_field(file, parent, f, diagnostics),
                Selection::InlineFragment(i) => {
                    self.validate_inline_fragment(file, parent, i, diagnostics)
                }
                Selection::FragmentSpread(s) => {
                    self.validate_fragment_spread(file, parent, s, diagnostics)
                }
            }
        }
    }

    fn validate_field(
        &self,
        file: &str,
        parent: &str,
        f: &Field,
        diagnostics: &mut Vec<ValidationDiagnostic>,
    ) {
        if f.name == "__typename" {
            if f.selection_set.is_some() {
                push_error(
                    diagnostics,
                    "ScalarLeafs",
                    "Field \"__typename\" must not have a selection since type \"String!\" has no subfields.".to_string(),
                    file,
                    f.span,
                    Vec::new(),
                );
            }
            return;
        }
        let Some(fd) = self.schema.field(parent, &f.name) else {
            push_error(
                diagnostics,
                "FieldsOnCorrectType",
                format!("Cannot query field \"{}\" on type \"{parent}\".", f.name),
                file,
                f.span,
                Vec::new(),
            );
            return;
        };

        if self.options.check_arguments {
            let mut provided = BTreeSet::new();
            for arg in &f.arguments {
                provided.insert(arg.name.as_str());
                if !fd.args.iter().any(|def| def.name == arg.name) {
                    let arg_span = if arg.span.is_known() {
                        arg.span
                    } else {
                        f.span
                    };
                    push_error(
                        diagnostics,
                        "KnownArgumentNames",
                        format!(
                            "Unknown argument \"{}\" on field \"{parent}.{}\".",
                            arg.name, f.name
                        ),
                        file,
                        arg_span,
                        Vec::new(),
                    );
                }
            }
            for def in &fd.args {
                if matches!(def.ty, Type::NonNull(_))
                    && def.default_value.is_none()
                    && !provided.contains(def.name.as_str())
                {
                    push_error(
                        diagnostics,
                        "ProvidedRequiredArguments",
                        format!(
                            "Field \"{parent}.{}\" argument \"{}\" of type \"{}\" is required, but it was not provided.",
                            f.name, def.name, def.ty
                        ),
                        file,
                        f.span,
                        Vec::new(),
                    );
                }
            }
        }

        let named = fd.ty.named();
        let composite = self.schema.is_composite(named);
        match (&f.selection_set, composite) {
            (Some(sub), true) => self.selection_set(file, named, sub, diagnostics),
            (None, false) => {}
            (Some(_), false) => push_error(
                diagnostics,
                "ScalarLeafs",
                format!(
                    "Field \"{}\" must not have a selection since type \"{}\" has no subfields.",
                    f.name, fd.ty
                ),
                file,
                f.span,
                Vec::new(),
            ),
            (None, true) => push_error(
                diagnostics,
                "ScalarLeafs",
                format!(
                    "Field \"{}\" of type \"{}\" must have a selection of subfields.",
                    f.name, fd.ty
                ),
                file,
                f.span,
                Vec::new(),
            ),
        }
    }

    fn validate_inline_fragment(
        &self,
        file: &str,
        parent: &str,
        i: &InlineFragment,
        diagnostics: &mut Vec<ValidationDiagnostic>,
    ) {
        let tc = match &i.type_condition {
            Some(tc) => {
                if !self.schema.is_composite(tc) {
                    let (rule, msg) = match self.schema.get(tc) {
                        None => ("KnownTypeNames", format!("Unknown type \"{tc}\".")),
                        Some(_) => (
                            "FragmentsOnCompositeTypes",
                            format!("Fragment cannot condition on non composite type \"{tc}\"."),
                        ),
                    };
                    let span = if i.type_condition_span.is_known() {
                        i.type_condition_span
                    } else {
                        i.span
                    };
                    push_error(diagnostics, rule, msg, file, span, Vec::new());
                    return;
                }
                if self.options.check_possible_fragment_spreads && !self.types_overlap(parent, tc) {
                    push_error(
                        diagnostics,
                        "PossibleFragmentSpreads",
                        format!(
                            "Fragment cannot be spread here as objects of type \"{parent}\" can never be of type \"{tc}\"."
                        ),
                        file,
                        i.span,
                        Vec::new(),
                    );
                }
                tc.as_str()
            }
            None => parent,
        };
        self.selection_set(file, tc, &i.selection_set, diagnostics);
    }

    fn validate_fragment_spread(
        &self,
        file: &str,
        parent: &str,
        s: &FragmentSpread,
        diagnostics: &mut Vec<ValidationDiagnostic>,
    ) {
        let Some(entry) = self.fragments.get(s.name.as_str()) else {
            push_error(
                diagnostics,
                "KnownFragmentNames",
                format!("Unknown fragment \"{}\".", s.name),
                file,
                s.span,
                Vec::new(),
            );
            return;
        };
        if self.options.check_possible_fragment_spreads
            && self.schema.is_composite(&entry.def.type_condition)
            && !self.types_overlap(parent, &entry.def.type_condition)
        {
            push_error(
                diagnostics,
                "PossibleFragmentSpreads",
                format!(
                    "Fragment \"{}\" cannot be spread here as objects of type \"{parent}\" can never be of type \"{}\".",
                    s.name, entry.def.type_condition
                ),
                file,
                s.span,
                DiagnosticLocation::new(entry.file, entry.def.span)
                    .into_iter()
                    .collect(),
            );
        }
    }

    fn spreads<'s>(set: &'s SelectionSet, out: &mut Vec<(&'s str, Span)>) {
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    if let Some(sub) = &f.selection_set {
                        Self::spreads(sub, out);
                    }
                }
                Selection::InlineFragment(i) => Self::spreads(&i.selection_set, out),
                Selection::FragmentSpread(s) => out.push((&s.name, s.span)),
            }
        }
    }

    fn check_fragment_cycles(&self, diagnostics: &mut Vec<ValidationDiagnostic>) {
        // Iterative DFS matching graphql-js `NoFragmentCyclesRule`: reports exact cycle chain
        // (`via "B", "C"`) and spread locations without unbounded recursion.
        let mut visited: BTreeSet<&str> = BTreeSet::new();
        let mut reported_cycles: BTreeSet<String> = BTreeSet::new();

        for (start, start_entry) in self.fragments {
            if visited.contains(start) {
                continue;
            }
            let mut initial_spreads = Vec::new();
            Self::spreads(&start_entry.def.selection_set, &mut initial_spreads);

            let mut path_names: Vec<&str> = vec![start];
            let mut path_locs: Vec<(&str, Span)> = Vec::new();
            let mut path_index: BTreeMap<&str, usize> = BTreeMap::new();
            path_index.insert(start, 0);

            type CycleFrame<'f> = (&'f str, &'f str, Vec<(&'f str, Span)>, usize);
            let mut stack: Vec<CycleFrame<'_>> =
                vec![(start, start_entry.file, initial_spreads, 0)];

            while let Some((cur_name, cur_file, children, idx)) = stack.last_mut() {
                let Some((child, spread_span)) = children.get(*idx).copied() else {
                    visited.insert(cur_name);
                    path_index.remove(cur_name);
                    path_names.pop();
                    path_locs.pop();
                    stack.pop();
                    continue;
                };
                *idx += 1;

                if let Some(&cycle_start) = path_index.get(child) {
                    let via: Vec<String> = path_names
                        .get(cycle_start + 1..)
                        .unwrap_or(&[])
                        .iter()
                        .map(|n| format!("\"{n}\""))
                        .collect();
                    let msg = if via.is_empty() {
                        format!("Cannot spread fragment \"{child}\" within itself.")
                    } else {
                        format!(
                            "Cannot spread fragment \"{child}\" within itself via {}.",
                            via.join(", ")
                        )
                    };
                    if reported_cycles.insert(msg.clone()) {
                        let mut related = Vec::new();
                        for (rf, rs) in path_locs.get(cycle_start..).unwrap_or(&[]) {
                            if let Some(loc) = DiagnosticLocation::new(*rf, *rs) {
                                related.push(loc);
                            }
                        }
                        push_error(
                            diagnostics,
                            "NoFragmentCycles",
                            msg,
                            cur_file,
                            spread_span,
                            related,
                        );
                    }
                    continue;
                }

                if visited.contains(child) {
                    continue;
                }

                if let Some(child_entry) = self.fragments.get(child) {
                    let mut grand = Vec::new();
                    Self::spreads(&child_entry.def.selection_set, &mut grand);
                    let next_idx = path_names.len();
                    path_names.push(child);
                    path_locs.push((cur_file, spread_span));
                    path_index.insert(child, next_idx);
                    stack.push((child, child_entry.file, grand, 0));
                }
            }
        }
    }

    fn used_variables_and_fragments(
        &self,
        root: &'a SelectionSet,
        out: &mut BTreeSet<String>,
        visited: &mut BTreeSet<&'a str>,
    ) {
        let mut stack: Vec<&'a SelectionSet> = vec![root];
        while let Some(set) = stack.pop() {
            for sel in &set.selections {
                match sel {
                    Selection::Field(f) => {
                        for a in &f.arguments {
                            collect_variables(&a.value, out);
                        }
                        for d in &f.directives {
                            for a in &d.arguments {
                                collect_variables(&a.value, out);
                            }
                        }
                        if let Some(sub) = &f.selection_set {
                            stack.push(sub);
                        }
                    }
                    Selection::InlineFragment(i) => {
                        for d in &i.directives {
                            for a in &d.arguments {
                                collect_variables(&a.value, out);
                            }
                        }
                        stack.push(&i.selection_set);
                    }
                    Selection::FragmentSpread(s) => {
                        for d in &s.directives {
                            for a in &d.arguments {
                                collect_variables(&a.value, out);
                            }
                        }
                        if let Some(entry) = self.fragments.get(s.name.as_str()) {
                            let f = entry.def;
                            if visited.insert(f.name.as_str()) {
                                for d in &f.directives {
                                    for a in &d.arguments {
                                        collect_variables(&a.value, out);
                                    }
                                }
                                stack.push(&f.selection_set);
                            }
                        }
                    }
                }
            }
        }
    }
}
