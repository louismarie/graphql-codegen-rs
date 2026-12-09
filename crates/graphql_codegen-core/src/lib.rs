#![forbid(unsafe_code)]
//! `graphql_codegen-core`: a clean-room Rust implementation of GraphQL Code Generator's
//! `typescript` and `typescript-operations` plugins.
//!
//! Pipeline: [`parser`] (spec-compliant lexer + recursive-descent parser) -> [`schema`]
//! (merged + `lexicographicSortSchema`-sorted semantic schema) -> [`validate`] (document
//! validation) -> [`typescript`] / [`operations`] emitters -> [`assemble`] (the
//! `@graphql-codegen/core` output assembly: sorted `prepend` values, then plugin contents).
//!
//! The library never panics on any input: every failure is a typed [`CodegenError`], all
//! recursion is depth-bounded and selection-set resolution is work-bounded.

pub mod ast;
pub mod client_preset;
pub mod config;
pub mod emit;
pub mod extract;
pub mod lexer;
pub mod naming;
pub mod near_operation_file;
pub mod operations;
pub mod parser;
pub mod schema;
pub mod typescript;
pub mod validate;

pub use client_preset::{generate_client_preset, ClientPresetConfig, ClientPresetOutput};
pub use config::{
    AvoidOptionals, AvoidOptionalsObject, CodegenConfig, DocumentMode, InlineFragmentTypes,
    ScalarMapping,
};
pub use extract::{
    extract_documents, extract_from_js_ts, extract_from_vue, is_extractable_code_file, is_vue_file,
    ExtractedDocument, ExtractionResult, ExtractionWarning,
};
pub use near_operation_file::{
    generate_near_operation_files, NearOperationFileConfig, NearOperationFileOutput,
};
pub use schema::Schema;

use serde::{Deserialize, Serialize};
use std::collections::BTreeSet;
use thiserror::Error;

#[derive(Debug, Error, Clone, PartialEq, Eq)]
pub enum CodegenError {
    #[error("Syntax Error ({line}:{column}): {message}")]
    Syntax {
        line: usize,
        column: usize,
        message: String,
    },
    #[error("schema error: {0}")]
    Schema(String),
    #[error("GraphQL document validation failed: {0}")]
    Validation(String),
    #[error("invalid configuration: {0}")]
    Config(String),
    #[error("unsupported: {0}")]
    Unsupported(String),
    #[error("limit exceeded: {0}")]
    Limit(String),
    #[error("{source_name}: {error}")]
    InSource {
        source_name: String,
        error: Box<CodegenError>,
    },
}

/// A named GraphQL source (file path or virtual name) and its text.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Source {
    pub name: String,
    pub body: String,
}

impl Source {
    pub fn new(name: impl Into<String>, body: impl Into<String>) -> Self {
        Source {
            name: name.into(),
            body: body.into(),
        }
    }
}

/// Supported upstream plugins.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
pub enum Plugin {
    /// `@graphql-codegen/typescript`
    #[serde(rename = "typescript")]
    Typescript,
    /// `@graphql-codegen/typescript-operations`
    #[serde(rename = "typescript-operations")]
    TypescriptOperations,
}

impl Plugin {
    pub fn from_name(name: &str) -> Result<Plugin, CodegenError> {
        match name {
            "typescript" | "@graphql-codegen/typescript" => Ok(Plugin::Typescript),
            "typescript-operations" | "@graphql-codegen/typescript-operations" => {
                Ok(Plugin::TypescriptOperations)
            }
            other => Err(CodegenError::Unsupported(format!(
                "plugin \"{other}\" (supported: typescript, typescript-operations)"
            ))),
        }
    }

    pub fn name(self) -> &'static str {
        match self {
            Plugin::Typescript => "typescript",
            Plugin::TypescriptOperations => "typescript-operations",
        }
    }
}

/// Output of a single plugin (`prepend` lines are hoisted and sorted by [`assemble`]).
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct PluginOutput {
    pub prepend: Vec<String>,
    pub content: String,
}

/// Everything needed to produce one generated file.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct CodegenRequest {
    pub schema: Vec<Source>,
    pub documents: Vec<Source>,
    pub plugins: Vec<Plugin>,
    pub config: CodegenConfig,
}

fn in_source(name: &str, error: CodegenError) -> CodegenError {
    CodegenError::InSource {
        source_name: name.to_string(),
        error: Box::new(error),
    }
}

fn is_blank(body: &str) -> bool {
    let mut lexer = lexer::Lexer::new(body);
    matches!(
        lexer.next_token(),
        Ok(lexer::Token {
            kind: lexer::TokenKind::Eof,
            ..
        })
    )
}

/// Parses and builds the schema from SDL sources.
pub fn build_schema(sources: &[Source]) -> Result<Schema, CodegenError> {
    let mut docs = Vec::with_capacity(sources.len());
    for s in sources {
        if is_blank(&s.body) {
            continue;
        }
        docs.push(parser::parse_document(&s.body).map_err(|e| in_source(&s.name, e))?);
    }
    if docs.is_empty() {
        return Err(CodegenError::Schema(
            "no type definitions found in schema sources".into(),
        ));
    }
    Schema::build(&docs)
}

/// Parses executable documents. Sources are processed sorted by name (upstream sorts loaded
/// document files by location); blank files are ignored. Code files (`.ts`, `.tsx`, `.js`,
/// `.jsx`, `.vue`) are automatically scanned for embedded GraphQL template literals.
pub fn parse_documents(sources: &[Source]) -> Result<Vec<ast::Document>, CodegenError> {
    let (docs, _warnings) = parse_documents_with_warnings(sources)?;
    Ok(docs)
}

/// Same as [`parse_documents`], also returning any non-fatal extraction warnings (such as
/// skipped dynamic `${...}` template interpolations in `.ts`/`.tsx`/`.vue` files).
pub fn parse_documents_with_warnings(
    sources: &[Source],
) -> Result<(Vec<ast::Document>, Vec<ExtractionWarning>), CodegenError> {
    let mut sorted: Vec<&Source> = sources.iter().collect();
    sorted.sort_by(|a, b| a.name.cmp(&b.name));
    let mut docs = Vec::with_capacity(sorted.len());
    let mut warnings = Vec::new();
    for s in sorted {
        if extract::is_extractable_code_file(&s.name) {
            let mut extracted = extract::extract_documents(&s.name, &s.body);
            warnings.append(&mut extracted.warnings);
            for item in extracted.documents {
                if is_blank(&item.body) {
                    continue;
                }
                let loc = format!("{}:{}", item.source_name, item.line);
                docs.push(parser::parse_document(&item.body).map_err(|e| in_source(&loc, e))?);
            }
            continue;
        }
        if is_blank(&s.body) {
            continue;
        }
        docs.push(parser::parse_document(&s.body).map_err(|e| in_source(&s.name, e))?);
    }
    Ok((docs, warnings))
}

/// `@graphql-codegen/core` output assembly: unique `prepend` values (comments first, then
/// `package`, then `import`, then everything else; stable), followed by plugin contents.
pub fn assemble(outputs: &[PluginOutput]) -> String {
    fn rank(value: &str) -> u8 {
        if value.starts_with("/*")
            || value.starts_with("//")
            || value.starts_with(" *")
            || value.starts_with("*/")
        {
            0
        } else if value.starts_with("package") {
            1
        } else if value.starts_with("import") {
            2
        } else {
            3
        }
    }
    let mut prepend: Vec<&str> = Vec::new();
    for o in outputs {
        for p in &o.prepend {
            if !p.is_empty() && !prepend.contains(&p.as_str()) {
                prepend.push(p);
            }
        }
    }
    prepend.sort_by_key(|p| rank(p));
    let mut parts: Vec<&str> = prepend;
    for o in outputs {
        if !o.content.is_empty() {
            parts.push(&o.content);
        }
    }
    parts.join("\n")
}

/// Runs the given plugins against an already-built schema and parsed documents.
pub fn generate_with(
    schema: &Schema,
    documents: &[ast::Document],
    plugins: &[Plugin],
    config: &CodegenConfig,
) -> Result<String, CodegenError> {
    config.validate()?;
    if !documents.is_empty() {
        validate::validate_documents(schema, documents)?;
    }
    let mut outputs = Vec::with_capacity(plugins.len());
    for plugin in plugins {
        outputs.push(match plugin {
            Plugin::Typescript => typescript::typescript_plugin(schema, config)?,
            Plugin::TypescriptOperations => {
                operations::operations_plugin(schema, documents, config)?
            }
        });
    }
    Ok(assemble(&outputs))
}

/// One-shot generation: parse schema + documents and run the plugins.
pub fn generate(request: &CodegenRequest) -> Result<String, CodegenError> {
    let schema = build_schema(&request.schema)?;
    let documents = parse_documents(&request.documents)?;
    generate_with(&schema, &documents, &request.plugins, &request.config)
}

/// Top-level TypeScript declaration names (exported or local) found in generated code.
/// Used for structural symbol-set comparisons between implementations.
pub fn declared_symbols(ts: &str) -> BTreeSet<String> {
    let mut out = BTreeSet::new();
    for line in ts.lines() {
        let rest = line
            .strip_prefix("export ")
            .unwrap_or(line)
            .trim_start_matches("declare ");
        let rest = rest
            .strip_prefix("type ")
            .or_else(|| rest.strip_prefix("enum "))
            .or_else(|| rest.strip_prefix("const enum "))
            .or_else(|| rest.strip_prefix("const "))
            .or_else(|| rest.strip_prefix("interface "));
        if let Some(rest) = rest {
            let name: String = rest
                .chars()
                .take_while(|c| c.is_ascii_alphanumeric() || *c == '_' || *c == '$')
                .collect();
            if !name.is_empty() {
                out.insert(name);
            }
        }
    }
    out
}
