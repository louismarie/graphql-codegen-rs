//! Codegen configuration (upstream plugin options supported by the Rust engine).

use crate::schema::{Schema, TypeDef, BUILT_IN_SCALARS};
use crate::CodegenError;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

/// Scalar mapping: a single TypeScript type, or distinct input/output types.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum ScalarMapping {
    Single(String),
    Split { input: String, output: String },
}

impl ScalarMapping {
    pub fn input(&self) -> &str {
        match self {
            ScalarMapping::Single(t) => t,
            ScalarMapping::Split { input, .. } => input,
        }
    }

    pub fn output(&self) -> &str {
        match self {
            ScalarMapping::Single(t) => t,
            ScalarMapping::Split { output, .. } => output,
        }
    }
}

/// Granular `avoidOptionals` object matching upstream `AvoidOptionalsConfig`.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct AvoidOptionalsObject {
    #[serde(default)]
    pub field: bool,
    #[serde(default)]
    pub input_value: bool,
    #[serde(default)]
    pub object: bool,
    #[serde(default)]
    pub default_value: bool,
    #[serde(default)]
    pub variable_value: bool,
    #[serde(default)]
    pub resolvers: bool,
    #[serde(default)]
    pub query: bool,
    #[serde(default)]
    pub mutation: bool,
    #[serde(default)]
    pub subscription: bool,
}

/// `avoidOptionals`: either a boolean applying to all categories or a granular object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum AvoidOptionals {
    Bool(bool),
    Object(AvoidOptionalsObject),
}

impl Default for AvoidOptionals {
    fn default() -> Self {
        AvoidOptionals::Bool(false)
    }
}

/// Normalized `avoidOptionals` for the `typescript` plugin (`normalizeAvoidOptionals`).
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct NormalizedAvoidOptionals {
    pub field: bool,
    pub input_value: bool,
    pub object: bool,
    pub default_value: bool,
}

/// Normalized `avoidOptionals` for `typescript-operations` (`normalizeOperationAvoidOptionals`).
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct NormalizedOperationAvoidOptionals {
    pub variable_value: bool,
    pub input_value: bool,
    pub default_value: bool,
}

impl AvoidOptionals {
    pub fn for_typescript(&self) -> NormalizedAvoidOptionals {
        match self {
            AvoidOptionals::Bool(b) => NormalizedAvoidOptionals {
                field: *b,
                input_value: *b,
                object: *b,
                default_value: *b,
            },
            AvoidOptionals::Object(o) => NormalizedAvoidOptionals {
                field: o.field,
                input_value: o.input_value,
                object: o.object,
                default_value: o.default_value,
            },
        }
    }

    pub fn for_operations(&self) -> NormalizedOperationAvoidOptionals {
        match self {
            AvoidOptionals::Bool(b) => NormalizedOperationAvoidOptionals {
                variable_value: *b,
                input_value: *b,
                default_value: *b,
            },
            AvoidOptionals::Object(o) => NormalizedOperationAvoidOptionals {
                variable_value: o.variable_value,
                input_value: o.input_value,
                default_value: o.default_value,
            },
        }
    }
}

/// How fragment spreads are represented in `typescript-operations` result types.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum InlineFragmentTypes {
    /// Inline all fragment fields directly into the selection set (default for standalone plugin).
    #[default]
    Inline,
    /// Intersect the selection set with the fragment's TypeScript type.
    Combine,
    /// Emit `{ ' $fragmentRefs'?: { ... } }` and `{ ' $fragmentName'?: '...' }` (used by `client-preset`).
    Mask,
}

/// Document representation emitted by `client-preset`.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum DocumentMode {
    /// Emit JSON GraphQL `DocumentNode` ASTs typed as `TypedDocumentNode<TResult, TVariables>`.
    #[default]
    DocumentNode,
    /// Emit `new TypedDocumentString(\`...\`)` wrappers.
    String,
}

/// Plugin options shared by the `typescript`, `typescript-operations`, and preset emitters.
///
/// Unknown options are rejected instead of silently ignored so that an unsupported upstream
/// option never produces divergent output without notice.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct CodegenConfig {
    /// `typescript`: emit enums as string-literal unions instead of TypeScript enums.
    #[serde(default)]
    pub enums_as_types: bool,
    /// `typescript`: emit enums as `export const enum Foo { ... };`.
    #[serde(default)]
    pub const_enums: bool,
    /// `typescript`: emit enums as `export const Foo = { ... } as const; export type Foo = ...`.
    #[serde(default)]
    pub enums_as_const: bool,
    /// Custom scalar -> TypeScript type mappings.
    #[serde(default)]
    pub scalars: BTreeMap<String, ScalarMapping>,
    /// Error if any custom scalar in the schema is not explicitly mapped in `scalars`.
    #[serde(default)]
    pub strict_scalars: bool,
    /// Fallback TypeScript type for unmapped custom scalars (default: `"unknown"`).
    #[serde(default)]
    pub default_scalar_type: Option<String>,
    /// `typescript`: omit `__typename` from object types.
    #[serde(default)]
    pub skip_typename: bool,
    /// Make `__typename` non-optional (object types and operation results).
    #[serde(default)]
    pub non_optional_typename: bool,
    /// Avoid `?` optional property modifiers (boolean or granular object).
    #[serde(default)]
    pub avoid_optionals: AvoidOptionals,
    /// Emit `readonly` properties and `ReadonlyArray<T>` lists.
    #[serde(default)]
    pub immutable_types: bool,
    /// Use `import type` syntax for generated type-only imports (presets).
    #[serde(default)]
    pub use_type_imports: bool,
    /// Deduplicate identical fragment definitions across documents and generated document nodes.
    #[serde(default)]
    pub dedupe_fragments: bool,
    /// Fragment spread typing strategy (`inline`, `combine`, `mask`).
    #[serde(default)]
    pub inline_fragment_types: InlineFragmentTypes,
    /// Document node representation for `client-preset` (`documentNode` or `string`).
    #[serde(default)]
    pub document_mode: DocumentMode,
    /// Optional namespace prefix (e.g. `Types`) for referenced schema types (`near-operation-file`).
    #[serde(default)]
    pub namespaced_import_name: Option<String>,
    /// Export sub-types generated for multi-type fragment spreads (`near-operation-file`).
    #[serde(default)]
    pub export_fragment_spread_sub_types: bool,
}

impl CodegenConfig {
    pub fn validate(&self) -> Result<(), CodegenError> {
        for (name, mapping) in &self.scalars {
            for t in [mapping.input(), mapping.output()] {
                if t.contains('#') {
                    return Err(CodegenError::Config(format!(
                        "scalar \"{name}\": external module mappers (\"{t}\") are not supported"
                    )));
                }
                if t.trim().is_empty() {
                    return Err(CodegenError::Config(format!(
                        "scalar \"{name}\": mapping must not be empty"
                    )));
                }
            }
        }
        if let Some(default_scalar) = &self.default_scalar_type {
            if default_scalar.trim().is_empty() {
                return Err(CodegenError::Config(
                    "defaultScalarType must not be empty".into(),
                ));
            }
        }
        Ok(())
    }

    /// Parses a JSON plugin `config` object.
    pub fn from_json(text: &str) -> Result<Self, CodegenError> {
        let cfg: CodegenConfig =
            serde_json::from_str(text).map_err(|e| CodegenError::Config(e.to_string()))?;
        cfg.validate()?;
        Ok(cfg)
    }
}

/// One row of the resolved scalar table: (name, input TS type, output TS type).
pub type ScalarRow = (String, String, String);

/// `buildScalarsFromConfig`: built-in scalars first (in upstream default order), then the
/// custom scalars of the schema in sorted order; unmapped custom scalars become
/// `defaultScalarType` (default `"unknown"`), or fail when `strictScalars: true`.
pub fn scalar_table(
    schema: &Schema,
    cfg: &CodegenConfig,
    operations: bool,
) -> Result<Vec<ScalarRow>, CodegenError> {
    let default_for = |name: &str| -> Option<(&'static str, &'static str)> {
        match name {
            "ID" => Some((
                if operations {
                    "string | number"
                } else {
                    "string"
                },
                "string",
            )),
            "String" => Some(("string", "string")),
            "Boolean" => Some(("boolean", "boolean")),
            "Int" | "Float" => Some(("number", "number")),
            _ => None,
        }
    };
    let fallback_scalar = cfg.default_scalar_type.as_deref().unwrap_or("unknown");
    let mut rows: Vec<ScalarRow> = Vec::new();
    let resolve = |name: &str| -> Result<(String, String), CodegenError> {
        if let Some(m) = cfg.scalars.get(name) {
            if schema.is_scalar(name) {
                return Ok((m.input().to_string(), m.output().to_string()));
            }
        }
        match default_for(name) {
            Some((i, o)) => Ok((i.to_string(), o.to_string())),
            None => {
                if cfg.strict_scalars {
                    Err(CodegenError::Config(format!(
                        "Unknown scalar type {name}. Please override it using the \"scalars\" configuration field!"
                    )))
                } else {
                    Ok((fallback_scalar.to_string(), fallback_scalar.to_string()))
                }
            }
        }
    };
    for name in BUILT_IN_SCALARS {
        let (i, o) = resolve(name)?;
        rows.push((name.to_string(), i, o));
    }
    for t in &schema.types {
        if matches!(t.def, TypeDef::Scalar) && !BUILT_IN_SCALARS.contains(&t.name.as_str()) {
            let (i, o) = resolve(&t.name)?;
            rows.push((t.name.clone(), i, o));
        }
    }
    Ok(rows)
}
