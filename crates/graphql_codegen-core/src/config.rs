//! Codegen configuration (upstream plugin options supported by the Rust engine).

use crate::mappers::{parse_mapper, ParsedMapper};
use crate::schema::{Schema, TypeDef, BUILT_IN_SCALARS};
use crate::CodegenError;
use serde::de::{MapAccess, Visitor};
use serde::ser::SerializeMap;
use serde::{Deserialize, Deserializer, Serialize, Serializer};
use std::collections::BTreeMap;
use std::fmt;

/// Deterministic insertion-order string map (mirrors JS `Object.entries` key order).
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct OrderedStringMap {
    entries: Vec<(String, String)>,
}

impl OrderedStringMap {
    pub fn new() -> Self {
        Self {
            entries: Vec::new(),
        }
    }

    pub fn insert(&mut self, key: String, value: String) -> Option<String> {
        if let Some((_, existing)) = self.entries.iter_mut().find(|(k, _)| k == &key) {
            return Some(std::mem::replace(existing, value));
        }
        self.entries.push((key, value));
        None
    }

    pub fn get(&self, key: &str) -> Option<&str> {
        self.entries
            .iter()
            .find(|(k, _)| k == key)
            .map(|(_, v)| v.as_str())
    }

    pub fn contains_key(&self, key: &str) -> bool {
        self.entries.iter().any(|(k, _)| k == key)
    }

    pub fn is_empty(&self) -> bool {
        self.entries.is_empty()
    }

    pub fn len(&self) -> usize {
        self.entries.len()
    }

    pub fn iter(&self) -> impl Iterator<Item = (&String, &String)> {
        self.entries.iter().map(|(k, v)| (k, v))
    }

    pub fn keys(&self) -> impl Iterator<Item = &String> {
        self.entries.iter().map(|(k, _)| k)
    }

    pub fn values(&self) -> impl Iterator<Item = &String> {
        self.entries.iter().map(|(_, v)| v)
    }
}

impl FromIterator<(String, String)> for OrderedStringMap {
    fn from_iter<T: IntoIterator<Item = (String, String)>>(iter: T) -> Self {
        let mut map = Self::new();
        for (k, v) in iter {
            map.insert(k, v);
        }
        map
    }
}

impl<'a> IntoIterator for &'a OrderedStringMap {
    type Item = (&'a String, &'a String);
    type IntoIter = std::iter::Map<
        std::slice::Iter<'a, (String, String)>,
        fn(&'a (String, String)) -> (&'a String, &'a String),
    >;

    fn into_iter(self) -> Self::IntoIter {
        self.entries.iter().map(|(k, v)| (k, v))
    }
}

impl Serialize for OrderedStringMap {
    fn serialize<S: Serializer>(&self, serializer: S) -> Result<S::Ok, S::Error> {
        let mut map = serializer.serialize_map(Some(self.entries.len()))?;
        for (k, v) in &self.entries {
            map.serialize_entry(k, v)?;
        }
        map.end()
    }
}

impl<'de> Deserialize<'de> for OrderedStringMap {
    fn deserialize<D: Deserializer<'de>>(deserializer: D) -> Result<Self, D::Error> {
        struct MapVisitor;
        impl<'de> Visitor<'de> for MapVisitor {
            type Value = OrderedStringMap;

            fn expecting(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
                f.write_str("a string-to-string map")
            }

            fn visit_map<M: MapAccess<'de>>(self, mut access: M) -> Result<Self::Value, M::Error> {
                let mut map = OrderedStringMap::new();
                while let Some((k, v)) = access.next_entry::<String, String>()? {
                    map.insert(k, v);
                }
                Ok(map)
            }
        }
        deserializer.deserialize_map(MapVisitor)
    }
}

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

/// Normalized `avoidOptionals` for `typescript-resolvers`.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct NormalizedResolversAvoidOptionals {
    pub field: bool,
    pub input_value: bool,
    pub object: bool,
    pub default_value: bool,
    pub resolvers: bool,
    pub query: bool,
    pub mutation: bool,
    pub subscription: bool,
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

    pub fn for_resolvers(&self) -> NormalizedResolversAvoidOptionals {
        match self {
            AvoidOptionals::Bool(b) => NormalizedResolversAvoidOptionals {
                field: *b,
                input_value: *b,
                object: *b,
                default_value: *b,
                resolvers: *b,
                query: *b,
                mutation: *b,
                subscription: *b,
            },
            AvoidOptionals::Object(o) => NormalizedResolversAvoidOptionals {
                field: o.field,
                input_value: o.input_value,
                object: o.object,
                default_value: o.default_value,
                resolvers: o.resolvers,
                query: o.query,
                mutation: o.mutation,
                subscription: o.subscription,
            },
        }
    }
}

/// Scalar value in an `enumValues` member map (custom TS string or integer value).
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum EnumValueScalar {
    Int(i64),
    String(String),
}

impl EnumValueScalar {
    pub fn as_str_and_is_number(&self) -> (String, bool) {
        match self {
            EnumValueScalar::Int(n) => (n.to_string(), true),
            EnumValueScalar::String(s) => (s.clone(), false),
        }
    }
}

/// Entry for a single enum in `enumValues`: either an external module pointer (`"./enums#Status"`)
/// or a map of GraphQL enum member names to custom TypeScript values.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum EnumValuesEntry {
    External(String),
    Map(BTreeMap<String, EnumValueScalar>),
}

/// `enumValues` configuration: either a single file path string or a per-enum mapping object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum EnumValuesConfig {
    File(String),
    Map(BTreeMap<String, EnumValuesEntry>),
}

/// Granular `declarationKind` object (`{ type?, interface?, input?, arguments?, scalar?, directive?, result? }`).
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct DeclarationKindObject {
    #[serde(default, rename = "type")]
    pub ty: Option<String>,
    #[serde(default)]
    pub interface: Option<String>,
    #[serde(default)]
    pub input: Option<String>,
    #[serde(default)]
    pub arguments: Option<String>,
    #[serde(default)]
    pub scalar: Option<String>,
    #[serde(default)]
    pub directive: Option<String>,
    #[serde(default)]
    pub result: Option<String>,
}

/// `declarationKind`: either a string (`"type"` / `"interface"`) or a per-category object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum DeclarationKind {
    Single(String),
    Object(DeclarationKindObject),
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct NormalizedDeclarationKind {
    pub ty: &'static str,
    pub interface: &'static str,
    pub input: &'static str,
    pub arguments: &'static str,
    pub scalar: &'static str,
    pub directive: &'static str,
    pub result: &'static str,
}

fn parse_decl_kind_str(s: &str) -> Result<&'static str, CodegenError> {
    match s {
        "type" => Ok("type"),
        "interface" => Ok("interface"),
        "class" => Ok("class"),
        "abstract class" => Ok("abstract class"),
        other => Err(CodegenError::Config(format!(
            "unsupported declarationKind \"{other}\" (supported: type, interface, class, abstract class)"
        ))),
    }
}

impl DeclarationKind {
    pub fn validate(&self) -> Result<(), CodegenError> {
        match self {
            DeclarationKind::Single(s) => {
                let _ = parse_decl_kind_str(s)?;
                Ok(())
            }
            DeclarationKind::Object(o) => {
                for opt in [
                    &o.ty,
                    &o.interface,
                    &o.input,
                    &o.arguments,
                    &o.scalar,
                    &o.directive,
                    &o.result,
                ]
                .into_iter()
                .flatten()
                {
                    let _ = parse_decl_kind_str(opt)?;
                }
                Ok(())
            }
        }
    }

    pub fn normalized(&self) -> NormalizedDeclarationKind {
        match self {
            DeclarationKind::Single(s) => {
                let k = parse_decl_kind_str(s).unwrap_or("type");
                NormalizedDeclarationKind {
                    ty: k,
                    interface: k,
                    input: k,
                    arguments: k,
                    scalar: k,
                    directive: k,
                    result: k,
                }
            }
            DeclarationKind::Object(o) => NormalizedDeclarationKind {
                ty: o
                    .ty
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
                interface: o
                    .interface
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
                input: o
                    .input
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
                arguments: o
                    .arguments
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
                scalar: o
                    .scalar
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
                directive: o
                    .directive
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
                result: o
                    .result
                    .as_deref()
                    .and_then(|s| parse_decl_kind_str(s).ok())
                    .unwrap_or("type"),
            },
        }
    }
}

/// Granular `resolversNonOptionalTypename` object.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct ResolversNonOptionalTypenameObject {
    #[serde(default)]
    pub union_member: bool,
    #[serde(default)]
    pub interface_implementing_type: bool,
    #[serde(default)]
    pub exclude_types: Vec<String>,
}

/// `resolversNonOptionalTypename`: boolean or granular object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum ResolversNonOptionalTypename {
    Bool(bool),
    Object(ResolversNonOptionalTypenameObject),
}

impl Default for ResolversNonOptionalTypename {
    fn default() -> Self {
        ResolversNonOptionalTypename::Bool(false)
    }
}

impl ResolversNonOptionalTypename {
    pub fn union_member(&self, type_name: &str) -> bool {
        match self {
            ResolversNonOptionalTypename::Bool(b) => *b,
            ResolversNonOptionalTypename::Object(o) => {
                o.union_member && !o.exclude_types.iter().any(|t| t == type_name)
            }
        }
    }

    pub fn interface_implementing_type(&self, type_name: &str) -> bool {
        match self {
            ResolversNonOptionalTypename::Bool(b) => *b,
            ResolversNonOptionalTypename::Object(o) => {
                o.interface_implementing_type && !o.exclude_types.iter().any(|t| t == type_name)
            }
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

/// Document representation emitted by `typed-document-node`, `client-preset`, and `typescript-generic-sdk`.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum DocumentMode {
    /// Emit `gql\`...\`` template literals (default for `typescript-generic-sdk`).
    #[serde(rename = "graphQLTag")]
    GraphQLTag,
    /// Emit JSON GraphQL `DocumentNode` ASTs with inlined fragment dependencies (default for `typed-document-node`).
    #[default]
    DocumentNodeImportFragments,
    /// Emit JSON GraphQL `DocumentNode` ASTs (inlining fragments in definition order).
    DocumentNode,
    /// Emit `new TypedDocumentString(\`...\`)` wrappers.
    String,
    /// Emit raw GraphQL template literal strings without `gql` tag (used by `typescript-generic-sdk`).
    PlainString,
    /// Import pre-compiled document nodes from an external module (`importDocumentNodeExternallyFrom`).
    External,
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

/// Granular `skipDocumentsValidation` object matching upstream `SkipDocumentsValidationOptions`.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct SkipDocumentsValidationObject {
    #[serde(default, deserialize_with = "deserialize_string_or_vec")]
    pub ignore_rules: Vec<String>,
    #[serde(default)]
    pub skip_duplicate_validation: bool,
    #[serde(default)]
    pub skip_validation_against_schema: bool,
}

fn deserialize_string_or_vec<'de, D>(deserializer: D) -> Result<Vec<String>, D::Error>
where
    D: Deserializer<'de>,
{
    #[derive(Deserialize)]
    #[serde(untagged)]
    enum OneOrMany {
        One(String),
        Many(Vec<String>),
    }
    match Option::<OneOrMany>::deserialize(deserializer)? {
        None => Ok(Vec::new()),
        Some(OneOrMany::One(s)) => Ok(vec![s]),
        Some(OneOrMany::Many(v)) => Ok(v),
    }
}

/// `skipDocumentsValidation`: boolean or granular validation control object.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum SkipDocumentsValidation {
    Bool(bool),
    Object(SkipDocumentsValidationObject),
}

impl Default for SkipDocumentsValidation {
    fn default() -> Self {
        SkipDocumentsValidation::Bool(false)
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
    /// `typescript`: emit enums as numeric TypeScript enums (`A = 0, B = 1`).
    #[serde(default)]
    pub numeric_enums: bool,
    /// `typescript`: emit enums as `export const Foo = { ... } as const; export type Foo = ...`.
    #[serde(default)]
    pub enums_as_const: bool,
    /// `typescript`: allow string template literal types alongside enum types (`Enum | `${Enum}``).
    #[serde(default)]
    pub allow_enum_string_types: bool,
    /// `typescript`: only emit GraphQL enums (omit scalars, wrappers, objects, interfaces, unions, inputs).
    #[serde(default)]
    pub only_enums: bool,
    /// `typescript`: wrap output field named types with `FieldWrapper<T>`.
    #[serde(default)]
    pub wrap_field_definitions: bool,
    /// `typescript`: custom TypeScript definition for `FieldWrapper<T>` (default: `"T"`).
    #[serde(default)]
    pub field_wrapper_value: Option<String>,
    /// `typescript`: wrap entire output field types (including `Maybe<...>` / `Array<...>`) with `EntireFieldWrapper<T>`.
    #[serde(default)]
    pub wrap_entire_field_definitions: bool,
    /// `typescript`: custom TypeScript definition for `EntireFieldWrapper<T>` (default: `"T"`).
    #[serde(default)]
    pub entire_field_wrapper_value: Option<String>,
    /// `typescript-operations`: enum output style (`string-literal`, `const`, `native`, `native-const`, `native-numeric`, `native-with-string-values`).
    #[serde(default)]
    pub enum_type: Option<String>,
    /// Skip document validation (`true`, `false`, or `{ ignoreRules, skipDuplicateValidation, skipValidationAgainstSchema }`).
    #[serde(default)]
    pub skip_documents_validation: Option<SkipDocumentsValidation>,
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
    /// `typescript-operations`: omit `__typename` from root types (Query, Mutation, Subscription)
    /// unless explicitly queried.
    #[serde(default)]
    pub skip_type_name_for_root: bool,
    /// Make `__typename` non-optional (object types and operation results).
    #[serde(default)]
    pub non_optional_typename: bool,
    /// `typescript-operations`: coerce single-item input variables into arrays (`Array<T> | T`, default: `true`).
    #[serde(default)]
    pub array_input_coercion: Option<bool>,
    /// Append `'%future added value'` to enums for forward compatibility with new server enum values.
    #[serde(default)]
    pub future_proof_enums: bool,
    /// Append `{ __typename?: "%other" }` to union types for forward compatibility with new union members.
    #[serde(default)]
    pub future_proof_unions: bool,
    /// `typescript-operations`: collapse fragment/inline-fragment union branches with identical field sets.
    #[serde(default)]
    pub merge_fragment_types: bool,
    /// `typescript`: replace interface references with a union of implementing concrete object types.
    #[serde(default)]
    pub use_implementing_types: bool,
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
    /// Document node representation for `typed-document-node`, `client-preset`, and `typescript-generic-sdk`.
    #[serde(default)]
    pub document_mode: Option<DocumentMode>,
    /// `typescript-generic-sdk` / `typescript-graphql-request`: return raw response (`ExecutionResult<T, E>` or `{ data, errors?, extensions?, headers, status }`) instead of unwrapped `T` (default: `false`).
    #[serde(default)]
    pub raw_request: bool,
    /// `typescript-graphql-request`: TypeScript type for `extensions` when `rawRequest: true` (default: `"any"`).
    #[serde(default)]
    pub extensions_type: Option<String>,
    /// `typescript-generic-sdk`: custom `Observable` import line (e.g. `"import { Observable } from 'rxjs';"`).
    #[serde(default)]
    pub using_observable_from: Option<String>,
    /// Custom `gql` tag import specifier (e.g. `"graphql-tag"`, `"@apollo/client#gql"`, `"gql"`).
    #[serde(default)]
    pub gql_import: Option<String>,
    /// Inline referenced fragment spreads inside fragment document template literals (default: `false`).
    #[serde(default)]
    pub inline_referenced_fragments_in_fragment_documents: bool,
    /// Module path (or `"near-operation-file"`) from which to import `* as Operations` when `documentMode: "external"`.
    #[serde(default)]
    pub import_document_node_externally_from: Option<String>,
    /// `typescript-operations`: extract every nested selection set into its own named TypeScript type alias.
    #[serde(default)]
    pub extract_all_fields_to_types: bool,
    /// `typescript-operations`: compact variant of `extractAllFieldsToTypes` that omits redundant parent type suffixes when unambiguous.
    #[serde(default)]
    pub extract_all_fields_to_types_compact: bool,
    /// `typescript-operations`: print selection-set object fields on separate lines instead of inline.
    #[serde(default)]
    pub print_fields_on_new_lines: bool,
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
    /// Export sub-types generated for multi-type fragment spreads (`near-operation-file` / `typescript-operations`).
    #[serde(default)]
    pub export_fragment_spread_sub_types: bool,
    /// Custom enum values mapping (per-member overrides or external module imports).
    #[serde(default)]
    pub enum_values: Option<EnumValuesConfig>,
    /// Declaration kind (`"type"` vs `"interface"`, or per-category object).
    #[serde(default)]
    pub declaration_kind: Option<DeclarationKind>,
    /// Custom `Maybe<T>` wrapper definition (default: `"T | null"`).
    #[serde(default)]
    pub maybe_value: Option<String>,
    /// Custom `InputMaybe<T>` wrapper definition.
    #[serde(default)]
    pub input_maybe_value: Option<String>,
    // -------------------------------------------------------------------------
    // `typescript-resolvers` backend plugin options
    // -------------------------------------------------------------------------
    /// Custom context type for resolvers (e.g. `"./context#AppContext"` or `"MyContext"`).
    #[serde(default)]
    pub context_type: Option<String>,
    /// Custom root value type for Query/Mutation/Subscription parents (default: `"Record<PropertyKey, never>"`).
    #[serde(default)]
    pub root_value_type: Option<String>,
    /// Custom parent model mappers (`{ User: "./models#UserModel" }`).
    #[serde(default)]
    pub mappers: OrderedStringMap,
    /// Suffix appended to imported mapper types (e.g. `"Model"`).
    #[serde(default)]
    pub mapper_type_suffix: Option<String>,
    /// Default mapper applied to unmapped types (supports `{T}` placeholder).
    #[serde(default)]
    pub default_mapper: Option<String>,
    /// Wrap resolver types with `ResolversObject<T>` index signature (`WithIndex<T>`).
    #[serde(default)]
    pub use_index_signature: bool,
    /// Enable Apollo Federation (`__resolveReference`, `FederationTypes`, `FederationReferenceTypes`, `ReferenceResolver`).
    #[serde(default)]
    pub federation: bool,
    /// Disable automatic injection of legacy Federation v1 directives (`@key`, `@external`, `@requires`, `@provides`) and `scalar _FieldSet`.
    #[serde(default)]
    pub disable_federation_directive_and_scalar_injection: bool,
    /// Optional extension appended to relative imports in presets (e.g. `".js"` for ESM NodeNext).
    #[serde(default)]
    pub import_extension: Option<String>,
    /// Wrap generated output in `declare global { ... }` and omit local module imports.
    #[serde(default)]
    pub global_namespace: bool,
    /// Suffix appended to per-type resolver names (default: `"Resolvers"`).
    #[serde(default)]
    pub resolver_type_suffix: Option<String>,
    /// Name of the top-level combined resolvers map type (default: `"Resolvers"`).
    #[serde(default)]
    pub all_resolvers_type_name: Option<String>,
    /// Wrapper signature for `ResolverTypeWrapper<T>` (default: `"Promise<T> | T"`).
    #[serde(default)]
    pub resolver_type_wrapper_signature: Option<String>,
    /// Make `Resolver` callable directly without `ResolverWithResolve`.
    #[serde(default)]
    pub make_resolver_type_callable: bool,
    /// Make `__resolveType` optional on union/interface resolver types.
    #[serde(default)]
    pub optional_resolve_type: bool,
    /// Make the `info` argument optional on resolver signatures.
    #[serde(default)]
    pub optional_info_argument: bool,
    /// Emit `ParentType = ...` instead of `ParentType extends ... = ...`.
    #[serde(default)]
    pub allow_parent_type_override: bool,
    /// Disable legacy schema stitching resolver types (default: `true`).
    #[serde(default)]
    pub no_schema_stitching: Option<bool>,
    /// Add an underscore before field name in generated `*Args` names.
    #[serde(default)]
    pub add_underscore_to_args_type: bool,
    /// Include field resolver types inside interface resolver types.
    #[serde(default)]
    pub add_interface_field_resolver_types: bool,
    /// Prefix for internal resolvers (`__resolveType`, `__isTypeOf`, default: `"__"`).
    #[serde(default)]
    pub internal_resolvers_prefix: Option<String>,
    /// Require `__typename` on union/interface resolver member types.
    #[serde(default)]
    pub resolvers_non_optional_typename: ResolversNonOptionalTypename,
    /// Skip recursive abstract-type checking when computing `Omit<...>` fields in resolvers.
    #[serde(default)]
    pub avoid_checking_abstract_types_recursively: bool,
    /// Custom `ResolverFn` mapper or type expression.
    #[serde(default)]
    pub custom_resolver_fn: Option<String>,
    /// Custom `GraphQLResolveInfo` mapper or type expression.
    #[serde(default)]
    pub custom_resolve_info: Option<String>,
    /// Per-field context type overrides (`["Type.field#./ctx#FieldContext"]`).
    #[serde(default)]
    pub field_context_types: Vec<String>,
    /// Per-directive context type wrappers (`["auth#./ctx#AuthContext"]`).
    #[serde(default)]
    pub directive_context_types: Vec<String>,
    /// Per-directive custom resolver function mappings.
    #[serde(default)]
    pub directive_resolver_mappings: OrderedStringMap,
    /// Warn about unused mappers (accepted for upstream compatibility; default: `true`).
    #[serde(default)]
    pub show_unused_mappers: Option<bool>,
    // -------------------------------------------------------------------------
    // `fragment-matcher` plugin options
    // -------------------------------------------------------------------------
    /// Apollo Client version for `fragment-matcher` (`2` or `3`, default: `3`).
    #[serde(default)]
    pub apollo_client_version: Option<u8>,
    /// Emit explicit literal `export type PossibleTypesResultData = ...;` instead of interface.
    #[serde(default)]
    pub use_explicit_typing: bool,
    /// Sort `possibleTypes` keys and arrays deterministically in `fragment-matcher`.
    #[serde(default)]
    pub deterministic: bool,
    /// Module format for JS output in `fragment-matcher` (`"es2015"` or `"commonjs"`, default: `"es2015"`).
    #[serde(default)]
    pub module: Option<String>,
    // -------------------------------------------------------------------------
    // `schema-ast` plugin options
    // -------------------------------------------------------------------------
    /// `schema-ast`: print schema using AST printer including custom directives (default: `false`).
    #[serde(default)]
    pub include_directives: bool,
    /// `schema-ast`: include introspection types (`__Schema`, `__Type`, ...) in printed SDL (default: `false`).
    #[serde(default)]
    pub include_introspection_types: bool,
    /// `schema-ast`: sort the schema lexicographically (default: `false` in plugin runtime).
    #[serde(default)]
    pub sort: Option<bool>,
    /// `schema-ast`: strip all descriptions from the printed schema (default: `false`).
    #[serde(default)]
    pub disable_descriptions: bool,
    // -------------------------------------------------------------------------
    // `introspection` plugin options
    // -------------------------------------------------------------------------
    /// `introspection`: include descriptions in emitted introspection JSON (default: `true`).
    #[serde(default)]
    pub descriptions: Option<bool>,
    /// `introspection`: include `isRepeatable` on directives (default: `true`).
    #[serde(default)]
    pub directive_is_repeatable: Option<bool>,
    /// `introspection`: include `description` on `__schema` (default: `false`).
    #[serde(default)]
    pub schema_description: Option<bool>,
    /// `introspection`: include `specifiedByURL` on types (default: `false`).
    #[serde(default)]
    pub specified_by_url: Option<bool>,
    /// `introspection`: minify JSON output (default: `false`).
    #[serde(default)]
    pub minify: bool,
    // -------------------------------------------------------------------------
    // `typescript-operations` / `typed-document-node` document flattening
    // -------------------------------------------------------------------------
    /// Flatten generated operation selection sets using Relay-style fragment inlining & deduplication.
    #[serde(default)]
    pub flatten_generated_types: bool,
    /// When `flattenGeneratedTypes` is enabled, also emit flattened fragment types.
    #[serde(default)]
    pub flatten_generated_types_include_fragments: bool,
    // -------------------------------------------------------------------------
    // `named-operations-object` plugin options
    // -------------------------------------------------------------------------
    /// `named-operations-object`: exported identifier name (default: `"namedOperations"`).
    #[serde(default)]
    pub identifier_name: Option<String>,
    /// `named-operations-object`: emit `as const` assertions on each string literal (default: `false`).
    #[serde(default)]
    pub use_consts: bool,
    /// `named-operations-object`: throw an error when duplicate operation names are encountered (default: `false`).
    #[serde(default)]
    pub throw_on_duplicate: bool,
    // -------------------------------------------------------------------------
    // `typescript-apollo-client-helpers` plugin options
    // -------------------------------------------------------------------------
    /// `typescript-apollo-client-helpers`: remove `?` optional marker from `keyFields` (default: `false`).
    #[serde(default)]
    pub require_key_fields: bool,
    /// `typescript-apollo-client-helpers`: remove `?` optional marker from non-root keys in `StrictTypedTypePolicies` (default: `false`).
    #[serde(default)]
    pub require_policies_for_all_types: bool,
    // -------------------------------------------------------------------------
    // `typescript-document-nodes` plugin options
    // -------------------------------------------------------------------------
    /// `typescript-document-nodes`: prefix added to generated operation constant names (default: `""`).
    #[serde(default)]
    pub name_prefix: Option<String>,
    /// `typescript-document-nodes`: suffix added to generated operation constant names (default: `""`).
    #[serde(default)]
    pub name_suffix: Option<String>,
    /// `typescript-document-nodes`: prefix added to generated fragment constant names (default: `""`).
    #[serde(default)]
    pub fragment_prefix: Option<String>,
    /// `typescript-document-nodes`: suffix added to generated fragment constant names (default: `""`).
    #[serde(default)]
    pub fragment_suffix: Option<String>,
}

impl CodegenConfig {
    pub fn typed_document_node_mode(&self) -> DocumentMode {
        self.document_mode
            .unwrap_or(DocumentMode::DocumentNodeImportFragments)
    }

    pub fn generic_sdk_document_mode(&self) -> DocumentMode {
        match self.document_mode {
            None => DocumentMode::GraphQLTag,
            Some(DocumentMode::String) => DocumentMode::PlainString,
            Some(m) => m,
        }
    }

    pub fn graphql_request_document_mode(&self) -> DocumentMode {
        self.generic_sdk_document_mode()
    }

    pub fn document_nodes_mode(&self) -> DocumentMode {
        self.document_mode.unwrap_or(DocumentMode::GraphQLTag)
    }

    pub fn extensions_type_str(&self) -> &str {
        self.extensions_type.as_deref().unwrap_or("any")
    }

    pub fn extract_all_fields_enabled(&self) -> bool {
        self.extract_all_fields_to_types || self.extract_all_fields_to_types_compact
    }

    pub fn array_input_coercion_enabled(&self) -> bool {
        self.array_input_coercion.unwrap_or(true)
    }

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

    pub fn declaration_kind_normalized(&self) -> NormalizedDeclarationKind {
        match &self.declaration_kind {
            Some(dk) => dk.normalized(),
            None => NormalizedDeclarationKind {
                ty: "type",
                interface: "type",
                input: "type",
                arguments: "type",
                scalar: "type",
                directive: "type",
                result: "type",
            },
        }
    }

    pub fn validate(&self) -> Result<(), CodegenError> {
        for (name, mapping) in &self.scalars {
            for t in [mapping.input(), mapping.output()] {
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
        if let Some(dk) = &self.declaration_kind {
            dk.validate()?;
        }
        if let Some(et) = &self.enum_type {
            if !matches!(
                et.as_str(),
                "string-literal"
                    | "const"
                    | "native"
                    | "native-const"
                    | "native-numeric"
                    | "native-with-string-values"
            ) {
                return Err(CodegenError::Config(format!(
                    "unsupported enumType \"{et}\" (supported: string-literal, const, native, native-const, native-numeric, native-with-string-values)"
                )));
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

/// Parsed scalar table row retaining external module import metadata.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ParsedScalarRow {
    pub name: String,
    pub input: ParsedMapper,
    pub output: ParsedMapper,
}

/// `buildScalarsFromConfig` preserving full external mapper metadata (`./scalars#DateTime`).
pub fn scalar_table_parsed(
    schema: &Schema,
    cfg: &CodegenConfig,
    operations: bool,
) -> Result<Vec<ParsedScalarRow>, CodegenError> {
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
    let mut rows: Vec<ParsedScalarRow> = Vec::new();
    let resolve = |name: &str| -> Result<(ParsedMapper, ParsedMapper), CodegenError> {
        if let Some(m) = cfg.scalars.get(name) {
            if schema.is_scalar(name) {
                return Ok((
                    parse_mapper(m.input(), Some(name), None),
                    parse_mapper(m.output(), Some(name), None),
                ));
            }
        }
        match default_for(name) {
            Some((i, o)) => Ok((parse_mapper(i, None, None), parse_mapper(o, None, None))),
            None => {
                if cfg.strict_scalars {
                    Err(CodegenError::Config(format!(
                        "Unknown scalar type {name}. Please override it using the \"scalars\" configuration field!"
                    )))
                } else {
                    Ok((
                        parse_mapper(fallback_scalar, None, None),
                        parse_mapper(fallback_scalar, None, None),
                    ))
                }
            }
        }
    };
    for name in BUILT_IN_SCALARS {
        let (input, output) = resolve(name)?;
        rows.push(ParsedScalarRow {
            name: name.to_string(),
            input,
            output,
        });
    }
    for t in &schema.types {
        if matches!(t.def, TypeDef::Scalar) && !BUILT_IN_SCALARS.contains(&t.name.as_str()) {
            let (input, output) = resolve(&t.name)?;
            rows.push(ParsedScalarRow {
                name: t.name.clone(),
                input,
                output,
            });
        }
    }
    Ok(rows)
}

/// `buildScalarsFromConfig`: built-in scalars first (in upstream default order), then the
/// custom scalars of the schema in sorted order; unmapped custom scalars become
/// `defaultScalarType` (default `"unknown"`), or fail when `strictScalars: true`.
pub fn scalar_table(
    schema: &Schema,
    cfg: &CodegenConfig,
    operations: bool,
) -> Result<Vec<ScalarRow>, CodegenError> {
    Ok(scalar_table_parsed(schema, cfg, operations)?
        .into_iter()
        .map(|r| (r.name, r.input.ty, r.output.ty))
        .collect())
}
