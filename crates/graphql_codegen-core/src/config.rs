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

/// Document representation emitted by `typed-document-node` and `client-preset`.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum DocumentMode {
    /// Emit JSON GraphQL `DocumentNode` ASTs with inlined fragment dependencies (default).
    #[default]
    DocumentNodeImportFragments,
    /// Emit JSON GraphQL `DocumentNode` ASTs (inlining fragments in definition order).
    DocumentNode,
    /// Emit `new TypedDocumentString(\`...\`)` wrappers.
    String,
}

/// Granular `namingConvention` object (`{ typeNames?, enumValues?, transformUnderscore? }`).
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct NamingConventionMap {
    #[serde(default)]
    pub type_names: Option<String>,
    #[serde(default)]
    pub enum_values: Option<String>,
    #[serde(default)]
    pub transform_underscore: Option<bool>,
}

/// `namingConvention`: either a single converter string (e.g. `"keep"`,
/// `"change-case-all#pascalCase"`) or a per-category object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum NamingConvention {
    Single(String),
    Map(NamingConventionMap),
}

/// Placement mode for `@graphql-codegen/add` plugin.
#[derive(
    Debug, Clone, Copy, Default, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize,
)]
#[serde(rename_all = "camelCase")]
pub enum AddPlacement {
    #[default]
    Prepend,
    Content,
    Append,
}

/// Configuration for `@graphql-codegen/add` plugin.
#[derive(Debug, Clone, Default, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AddPluginConfig {
    pub content: Vec<String>,
    #[serde(default)]
    pub placement: AddPlacement,
}

impl AddPluginConfig {
    pub fn prepend(content: impl Into<String>) -> Self {
        AddPluginConfig {
            content: vec![content.into()],
            placement: AddPlacement::Prepend,
        }
    }

    pub fn from_value(val: &serde_json::Value) -> Result<Self, CodegenError> {
        let obj = val.as_object().ok_or_else(|| {
            CodegenError::Config("`add` plugin configuration must be an object".into())
        })?;
        let placement = match obj.get("placement").and_then(|v| v.as_str()) {
            None | Some("prepend") => AddPlacement::Prepend,
            Some("content") => AddPlacement::Content,
            Some("append") => AddPlacement::Append,
            Some(other) => {
                return Err(CodegenError::Config(format!(
                    "Configuration provided for 'add' plugin is invalid: value of 'placement' field is not valid (got \"{other}\", valid values are: prepend, content, append)"
                )));
            }
        };
        let content = match obj.get("content") {
            Some(serde_json::Value::String(s)) if !s.is_empty() => vec![s.clone()],
            Some(serde_json::Value::Array(arr)) if !arr.is_empty() => {
                let mut items = Vec::with_capacity(arr.len());
                for item in arr {
                    let s = item.as_str().ok_or_else(|| {
                        CodegenError::Config(
                            "`add` plugin `content` array elements must be strings".into(),
                        )
                    })?;
                    items.push(s.to_string());
                }
                items
            }
            _ => {
                return Err(CodegenError::Config(
                    "Configuration provided for 'add' plugin is invalid: \"content\" is missing!"
                        .into(),
                ));
            }
        };
        Ok(AddPluginConfig { content, placement })
    }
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
    /// `typescript`: only emit Scalars, Enums, and InputObjects (omit Objects, Interfaces, Unions).
    #[serde(default)]
    pub only_operation_types: bool,
    /// `typescript-operations`: accepted for config compatibility with `@graphql-codegen/cli@8`
    /// (`typescript-operations@7` always emits pre-resolved operation types).
    #[serde(default)]
    pub pre_resolve_types: Option<bool>,
    /// Prefix prepended to generated type names.
    #[serde(default)]
    pub types_prefix: String,
    /// Suffix appended to generated type names.
    #[serde(default)]
    pub types_suffix: String,
    /// Whether `typesPrefix` applies to enum type names (default: `true`).
    #[serde(default)]
    pub enum_prefix: Option<bool>,
    /// Whether `typesSuffix` applies to enum type names (default: `true`).
    #[serde(default)]
    pub enum_suffix: Option<bool>,
    /// Naming convention for generated types and enum values (`"keep"`, `"change-case-all#pascalCase"`, etc.).
    #[serde(default)]
    pub naming_convention: Option<NamingConvention>,
    /// Fragment spread typing strategy (`inline`, `combine`, `mask`).
    #[serde(default)]
    pub inline_fragment_types: InlineFragmentTypes,
    /// Document node representation for `typed-document-node` and `client-preset` (`documentNodeImportFragments`, `documentNode`, or `string`).
    #[serde(default)]
    pub document_mode: DocumentMode,
    /// `typed-document-node`: automatically add `__typename` to nested selection sets in operations.
    #[serde(default)]
    pub add_typename_to_selection_sets: bool,
    /// `typed-document-node`: optimize emitted DocumentNode AST by stripping empty arrays/loc (default: `true`).
    #[serde(default)]
    pub optimize_document_node: Option<bool>,
    /// Prefix for generated document constant names (default: `""`).
    #[serde(default)]
    pub document_variable_prefix: String,
    /// Suffix for generated document constant names (default: `"Document"`).
    #[serde(default)]
    pub document_variable_suffix: Option<String>,
    /// Prefix for generated fragment document constant names (default: `""`).
    #[serde(default)]
    pub fragment_variable_prefix: String,
    /// Suffix for generated fragment document constant names (default: `"FragmentDoc"`).
    #[serde(default)]
    pub fragment_variable_suffix: Option<String>,
    /// Emit `/*#__PURE__*/` before generated document/hook expressions.
    #[serde(default)]
    pub pure_magic_comment: bool,
    /// Omit `export` keyword on generated operation documents.
    #[serde(default)]
    pub no_export: bool,
    /// Omit `Query`/`Mutation`/`Subscription`/`Fragment` suffixes from generated operation/fragment names.
    #[serde(default)]
    pub omit_operation_suffix: bool,
    /// Avoid duplicating operation suffixes when the operation name already ends with them.
    #[serde(default)]
    pub dedupe_operation_suffix: bool,
    /// Optional extra suffix appended to operation result type names.
    #[serde(default)]
    pub operation_result_suffix: String,
    /// Optional namespace from which operation types are imported (emits `Types.*` in `typed-document-node`).
    #[serde(default)]
    pub import_operation_types_from: Option<String>,
    /// Custom `module#ExportName` import specifier for `DocumentNode` (default: `@graphql-typed-document-node/core#TypedDocumentNode`).
    #[serde(default)]
    pub document_node_import: Option<String>,
    /// `typescript-react-apollo`: emit React Apollo hooks (`use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`, default: `true`).
    #[serde(default)]
    pub with_hooks: Option<bool>,
    /// `typescript-vue-apollo`: emit Vue 3 `@vue/apollo-composable` functions (default: `true`).
    #[serde(default)]
    pub with_composition_functions: Option<bool>,
    /// `typescript-vue-apollo`: module specifier for Vue Apollo composables (default: `"@vue/apollo-composable"`).
    #[serde(default)]
    pub vue_apollo_composable_import_from: Option<String>,
    /// `typescript-vue-apollo`: module specifier for Vue Composition API reactivity types (default: `"vue"`).
    #[serde(default)]
    pub vue_composition_api_import_from: Option<String>,
    /// `typescript-react-apollo`: module specifier for Apollo Client hooks/types (default: `"@apollo/client"`).
    #[serde(default)]
    pub apollo_react_common_import_from: Option<String>,
    /// `typescript-react-apollo`: module specifier for Apollo Client React hooks (default: `"@apollo/client"`).
    #[serde(default)]
    pub apollo_react_hooks_import_from: Option<String>,
    /// Optional namespace prefix (e.g. `Types`) for referenced schema types (`near-operation-file`).
    #[serde(default)]
    pub namespaced_import_name: Option<String>,
    /// Export sub-types generated for multi-type fragment spreads (`near-operation-file`).
    #[serde(default)]
    pub export_fragment_spread_sub_types: bool,
}

impl CodegenConfig {
    pub fn enum_prefix_enabled(&self) -> bool {
        self.enum_prefix.unwrap_or(true)
    }

    pub fn enum_suffix_enabled(&self) -> bool {
        self.enum_suffix.unwrap_or(true)
    }

    pub fn optimize_document_node_enabled(&self) -> bool {
        self.optimize_document_node.unwrap_or(true)
    }

    pub fn document_variable_suffix_str(&self) -> &str {
        self.document_variable_suffix
            .as_deref()
            .unwrap_or("Document")
    }

    pub fn fragment_variable_suffix_str(&self) -> &str {
        self.fragment_variable_suffix
            .as_deref()
            .unwrap_or("FragmentDoc")
    }

    pub fn with_hooks_enabled(&self) -> bool {
        self.with_hooks.unwrap_or(true)
    }

    pub fn with_composition_functions_enabled(&self) -> bool {
        self.with_composition_functions.unwrap_or(true)
    }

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
        if let Some(nc) = &self.naming_convention {
            crate::naming::validate_naming_convention(nc)?;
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
