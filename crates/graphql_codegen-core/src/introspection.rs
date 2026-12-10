//! GraphQL Introspection JSON parser and live HTTP/HTTPS schema loader.
//!
//! Supports:
//! - Loading schemas from Introspection JSON files in either `{"data": {"__schema": ...}}` or
//!   `{"__schema": ...}` shape.
//! - Fetching schemas from live HTTP/HTTPS GraphQL endpoints (`http://...`, `https://...`)
//!   with custom request headers (e.g. `Authorization: Bearer ...`).
//!
//! Zero `unsafe` code and zero panics in library paths: every malformed payload, HTTP failure,
//! or excessive nesting depth returns a typed [`CodegenError`].

use crate::ast::{
    print_value, Argument, Definition, Directive, DirectiveDefinition, Document,
    EnumTypeDefinition, EnumValueDefinition, FieldDefinition, InputObjectTypeDefinition,
    InputValueDefinition, ObjectTypeDefinition, OperationKind, ScalarTypeDefinition,
    SchemaDefinition, Type, TypeDefinition, UnionTypeDefinition, Value,
};
use crate::config::CodegenConfig;
use crate::naming::natural_compare;
use crate::parser::{parse_value, MAX_DEPTH};
use crate::schema::{DirectiveDef, FieldDef, InputValue, NamedType, Schema, TypeDef};
use crate::{CodegenError, PluginOutput};
use serde::Deserialize;
use serde_json::{Map, Value as JsonValue};
use std::collections::{BTreeMap, BTreeSet};
use std::time::Duration;

/// Standard GraphQL Introspection query (matches `graphql-js` `getIntrospectionQuery()`).
pub const INTROSPECTION_QUERY: &str = r#"
query IntrospectionQuery {
  __schema {
    description
    queryType { name }
    mutationType { name }
    subscriptionType { name }
    types {
      ...FullType
    }
    directives {
      name
      description
      isRepeatable
      locations
      args(includeDeprecated: true) {
        ...InputValue
      }
    }
  }
}

fragment FullType on __Type {
  kind
  name
  description
  specifiedByURL
  isOneOf
  fields(includeDeprecated: true) {
    name
    description
    args(includeDeprecated: true) {
      ...InputValue
    }
    type {
      ...TypeRef
    }
    isDeprecated
    deprecationReason
  }
  inputFields(includeDeprecated: true) {
    ...InputValue
  }
  interfaces {
    ...TypeRef
  }
  enumValues(includeDeprecated: true) {
    name
    description
    isDeprecated
    deprecationReason
  }
  possibleTypes {
    ...TypeRef
  }
}

fragment InputValue on __InputValue {
  name
  description
  type { ...TypeRef }
  defaultValue
  isDeprecated
  deprecationReason
}

fragment TypeRef on __Type {
  kind
  name
  ofType {
    kind
    name
    ofType {
      kind
      name
      ofType {
        kind
        name
        ofType {
          kind
          name
          ofType {
            kind
            name
            ofType {
              kind
              name
              ofType {
                kind
                name
              }
            }
          }
        }
      }
    }
  }
}
"#;

/// Fallback Introspection query compatible with older GraphQL servers that do not expose
/// `isOneOf`, `specifiedByURL`, `isRepeatable`, or `inputFields(includeDeprecated: true)`.
pub const LEGACY_INTROSPECTION_QUERY: &str = r#"
query IntrospectionQuery {
  __schema {
    queryType { name }
    mutationType { name }
    subscriptionType { name }
    types {
      ...FullType
    }
  }
}

fragment FullType on __Type {
  kind
  name
  description
  fields(includeDeprecated: true) {
    name
    description
    args {
      ...InputValue
    }
    type {
      ...TypeRef
    }
    isDeprecated
    deprecationReason
  }
  inputFields {
    ...InputValue
  }
  interfaces {
    ...TypeRef
  }
  enumValues(includeDeprecated: true) {
    name
    description
    isDeprecated
    deprecationReason
  }
  possibleTypes {
    ...TypeRef
  }
}

fragment InputValue on __InputValue {
  name
  description
  type { ...TypeRef }
  defaultValue
}

fragment TypeRef on __Type {
  kind
  name
  ofType {
    kind
    name
    ofType {
      kind
      name
      ofType {
        kind
        name
        ofType {
          kind
          name
          ofType {
            kind
            name
            ofType {
              kind
              name
              ofType {
                kind
                name
              }
            }
          }
        }
      }
    }
  }
}
"#;

/// Returns true if `value` is an HTTP or HTTPS URL.
pub fn is_http_url(value: &str) -> bool {
    value.starts_with("http://") || value.starts_with("https://")
}

/// Returns true if the source looks like a GraphQL Introspection JSON document.
pub fn is_introspection_json(source_name: &str, body: &str) -> bool {
    let lower_name = source_name.to_ascii_lowercase();
    if lower_name.ends_with(".json") {
        return true;
    }
    let trimmed = body.trim_start_matches('\u{feff}').trim_start();
    trimmed.starts_with('{')
}

#[derive(Debug, Deserialize)]
struct IntrospectionEnvelope {
    data: Option<IntrospectionData>,
    #[serde(rename = "__schema")]
    schema: Option<IntrospectionSchema>,
    errors: Option<Vec<serde_json::Value>>,
}

#[derive(Debug, Deserialize)]
struct IntrospectionData {
    #[serde(rename = "__schema")]
    schema: Option<IntrospectionSchema>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionSchema {
    description: Option<String>,
    query_type: Option<NamedRef>,
    mutation_type: Option<NamedRef>,
    subscription_type: Option<NamedRef>,
    #[serde(default)]
    types: Vec<IntrospectionType>,
    #[serde(default)]
    directives: Vec<IntrospectionDirective>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionDirective {
    name: String,
    description: Option<String>,
    #[serde(default)]
    is_repeatable: bool,
    #[serde(default)]
    is_deprecated: bool,
    deprecation_reason: Option<String>,
    #[serde(default)]
    locations: Vec<String>,
    #[serde(default)]
    args: Vec<IntrospectionInputValue>,
}

#[derive(Debug, Deserialize)]
struct NamedRef {
    name: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionType {
    kind: String,
    name: String,
    description: Option<String>,
    #[serde(rename = "specifiedByURL")]
    specified_by_url: Option<String>,
    fields: Option<Vec<IntrospectionField>>,
    input_fields: Option<Vec<IntrospectionInputValue>>,
    interfaces: Option<Vec<IntrospectionTypeRef>>,
    enum_values: Option<Vec<IntrospectionEnumValue>>,
    possible_types: Option<Vec<IntrospectionTypeRef>>,
    is_one_of: Option<bool>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionField {
    name: String,
    description: Option<String>,
    #[serde(default)]
    args: Vec<IntrospectionInputValue>,
    #[serde(rename = "type")]
    ty: IntrospectionTypeRef,
    #[serde(default)]
    is_deprecated: bool,
    deprecation_reason: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionInputValue {
    name: String,
    description: Option<String>,
    #[serde(rename = "type")]
    ty: IntrospectionTypeRef,
    default_value: Option<String>,
    #[serde(default)]
    is_deprecated: bool,
    deprecation_reason: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionEnumValue {
    name: String,
    description: Option<String>,
    #[serde(default)]
    is_deprecated: bool,
    deprecation_reason: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IntrospectionTypeRef {
    kind: String,
    name: Option<String>,
    of_type: Option<Box<IntrospectionTypeRef>>,
}

fn convert_type_ref(ty: &IntrospectionTypeRef, depth: usize) -> Result<Type, CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(format!(
            "Introspection type nesting exceeds maximum depth of {MAX_DEPTH}."
        )));
    }
    match ty.kind.as_str() {
        "NON_NULL" => {
            let inner = ty.of_type.as_deref().ok_or_else(|| {
                CodegenError::Schema("Introspection NON_NULL type is missing `ofType`.".into())
            })?;
            Ok(Type::NonNull(Box::new(convert_type_ref(inner, depth + 1)?)))
        }
        "LIST" => {
            let inner = ty.of_type.as_deref().ok_or_else(|| {
                CodegenError::Schema("Introspection LIST type is missing `ofType`.".into())
            })?;
            Ok(Type::List(Box::new(convert_type_ref(inner, depth + 1)?)))
        }
        _ => {
            let name = ty
                .name
                .as_deref()
                .filter(|n| !n.is_empty())
                .ok_or_else(|| {
                    CodegenError::Schema(format!(
                        "Introspection named type of kind \"{}\" is missing `name`.",
                        ty.kind
                    ))
                })?;
            Ok(Type::Named(name.to_string()))
        }
    }
}

fn deprecation_directives(is_deprecated: bool, reason: &Option<String>) -> Vec<Directive> {
    if !is_deprecated && reason.is_none() {
        return Vec::new();
    }
    let arguments = match reason {
        Some(r) => vec![Argument {
            name: "reason".to_string(),
            value: Value::String {
                value: r.clone(),
                block: false,
            },
            span: crate::ast::Span::default(),
        }],
        None => vec![Argument {
            name: "reason".to_string(),
            value: Value::String {
                value: "No longer supported".to_string(),
                block: false,
            },
            span: crate::ast::Span::default(),
        }],
    };
    vec![Directive {
        name: "deprecated".to_string(),
        arguments,
    }]
}

fn convert_input_value(
    owner: &str,
    iv: &IntrospectionInputValue,
) -> Result<InputValueDefinition, CodegenError> {
    let ty = convert_type_ref(&iv.ty, 0)?;
    let default_value = match &iv.default_value {
        Some(raw) if !raw.trim().is_empty() => Some(parse_value(raw).map_err(|e| {
            CodegenError::Schema(format!(
                "Invalid defaultValue on \"{owner}.{}\": {e}",
                iv.name
            ))
        })?),
        _ => None,
    };
    Ok(InputValueDefinition {
        description: iv.description.clone(),
        name: iv.name.clone(),
        ty,
        default_value,
        directives: deprecation_directives(iv.is_deprecated, &iv.deprecation_reason),
        span: crate::ast::Span::default(),
        type_span: crate::ast::Span::default(),
    })
}

fn convert_field(owner: &str, f: &IntrospectionField) -> Result<FieldDefinition, CodegenError> {
    let ty = convert_type_ref(&f.ty, 0)?;
    let mut arguments = Vec::with_capacity(f.args.len());
    let field_owner = format!("{owner}.{}", f.name);
    for arg in &f.args {
        arguments.push(convert_input_value(&field_owner, arg)?);
    }
    Ok(FieldDefinition {
        description: f.description.clone(),
        name: f.name.clone(),
        arguments,
        ty,
        directives: deprecation_directives(f.is_deprecated, &f.deprecation_reason),
        span: crate::ast::Span::default(),
        type_span: crate::ast::Span::default(),
    })
}

/// Parses a GraphQL Introspection JSON string (`{"data": {"__schema": ...}}` or
/// `{"__schema": ...}`) into an AST [`Document`].
pub fn parse_introspection_json(json: &str) -> Result<Document, CodegenError> {
    let clean = json.strip_prefix('\u{feff}').unwrap_or(json);
    let envelope: IntrospectionEnvelope = serde_json::from_str(clean)
        .map_err(|e| CodegenError::Schema(format!("invalid introspection JSON: {e}")))?;

    let schema = envelope
        .data
        .and_then(|d| d.schema)
        .or(envelope.schema)
        .ok_or_else(|| {
            if let Some(errs) = &envelope.errors {
                if !errs.is_empty() {
                    let rendered = serde_json::to_string(errs).unwrap_or_else(|_| "[]".to_string());
                    return CodegenError::Schema(format!(
                        "introspection response returned GraphQL errors: {rendered}"
                    ));
                }
            }
            CodegenError::Schema(
                "introspection JSON is missing `__schema` (expected `{\"data\":{\"__schema\":...}}` or `{\"__schema\":...}`)"
                    .into(),
            )
        })?;

    let mut definitions = Vec::with_capacity(schema.types.len() + 1);

    let mut operation_types = Vec::new();
    if let Some(q) = &schema.query_type {
        operation_types.push((OperationKind::Query, q.name.clone()));
    }
    if let Some(m) = &schema.mutation_type {
        operation_types.push((OperationKind::Mutation, m.name.clone()));
    }
    if let Some(s) = &schema.subscription_type {
        operation_types.push((OperationKind::Subscription, s.name.clone()));
    }
    if !operation_types.is_empty() {
        definitions.push(Definition::Schema(SchemaDefinition {
            description: schema.description,
            directives: Vec::new(),
            operation_types,
            span: crate::ast::Span::default(),
        }));
    }

    for t in &schema.types {
        // Skip built-in introspection meta-types (__Schema, __Type, __Field, etc.)
        if t.name.starts_with("__") {
            continue;
        }
        let type_def = match t.kind.as_str() {
            "SCALAR" => {
                let mut directives = Vec::new();
                if let Some(url) = &t.specified_by_url {
                    directives.push(Directive {
                        name: "specifiedBy".to_string(),
                        arguments: vec![Argument {
                            name: "url".to_string(),
                            value: Value::String {
                                value: url.clone(),
                                block: false,
                            },
                            span: crate::ast::Span::default(),
                        }],
                    });
                }
                TypeDefinition::Scalar(ScalarTypeDefinition {
                    // Upstream `buildClientSchema` leaves `astNode` undefined on scalars so the
                    // `typescript` plugin does not emit JSDoc comments inside `export type Scalars`.
                    description: None,
                    name: t.name.clone(),
                    directives,
                    span: crate::ast::Span::default(),
                })
            }
            "OBJECT" => {
                let interfaces = t
                    .interfaces
                    .as_deref()
                    .unwrap_or(&[])
                    .iter()
                    .filter_map(|i| i.name.clone())
                    .collect();
                let raw_fields = t.fields.as_deref().unwrap_or(&[]);
                let mut fields = Vec::with_capacity(raw_fields.len());
                for f in raw_fields {
                    fields.push(convert_field(&t.name, f)?);
                }
                TypeDefinition::Object(ObjectTypeDefinition {
                    description: t.description.clone(),
                    name: t.name.clone(),
                    interfaces,
                    directives: Vec::new(),
                    fields,
                    span: crate::ast::Span::default(),
                })
            }
            "INTERFACE" => {
                let interfaces = t
                    .interfaces
                    .as_deref()
                    .unwrap_or(&[])
                    .iter()
                    .filter_map(|i| i.name.clone())
                    .collect();
                let raw_fields = t.fields.as_deref().unwrap_or(&[]);
                let mut fields = Vec::with_capacity(raw_fields.len());
                for f in raw_fields {
                    fields.push(convert_field(&t.name, f)?);
                }
                TypeDefinition::Interface(ObjectTypeDefinition {
                    description: t.description.clone(),
                    name: t.name.clone(),
                    interfaces,
                    directives: Vec::new(),
                    fields,
                    span: crate::ast::Span::default(),
                })
            }
            "UNION" => {
                let members = t
                    .possible_types
                    .as_deref()
                    .unwrap_or(&[])
                    .iter()
                    .filter_map(|m| m.name.clone())
                    .collect();
                TypeDefinition::Union(UnionTypeDefinition {
                    description: t.description.clone(),
                    name: t.name.clone(),
                    directives: Vec::new(),
                    members,
                    span: crate::ast::Span::default(),
                })
            }
            "ENUM" => {
                let raw_values = t.enum_values.as_deref().unwrap_or(&[]);
                let mut values = Vec::with_capacity(raw_values.len());
                for ev in raw_values {
                    values.push(EnumValueDefinition {
                        description: ev.description.clone(),
                        name: ev.name.clone(),
                        directives: deprecation_directives(
                            ev.is_deprecated,
                            &ev.deprecation_reason,
                        ),
                        span: crate::ast::Span::default(),
                    });
                }
                TypeDefinition::Enum(EnumTypeDefinition {
                    description: t.description.clone(),
                    name: t.name.clone(),
                    directives: Vec::new(),
                    values,
                    span: crate::ast::Span::default(),
                })
            }
            "INPUT_OBJECT" => {
                let raw_fields = t.input_fields.as_deref().unwrap_or(&[]);
                let mut fields = Vec::with_capacity(raw_fields.len());
                for iv in raw_fields {
                    fields.push(convert_input_value(&t.name, iv)?);
                }
                let mut directives = Vec::new();
                if t.is_one_of == Some(true) {
                    directives.push(Directive {
                        name: "oneOf".to_string(),
                        arguments: Vec::new(),
                    });
                }
                TypeDefinition::InputObject(InputObjectTypeDefinition {
                    description: t.description.clone(),
                    name: t.name.clone(),
                    directives,
                    fields,
                    span: crate::ast::Span::default(),
                })
            }
            other => {
                return Err(CodegenError::Schema(format!(
                    "unsupported introspection type kind \"{other}\" for type \"{}\"",
                    t.name
                )));
            }
        };
        definitions.push(Definition::Type(type_def));
    }

    for dir in &schema.directives {
        if matches!(
            dir.name.as_str(),
            "include" | "skip" | "deprecated" | "specifiedBy" | "oneOf"
        ) {
            continue;
        }
        let mut arguments = Vec::with_capacity(dir.args.len());
        let dir_owner = format!("@{}", dir.name);
        for arg in &dir.args {
            arguments.push(convert_input_value(&dir_owner, arg)?);
        }
        definitions.push(Definition::Directive(DirectiveDefinition {
            description: dir.description.clone(),
            name: dir.name.clone(),
            arguments,
            directives: deprecation_directives(dir.is_deprecated, &dir.deprecation_reason),
            repeatable: dir.is_repeatable,
            locations: dir.locations.clone(),
            span: crate::ast::Span::default(),
        }));
    }

    Ok(Document { definitions })
}

/// Parses a GraphQL Introspection JSON string directly into a semantic [`Schema`].
pub fn schema_from_introspection_json(json: &str) -> Result<Schema, CodegenError> {
    let doc = parse_introspection_json(json)?;
    Schema::build(&[doc])
}

fn send_introspection_post(
    agent: &ureq::Agent,
    url: &str,
    headers: &[(String, String)],
    query: &str,
) -> Result<String, CodegenError> {
    let payload = serde_json::json!({
        "operationName": "IntrospectionQuery",
        "query": query,
    });
    let payload_str = serde_json::to_string(&payload).map_err(|e| {
        CodegenError::Schema(format!("failed to serialize introspection query: {e}"))
    })?;

    let mut req = agent
        .post(url)
        .set("Content-Type", "application/json")
        .set("Accept", "application/json");
    for (k, v) in headers {
        req = req.set(k, v);
    }

    let resp = req.send_string(&payload_str).map_err(|e| match e {
        ureq::Error::Status(code, response) => {
            let body = response.into_string().unwrap_or_default();
            let snippet: String = body.chars().take(300).collect();
            CodegenError::Schema(format!(
                "HTTP introspection request to {url} returned status {code}: {snippet}"
            ))
        }
        ureq::Error::Transport(t) => {
            CodegenError::Schema(format!("HTTP introspection request to {url} failed: {t}"))
        }
    })?;

    resp.into_string().map_err(|e| {
        CodegenError::Schema(format!(
            "failed to read HTTP introspection response from {url}: {e}"
        ))
    })
}

/// Fetches a GraphQL Introspection JSON response from a live HTTP/HTTPS endpoint.
///
/// Sends [`INTROSPECTION_QUERY`] via HTTP `POST` with `Content-Type: application/json` and
/// any supplied custom headers. If the server returns GraphQL errors without `__schema`
/// (common on older servers that lack `isOneOf` or `inputValueDeprecation`), retries once
/// with [`LEGACY_INTROSPECTION_QUERY`].
pub fn fetch_introspection_json(
    url: &str,
    headers: &[(String, String)],
) -> Result<String, CodegenError> {
    if !is_http_url(url) {
        return Err(CodegenError::Config(format!(
            "invalid GraphQL endpoint URL \"{url}\" (expected http:// or https://)"
        )));
    }
    let agent = ureq::AgentBuilder::new()
        .timeout_connect(Duration::from_secs(10))
        .timeout_read(Duration::from_secs(30))
        .timeout_write(Duration::from_secs(10))
        .build();

    let body = send_introspection_post(&agent, url, headers, INTROSPECTION_QUERY)?;
    if parse_introspection_json(&body).is_ok() {
        return Ok(body);
    }
    // Retry once with the legacy introspection query if the full query was rejected.
    if let Ok(legacy_body) =
        send_introspection_post(&agent, url, headers, LEGACY_INTROSPECTION_QUERY)
    {
        if parse_introspection_json(&legacy_body).is_ok() {
            return Ok(legacy_body);
        }
    }
    Ok(body)
}

/// Fetches and builds a [`Schema`] from a live HTTP/HTTPS GraphQL endpoint via introspection.
pub fn fetch_introspection_schema(
    url: &str,
    headers: &[(String, String)],
) -> Result<Schema, CodegenError> {
    let json = fetch_introspection_json(url, headers)?;
    schema_from_introspection_json(&json)
}

// =================================================================================================
// `@graphql-codegen/introspection` plugin (matches v7.0.0 + graphql-js v17.1.0 byte-for-byte)
// =================================================================================================

const DEFAULT_INTROSPECTION_DEPRECATION_REASON: &str = "No longer supported";
const INTROSPECTION_TYPE_DEPTH: usize = 9;

fn builtin_scalar_description(name: &str) -> Option<&'static str> {
    match name {
        "Int" => Some(
            "The `Int` scalar type represents non-fractional signed whole numeric values. Int can represent values between -(2^31) and 2^31 - 1.",
        ),
        "Float" => Some(
            "The `Float` scalar type represents signed double-precision fractional values as specified by [IEEE 754](https://en.wikipedia.org/wiki/IEEE_floating_point).",
        ),
        "String" => Some(
            "The `String` scalar type represents textual data, represented as UTF-8 character sequences. The String type is most often used by GraphQL to represent free-form human-readable text.",
        ),
        "Boolean" => Some("The `Boolean` scalar type represents `true` or `false`."),
        "ID" => Some(
            "The `ID` scalar type represents a unique identifier, often used to refetch an object or as key for a cache. The ID type appears in a JSON response as a String; however, it is not intended to be human-readable. When expected as an input type, any string (such as `\"4\"`) or integer (such as `4`) input value will be accepted as an ID.",
        ),
        _ => None,
    }
}

fn specified_directives() -> Vec<DirectiveDef> {
    let non_null = |name: &str| Type::NonNull(Box::new(Type::Named(name.to_string())));
    vec![
        DirectiveDef {
            name: "deprecated".to_string(),
            description: Some(
                "Marks an element of a GraphQL schema as no longer supported.".to_string(),
            ),
            args: vec![InputValue {
                name: "reason".to_string(),
                description: Some(
                    "Explains why this element was deprecated, usually also including a suggestion for how to access supported similar data. Formatted using the Markdown syntax, as specified by [CommonMark](https://commonmark.org/)."
                        .to_string(),
                ),
                ty: non_null("String"),
                default_value: Some(Value::String {
                    value: DEFAULT_INTROSPECTION_DEPRECATION_REASON.to_string(),
                    block: false,
                }),
                deprecation: None,
                directives: Vec::new(),
            }],
            directives: Vec::new(),
            repeatable: false,
            locations: vec![
                "FIELD_DEFINITION".to_string(),
                "ARGUMENT_DEFINITION".to_string(),
                "INPUT_FIELD_DEFINITION".to_string(),
                "ENUM_VALUE".to_string(),
                "DIRECTIVE_DEFINITION".to_string(),
            ],
        },
        DirectiveDef {
            name: "include".to_string(),
            description: Some(
                "Directs the executor to include this field or fragment only when the `if` argument is true."
                    .to_string(),
            ),
            args: vec![InputValue {
                name: "if".to_string(),
                description: Some("Included when true.".to_string()),
                ty: non_null("Boolean"),
                default_value: None,
                deprecation: None,
                directives: Vec::new(),
            }],
            directives: Vec::new(),
            repeatable: false,
            locations: vec![
                "FIELD".to_string(),
                "FRAGMENT_SPREAD".to_string(),
                "INLINE_FRAGMENT".to_string(),
            ],
        },
        DirectiveDef {
            name: "oneOf".to_string(),
            description: Some(
                "Indicates exactly one field must be supplied and this field must not be `null`."
                    .to_string(),
            ),
            args: Vec::new(),
            directives: Vec::new(),
            repeatable: false,
            locations: vec!["INPUT_OBJECT".to_string()],
        },
        DirectiveDef {
            name: "skip".to_string(),
            description: Some(
                "Directs the executor to skip this field or fragment when the `if` argument is true."
                    .to_string(),
            ),
            args: vec![InputValue {
                name: "if".to_string(),
                description: Some("Skipped when true.".to_string()),
                ty: non_null("Boolean"),
                default_value: None,
                deprecation: None,
                directives: Vec::new(),
            }],
            directives: Vec::new(),
            repeatable: false,
            locations: vec![
                "FIELD".to_string(),
                "FRAGMENT_SPREAD".to_string(),
                "INLINE_FRAGMENT".to_string(),
            ],
        },
        DirectiveDef {
            name: "specifiedBy".to_string(),
            description: Some(
                "Exposes a URL that specifies the behavior of this scalar.".to_string(),
            ),
            args: vec![InputValue {
                name: "url".to_string(),
                description: Some(
                    "The URL that specifies the behavior of this scalar.".to_string(),
                ),
                ty: non_null("String"),
                default_value: None,
                deprecation: None,
                directives: Vec::new(),
            }],
            directives: Vec::new(),
            repeatable: false,
            locations: vec!["SCALAR".to_string()],
        },
    ]
}

fn deprecation_info(directives: &[Directive]) -> (bool, Option<String>) {
    let Some(dir) = directives.iter().find(|d| d.name == "deprecated") else {
        return (false, None);
    };
    let reason = dir
        .arguments
        .iter()
        .find_map(|a| {
            if a.name == "reason" {
                if let Value::String { value, .. } = &a.value {
                    return Some(value.clone());
                }
            }
            None
        })
        .unwrap_or_else(|| DEFAULT_INTROSPECTION_DEPRECATION_REASON.to_string());
    (true, Some(reason))
}

fn specified_by_url_of(directives: &[Directive]) -> Option<String> {
    let dir = directives.iter().find(|d| d.name == "specifiedBy")?;
    dir.arguments.iter().find_map(|a| {
        if a.name == "url" {
            if let Value::String { value, .. } = &a.value {
                return Some(value.clone());
            }
        }
        None
    })
}

fn opt_str_json(s: Option<&str>) -> JsonValue {
    match s {
        Some(v) => JsonValue::String(v.to_string()),
        None => JsonValue::Null,
    }
}

fn type_kind_str(schema: &Schema, name: &str) -> &'static str {
    match schema.get(name).map(|t| &t.def) {
        Some(TypeDef::Scalar) => "SCALAR",
        Some(TypeDef::Object(_)) => "OBJECT",
        Some(TypeDef::Interface(_)) => "INTERFACE",
        Some(TypeDef::Union(_)) => "UNION",
        Some(TypeDef::Enum(_)) => "ENUM",
        Some(TypeDef::InputObject(_)) => "INPUT_OBJECT",
        None => "SCALAR",
    }
}

/// Builds a `TypeRef` JSON object matching `graphql-js` `getIntrospectionQuery` (`typeDepth: 9`).
/// Note that level 0 emits `{ kind, name, ofType }`, whereas nested `ofType` levels emit
/// `{ name, kind, ofType }` (and level 9 omits `ofType`), matching upstream `TypeRef` verbatim.
fn build_type_ref(schema: &Schema, ty: &Type, level: usize) -> JsonValue {
    let (kind, name, inner): (&str, Option<&str>, Option<&Type>) = match ty {
        Type::NonNull(inner) => ("NON_NULL", None, Some(inner.as_ref())),
        Type::List(inner) => ("LIST", None, Some(inner.as_ref())),
        Type::Named(n) => (type_kind_str(schema, n), Some(n.as_str()), None),
    };
    let mut map = Map::new();
    if level == 0 {
        map.insert("kind".to_string(), JsonValue::String(kind.to_string()));
        map.insert("name".to_string(), opt_str_json(name));
    } else {
        map.insert("name".to_string(), opt_str_json(name));
        map.insert("kind".to_string(), JsonValue::String(kind.to_string()));
    }
    if level < INTROSPECTION_TYPE_DEPTH {
        let of_type = match inner {
            Some(sub) => build_type_ref(schema, sub, level + 1),
            None => JsonValue::Null,
        };
        map.insert("ofType".to_string(), of_type);
    }
    JsonValue::Object(map)
}

fn build_named_type_ref(kind: &str, name: &str) -> JsonValue {
    let mut map = Map::new();
    map.insert("kind".to_string(), JsonValue::String(kind.to_string()));
    map.insert("name".to_string(), JsonValue::String(name.to_string()));
    map.insert("ofType".to_string(), JsonValue::Null);
    JsonValue::Object(map)
}

fn build_input_value_json(
    schema: &Schema,
    iv: &InputValue,
    include_descriptions: bool,
) -> JsonValue {
    let mut map = Map::new();
    map.insert("name".to_string(), JsonValue::String(iv.name.clone()));
    if include_descriptions {
        map.insert(
            "description".to_string(),
            opt_str_json(iv.description.as_deref()),
        );
    }
    map.insert("type".to_string(), build_type_ref(schema, &iv.ty, 0));
    let default_val = iv.default_value.as_ref().map(|v| {
        let mut buf = String::new();
        print_value(v, &mut buf);
        buf
    });
    map.insert(
        "defaultValue".to_string(),
        opt_str_json(default_val.as_deref()),
    );
    let (is_dep, dep_reason) = deprecation_info(&iv.directives);
    map.insert("isDeprecated".to_string(), JsonValue::Bool(is_dep));
    map.insert(
        "deprecationReason".to_string(),
        opt_str_json(dep_reason.as_deref()),
    );
    JsonValue::Object(map)
}

fn build_field_json(schema: &Schema, f: &FieldDef, include_descriptions: bool) -> JsonValue {
    let mut map = Map::new();
    map.insert("name".to_string(), JsonValue::String(f.name.clone()));
    if include_descriptions {
        map.insert(
            "description".to_string(),
            opt_str_json(f.description.as_deref()),
        );
    }
    let args: Vec<JsonValue> = f
        .args
        .iter()
        .map(|a| build_input_value_json(schema, a, include_descriptions))
        .collect();
    map.insert("args".to_string(), JsonValue::Array(args));
    map.insert("type".to_string(), build_type_ref(schema, &f.ty, 0));
    let (is_dep, dep_reason) = deprecation_info(&f.directives);
    map.insert("isDeprecated".to_string(), JsonValue::Bool(is_dep));
    map.insert(
        "deprecationReason".to_string(),
        opt_str_json(dep_reason.as_deref()),
    );
    JsonValue::Object(map)
}

fn is_removed_by_federation(t: &NamedType, federation: bool) -> bool {
    if !federation {
        return false;
    }
    match &t.def {
        TypeDef::Union(_) => t.name == "_Entity" || t.name == "_Any",
        TypeDef::Object(_) => t.name == "_Service",
        _ => false,
    }
}

fn collect_referenced_builtin_scalars(
    schema: &Schema,
    directives: &[DirectiveDef],
    federation: bool,
) -> BTreeSet<String> {
    // `String` and `Boolean` are always referenced by introspection meta-types and built-in directives.
    let mut used = BTreeSet::new();
    used.insert("String".to_string());
    used.insert("Boolean".to_string());

    let mut mark_type = |ty: &Type| {
        let name = ty.named();
        if crate::schema::BUILT_IN_SCALARS.contains(&name) {
            used.insert(name.to_string());
        }
    };

    for t in &schema.types {
        if t.built_in || is_removed_by_federation(t, federation) {
            continue;
        }
        let is_query = schema.query_type.as_deref() == Some(t.name.as_str());
        match &t.def {
            TypeDef::Object(o) | TypeDef::Interface(o) => {
                for f in &o.fields {
                    if federation && is_query && (f.name == "_entities" || f.name == "_service") {
                        continue;
                    }
                    mark_type(&f.ty);
                    for a in &f.args {
                        mark_type(&a.ty);
                    }
                }
            }
            TypeDef::InputObject(i) => {
                for f in &i.fields {
                    mark_type(&f.ty);
                }
            }
            _ => {}
        }
    }
    for d in directives {
        for a in &d.args {
            mark_type(&a.ty);
        }
    }
    used
}

fn validate_introspection_output(output_path: Option<&str>) -> Result<(), CodegenError> {
    let Some(path) = output_path else {
        return Ok(());
    };
    let ext = std::path::Path::new(path)
        .extension()
        .and_then(|e| e.to_str())
        .map(|e| format!(".{e}"))
        .unwrap_or_default();
    if ext != ".json" {
        return Err(CodegenError::Config(
            "Plugin \"introspection\" requires extension to be \".json\"!".into(),
        ));
    }
    Ok(())
}

fn collect_type_dfs<'a>(
    schema: &'a Schema,
    name: &str,
    federation: bool,
    seen: &mut BTreeSet<String>,
    order: &mut Vec<&'a NamedType>,
) {
    if seen.contains(name) {
        return;
    }
    let Some(t) = schema.get(name) else {
        return;
    };
    if is_removed_by_federation(t, federation) {
        return;
    }
    seen.insert(t.name.clone());
    order.push(t);
    let is_query = schema.query_type.as_deref() == Some(t.name.as_str());
    match &t.def {
        TypeDef::Union(members) => {
            for m in members {
                collect_type_dfs(schema, m, federation, seen, order);
            }
        }
        TypeDef::Object(o) | TypeDef::Interface(o) => {
            for iface in &o.interfaces {
                collect_type_dfs(schema, iface, federation, seen, order);
            }
            for f in &o.fields {
                if federation && is_query && (f.name == "_entities" || f.name == "_service") {
                    continue;
                }
                collect_type_dfs(schema, f.ty.named(), federation, seen, order);
                for a in &f.args {
                    collect_type_dfs(schema, a.ty.named(), federation, seen, order);
                }
            }
        }
        TypeDef::InputObject(i) => {
            for f in &i.fields {
                collect_type_dfs(schema, f.ty.named(), federation, seen, order);
            }
        }
        TypeDef::Scalar | TypeDef::Enum(_) => {}
    }
}

/// Emits the `@graphql-codegen/introspection` plugin output matching `@graphql-codegen/introspection@7.0.0`
/// and `graphql@17.1.0` `introspectionFromSchema` byte-for-byte.
pub fn introspection_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    validate_introspection_output(output_path)?;

    let include_descriptions = cfg.descriptions.unwrap_or(true);
    let include_directive_is_repeatable = cfg.directive_is_repeatable.unwrap_or(true);
    let include_schema_description =
        cfg.schema_description.unwrap_or(false) && include_descriptions;
    let include_specified_by_url = cfg.specified_by_url.unwrap_or(false);
    let federation = cfg.federation;

    // Build effective directive list: specified directives + user directives (user overrides).
    let directives: Vec<DirectiveDef> = if federation {
        // When `federation: true`, `@graphql-codegen/core` merges `federationSpec` and
        // `removeFederation` rebuilds the schema via `mapSchema` without re-sorting, placing
        // user/federation directives before `specifiedDirectives` (`include`, `skip`,
        // `deprecated`, `specifiedBy`, `oneOf`).
        let mut out: Vec<DirectiveDef> = Vec::new();
        let mut seen_dirs: BTreeSet<String> = BTreeSet::new();
        let fed_order = ["external", "requires", "provides", "key"];
        for name in fed_order {
            if let Some(d) = schema.directive_defs.iter().find(|d| d.name == name) {
                if seen_dirs.insert(d.name.clone()) {
                    out.push(d.clone());
                }
            }
        }
        for d in &schema.directive_defs {
            if seen_dirs.insert(d.name.clone()) {
                out.push(d.clone());
            }
        }
        let spec = specified_directives();
        for name in ["include", "skip", "deprecated", "specifiedBy", "oneOf"] {
            if let Some(d) = spec.iter().find(|d| d.name == name) {
                if seen_dirs.insert(d.name.clone()) {
                    out.push(d.clone());
                }
            }
        }
        out
    } else {
        let mut dir_map: BTreeMap<String, DirectiveDef> = BTreeMap::new();
        for d in specified_directives() {
            dir_map.insert(d.name.clone(), d);
        }
        for d in &schema.directive_defs {
            dir_map.insert(d.name.clone(), d.clone());
        }
        let mut list: Vec<DirectiveDef> = dir_map.into_values().collect();
        list.sort_by(|a, b| natural_compare(&a.name, &b.name));
        list
    };

    let included_types: Vec<&NamedType> = if federation {
        let mut seen = BTreeSet::new();
        let mut order = Vec::new();
        for t in &schema.types {
            if !t.built_in && !is_removed_by_federation(t, true) {
                collect_type_dfs(schema, &t.name, true, &mut seen, &mut order);
            }
        }
        for root in [
            &schema.query_type,
            &schema.mutation_type,
            &schema.subscription_type,
        ]
        .into_iter()
        .flatten()
        {
            collect_type_dfs(schema, root, true, &mut seen, &mut order);
        }
        for d in &directives {
            for a in &d.args {
                collect_type_dfs(schema, a.ty.named(), true, &mut seen, &mut order);
            }
        }
        for name in crate::schema::INTROSPECTION_TYPES_DISCOVERY_ORDER {
            collect_type_dfs(schema, name, true, &mut seen, &mut order);
        }
        order
    } else {
        let referenced_scalars = collect_referenced_builtin_scalars(schema, &directives, false);
        let mut list: Vec<&NamedType> = schema
            .types
            .iter()
            .filter(|t| {
                if t.built_in && !t.name.starts_with("__") {
                    return referenced_scalars.contains(&t.name);
                }
                true
            })
            .collect();
        list.sort_by(|a, b| natural_compare(&a.name, &b.name));
        list
    };

    let mut types_json = Vec::with_capacity(included_types.len());
    for t in &included_types {
        let is_query = schema.query_type.as_deref() == Some(t.name.as_str());
        let kind = match &t.def {
            TypeDef::Scalar => "SCALAR",
            TypeDef::Object(_) => "OBJECT",
            TypeDef::Interface(_) => "INTERFACE",
            TypeDef::Union(_) => "UNION",
            TypeDef::Enum(_) => "ENUM",
            TypeDef::InputObject(_) => "INPUT_OBJECT",
        };
        let mut obj = Map::new();
        obj.insert("kind".to_string(), JsonValue::String(kind.to_string()));
        obj.insert("name".to_string(), JsonValue::String(t.name.clone()));
        if include_descriptions {
            let desc = if t.built_in && matches!(t.def, TypeDef::Scalar) {
                builtin_scalar_description(&t.name)
            } else {
                t.description.as_deref()
            };
            obj.insert("description".to_string(), opt_str_json(desc));
        }
        if include_specified_by_url {
            let url = if matches!(t.def, TypeDef::Scalar) {
                specified_by_url_of(&t.directives)
            } else {
                None
            };
            obj.insert("specifiedByURL".to_string(), opt_str_json(url.as_deref()));
        }
        let is_one_of = match &t.def {
            TypeDef::InputObject(i) => JsonValue::Bool(i.one_of),
            _ => JsonValue::Null,
        };
        obj.insert("isOneOf".to_string(), is_one_of);

        let fields_val = match &t.def {
            TypeDef::Object(o) | TypeDef::Interface(o) => {
                let arr: Vec<JsonValue> = o
                    .fields
                    .iter()
                    .filter(|f| {
                        !(federation && is_query && (f.name == "_entities" || f.name == "_service"))
                    })
                    .map(|f| build_field_json(schema, f, include_descriptions))
                    .collect();
                JsonValue::Array(arr)
            }
            _ => JsonValue::Null,
        };
        obj.insert("fields".to_string(), fields_val);

        let input_fields_val = match &t.def {
            TypeDef::InputObject(i) => {
                let arr: Vec<JsonValue> = i
                    .fields
                    .iter()
                    .map(|iv| build_input_value_json(schema, iv, include_descriptions))
                    .collect();
                JsonValue::Array(arr)
            }
            _ => JsonValue::Null,
        };
        obj.insert("inputFields".to_string(), input_fields_val);

        let interfaces_val = match &t.def {
            TypeDef::Object(o) | TypeDef::Interface(o) => {
                let arr: Vec<JsonValue> = o
                    .interfaces
                    .iter()
                    .map(|iface| build_named_type_ref("INTERFACE", iface))
                    .collect();
                JsonValue::Array(arr)
            }
            _ => JsonValue::Null,
        };
        obj.insert("interfaces".to_string(), interfaces_val);

        let enum_values_val = match &t.def {
            TypeDef::Enum(vals) => {
                let arr: Vec<JsonValue> = vals
                    .iter()
                    .map(|ev| {
                        let mut m = Map::new();
                        m.insert("name".to_string(), JsonValue::String(ev.name.clone()));
                        if include_descriptions {
                            m.insert(
                                "description".to_string(),
                                opt_str_json(ev.description.as_deref()),
                            );
                        }
                        let (is_dep, dep_reason) = deprecation_info(&ev.directives);
                        m.insert("isDeprecated".to_string(), JsonValue::Bool(is_dep));
                        m.insert(
                            "deprecationReason".to_string(),
                            opt_str_json(dep_reason.as_deref()),
                        );
                        JsonValue::Object(m)
                    })
                    .collect();
                JsonValue::Array(arr)
            }
            _ => JsonValue::Null,
        };
        obj.insert("enumValues".to_string(), enum_values_val);

        let possible_types_val = match &t.def {
            TypeDef::Interface(_) | TypeDef::Union(_) => {
                let arr: Vec<JsonValue> = schema
                    .possible_types(&t.name)
                    .into_iter()
                    .filter(|member| !(federation && *member == "_Service"))
                    .map(|member| build_named_type_ref("OBJECT", member))
                    .collect();
                JsonValue::Array(arr)
            }
            _ => JsonValue::Null,
        };
        obj.insert("possibleTypes".to_string(), possible_types_val);

        types_json.push(JsonValue::Object(obj));
    }

    let mut dirs_json = Vec::with_capacity(directives.len());
    for d in &directives {
        let mut obj = Map::new();
        obj.insert("name".to_string(), JsonValue::String(d.name.clone()));
        if include_descriptions {
            obj.insert(
                "description".to_string(),
                opt_str_json(d.description.as_deref()),
            );
        }
        if include_directive_is_repeatable {
            obj.insert("isRepeatable".to_string(), JsonValue::Bool(d.repeatable));
        }
        let (is_dep, dep_reason) = deprecation_info(&d.directives);
        obj.insert("isDeprecated".to_string(), JsonValue::Bool(is_dep));
        obj.insert(
            "deprecationReason".to_string(),
            opt_str_json(dep_reason.as_deref()),
        );
        let locs: Vec<JsonValue> = d
            .locations
            .iter()
            .map(|l| JsonValue::String(l.clone()))
            .collect();
        obj.insert("locations".to_string(), JsonValue::Array(locs));
        let args: Vec<JsonValue> = d
            .args
            .iter()
            .map(|a| build_input_value_json(schema, a, include_descriptions))
            .collect();
        obj.insert("args".to_string(), JsonValue::Array(args));
        dirs_json.push(JsonValue::Object(obj));
    }

    let root_ref = |opt: &Option<String>| -> JsonValue {
        match opt {
            Some(name) => {
                let mut m = Map::new();
                m.insert("name".to_string(), JsonValue::String(name.clone()));
                m.insert("kind".to_string(), JsonValue::String("OBJECT".to_string()));
                JsonValue::Object(m)
            }
            None => JsonValue::Null,
        }
    };

    let mut schema_obj = Map::new();
    if include_schema_description {
        schema_obj.insert(
            "description".to_string(),
            opt_str_json(schema.description.as_deref()),
        );
    }
    schema_obj.insert("queryType".to_string(), root_ref(&schema.query_type));
    schema_obj.insert("mutationType".to_string(), root_ref(&schema.mutation_type));
    schema_obj.insert(
        "subscriptionType".to_string(),
        root_ref(&schema.subscription_type),
    );
    schema_obj.insert("types".to_string(), JsonValue::Array(types_json));
    schema_obj.insert("directives".to_string(), JsonValue::Array(dirs_json));

    let mut root_obj = Map::new();
    root_obj.insert("__schema".to_string(), JsonValue::Object(schema_obj));
    let root_val = JsonValue::Object(root_obj);

    let content = if cfg.minify {
        serde_json::to_string(&root_val)
    } else {
        serde_json::to_string_pretty(&root_val)
    }
    .map_err(|e| CodegenError::Schema(format!("failed to serialize introspection JSON: {e}")))?;

    Ok(PluginOutput {
        prepend: Vec::new(),
        content,
        append: Vec::new(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{generate_with, parse_documents, CodegenConfig, Plugin, Source};
    use std::io::{Read, Write};
    use std::net::TcpListener;
    use std::thread;

    const SAMPLE_INTROSPECTION: &str = r#"{
      "data": {
        "__schema": {
          "queryType": { "name": "Query" },
          "mutationType": null,
          "subscriptionType": null,
          "types": [
            { "kind": "SCALAR", "name": "ID", "description": null },
            { "kind": "SCALAR", "name": "String", "description": null },
            { "kind": "SCALAR", "name": "Int", "description": null },
            { "kind": "SCALAR", "name": "Boolean", "description": null },
            { "kind": "SCALAR", "name": "Float", "description": null },
            { "kind": "SCALAR", "name": "DateTime", "description": "ISO timestamp" },
            {
              "kind": "ENUM",
              "name": "Status",
              "description": "Order status",
              "enumValues": [
                { "name": "ACTIVE", "description": "Active item", "isDeprecated": false, "deprecationReason": null },
                { "name": "LEGACY", "description": null, "isDeprecated": true, "deprecationReason": "Use ACTIVE" }
              ]
            },
            {
              "kind": "INTERFACE",
              "name": "Node",
              "description": null,
              "fields": [
                {
                  "name": "id",
                  "description": null,
                  "args": [],
                  "type": { "kind": "NON_NULL", "name": null, "ofType": { "kind": "SCALAR", "name": "ID", "ofType": null } },
                  "isDeprecated": false,
                  "deprecationReason": null
                }
              ],
              "interfaces": [],
              "possibleTypes": [
                { "kind": "OBJECT", "name": "Order", "ofType": null }
              ]
            },
            {
              "kind": "INPUT_OBJECT",
              "name": "OrderFilter",
              "description": "Filter input",
              "isOneOf": false,
              "inputFields": [
                {
                  "name": "status",
                  "description": null,
                  "type": { "kind": "ENUM", "name": "Status", "ofType": null },
                  "defaultValue": "ACTIVE",
                  "isDeprecated": false,
                  "deprecationReason": null
                },
                {
                  "name": "limit",
                  "description": null,
                  "type": { "kind": "NON_NULL", "name": null, "ofType": { "kind": "SCALAR", "name": "Int", "ofType": null } },
                  "defaultValue": "25",
                  "isDeprecated": false,
                  "deprecationReason": null
                }
              ]
            },
            {
              "kind": "OBJECT",
              "name": "Order",
              "description": "A customer order",
              "interfaces": [
                { "kind": "INTERFACE", "name": "Node", "ofType": null }
              ],
              "fields": [
                {
                  "name": "id",
                  "description": null,
                  "args": [],
                  "type": { "kind": "NON_NULL", "name": null, "ofType": { "kind": "SCALAR", "name": "ID", "ofType": null } },
                  "isDeprecated": false,
                  "deprecationReason": null
                },
                {
                  "name": "status",
                  "description": null,
                  "args": [],
                  "type": { "kind": "NON_NULL", "name": null, "ofType": { "kind": "ENUM", "name": "Status", "ofType": null } },
                  "isDeprecated": false,
                  "deprecationReason": null
                },
                {
                  "name": "createdAt",
                  "description": null,
                  "args": [],
                  "type": { "kind": "NON_NULL", "name": null, "ofType": { "kind": "SCALAR", "name": "DateTime", "ofType": null } },
                  "isDeprecated": false,
                  "deprecationReason": null
                },
                {
                  "name": "oldNote",
                  "description": null,
                  "args": [],
                  "type": { "kind": "SCALAR", "name": "String", "ofType": null },
                  "isDeprecated": true,
                  "deprecationReason": "No longer supported"
                }
              ]
            },
            {
              "kind": "UNION",
              "name": "SearchHit",
              "description": null,
              "possibleTypes": [
                { "kind": "OBJECT", "name": "Order", "ofType": null }
              ]
            },
            {
              "kind": "OBJECT",
              "name": "Query",
              "description": null,
              "interfaces": [],
              "fields": [
                {
                  "name": "orders",
                  "description": null,
                  "args": [
                    {
                      "name": "filter",
                      "description": null,
                      "type": { "kind": "INPUT_OBJECT", "name": "OrderFilter", "ofType": null },
                      "defaultValue": null,
                      "isDeprecated": false,
                      "deprecationReason": null
                    }
                  ],
                  "type": {
                    "kind": "NON_NULL",
                    "name": null,
                    "ofType": {
                      "kind": "LIST",
                      "name": null,
                      "ofType": {
                        "kind": "NON_NULL",
                        "name": null,
                        "ofType": { "kind": "OBJECT", "name": "Order", "ofType": null }
                      }
                    }
                  },
                  "isDeprecated": false,
                  "deprecationReason": null
                },
                {
                  "name": "search",
                  "description": null,
                  "args": [],
                  "type": { "kind": "LIST", "name": null, "ofType": { "kind": "UNION", "name": "SearchHit", "ofType": null } },
                  "isDeprecated": false,
                  "deprecationReason": null
                }
              ]
            },
            { "kind": "OBJECT", "name": "__Schema", "description": "Meta", "fields": [] }
          ]
        }
      }
    }"#;

    #[test]
    fn parses_both_data_and_bare_schema_shapes() {
        let s1 =
            schema_from_introspection_json(SAMPLE_INTROSPECTION).expect("data.__schema parses");
        let parsed: serde_json::Value =
            serde_json::from_str(SAMPLE_INTROSPECTION).expect("valid json");
        let bare = serde_json::json!({ "__schema": parsed["data"]["__schema"] }).to_string();
        let s2 = schema_from_introspection_json(&bare).expect("bare __schema parses");

        let cfg = CodegenConfig::default();
        let ts1 = generate_with(&s1, &[], &[Plugin::Typescript], &cfg).expect("emit 1");
        let ts2 = generate_with(&s2, &[], &[Plugin::Typescript], &cfg).expect("emit 2");
        assert_eq!(ts1, ts2);
        assert!(ts1.contains("export type Order = Node & {"));
        assert!(ts1.contains("/** @deprecated No longer supported */"));
        assert!(ts1.contains("/** @deprecated Use ACTIVE */"));
        assert!(ts1.contains("limit?: Scalars['Int']['input'];"));
        assert!(ts1.contains("export type SearchHit = Order;"));
        assert!(!ts1.contains("__Schema"));
    }

    #[test]
    fn live_http_introspection_against_in_process_mock_server() {
        let listener = TcpListener::bind("127.0.0.1:0").expect("bind ephemeral port");
        let addr = listener.local_addr().expect("local addr");
        let expected_auth = "Bearer secret-token-123";

        let server = thread::spawn(move || {
            let (mut stream, _) = listener.accept().expect("accept connection");
            stream
                .set_read_timeout(Some(Duration::from_secs(5)))
                .expect("set read timeout");
            let mut raw = Vec::new();
            let mut chunk = [0u8; 4096];
            let header_end = loop {
                let n = stream.read(&mut chunk).expect("read request headers");
                assert!(n > 0, "unexpected EOF before HTTP headers");
                raw.extend_from_slice(&chunk[..n]);
                if let Some(pos) = raw.windows(4).position(|w| w == b"\r\n\r\n") {
                    break pos + 4;
                }
            };
            let headers_str = String::from_utf8_lossy(&raw[..header_end]).to_string();
            let content_length: usize = headers_str
                .lines()
                .find_map(|line| {
                    let (k, v) = line.split_once(':')?;
                    if k.trim().eq_ignore_ascii_case("content-length") {
                        v.trim().parse::<usize>().ok()
                    } else {
                        None
                    }
                })
                .unwrap_or(0);
            while raw.len() < header_end + content_length {
                let n = stream.read(&mut chunk).expect("read request body");
                if n == 0 {
                    break;
                }
                raw.extend_from_slice(&chunk[..n]);
            }
            let req = String::from_utf8_lossy(&raw).to_string();
            let req_lower = req.to_ascii_lowercase();

            assert!(req.starts_with("POST /graphql HTTP/1.1"));
            assert!(
                req_lower.contains(&format!(
                    "authorization: {}",
                    expected_auth.to_ascii_lowercase()
                )),
                "missing Authorization header in request:\n{req}"
            );
            assert!(
                req.contains("IntrospectionQuery") && req.contains("__schema"),
                "request body must contain IntrospectionQuery"
            );

            let body = SAMPLE_INTROSPECTION;
            let resp = format!(
                "HTTP/1.1 200 OK\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{}",
                body.len(),
                body
            );
            stream.write_all(resp.as_bytes()).expect("write response");
            stream.flush().expect("flush");
        });

        let url = format!("http://{addr}/graphql");
        let headers = vec![("Authorization".to_string(), expected_auth.to_string())];
        let schema = fetch_introspection_schema(&url, &headers).expect("live HTTP introspection");
        server.join().expect("server thread joined cleanly");

        let docs = parse_documents(&[Source::new(
            "ops.graphql",
            "query GetOrders($f: OrderFilter) { orders(filter: $f) { id status createdAt } }",
        )])
        .expect("parse docs");
        let ts = generate_with(
            &schema,
            &docs,
            &[Plugin::TypescriptOperations],
            &CodegenConfig::default(),
        )
        .expect("generate ops");
        assert!(ts.contains("export type GetOrdersQuery ="));
        assert!(ts.contains("export type OrderFilter ="));
    }

    #[test]
    fn rejects_invalid_introspection_payloads_without_panicking() {
        assert!(schema_from_introspection_json("{}").is_err());
        assert!(schema_from_introspection_json(r#"{"errors":[{"message":"forbidden"}]}"#).is_err());
        assert!(schema_from_introspection_json("not json").is_err());
    }

    #[test]
    fn bidirectional_sdl_introspection_roundtrip_is_byte_for_byte_identical() {
        let sdl = r#"
"""Public API Schema"""
schema {
  query: Query
  mutation: Mutation
}

directive @cacheControl(maxAge: Int = 60) repeatable on FIELD_DEFINITION | OBJECT

scalar DateTime @specifiedBy(url: "https://scalars.graphql.org/andimarek/date-time")

enum Role {
  ADMIN
  MEMBER
  LEGACY @deprecated(reason: "Use MEMBER")
}

interface Node {
  id: ID!
}

type User implements Node {
  id: ID!
  name: String!
  role: Role!
  createdAt: DateTime!
  oldBio: String @deprecated(reason: "Removed")
}

type Post implements Node {
  id: ID!
  title: String!
  author: User!
}

union SearchResult = User | Post

input LookupInput @oneOf {
  byId: ID
  byName: String
}

input FilterInput {
  role: Role = MEMBER
  limit: Int! = 20
}

type Query {
  user(lookup: LookupInput!): User
  users(filter: FilterInput): [User!]!
  search(q: String!): [SearchResult!]!
}

type Mutation {
  renameUser(id: ID!, name: String!): User!
}
"#;
        let ops = r#"
query GetDashboard($lookup: LookupInput!, $filter: FilterInput, $q: String!) {
  user(lookup: $lookup) {
    id
    name
    role
    createdAt
  }
  users(filter: $filter) {
    id
    name
  }
  search(q: $q) {
    __typename
    ... on User { id name }
    ... on Post { id title author { name } }
  }
}
"#;
        let schema_from_sdl = crate::build_schema(&[Source::new("schema.graphql", sdl)])
            .expect("build schema from sdl");
        let docs = parse_documents(&[Source::new("ops.graphql", ops)]).expect("parse ops");

        // 1. Emit full introspection JSON from SDL schema
        let intro_cfg = CodegenConfig {
            schema_description: Some(true),
            specified_by_url: Some(true),
            directive_is_repeatable: Some(true),
            ..Default::default()
        };
        let intro_json = crate::generate_with_output_path(
            &schema_from_sdl,
            &[],
            &[Plugin::Introspection],
            &intro_cfg,
            Some("introspection.json"),
        )
        .expect("emit introspection json");

        // 2. Reload schema from the emitted introspection JSON
        let schema_from_json =
            schema_from_introspection_json(&intro_json).expect("reload schema from introspection");

        // 3. Regenerate TS types + operations from both schemas and prove byte-for-byte identity
        let ts_cfg = CodegenConfig {
            scalars: [(
                "DateTime".to_string(),
                crate::ScalarMapping::Single("string".to_string()),
            )]
            .into_iter()
            .collect(),
            ..Default::default()
        };
        let ts_sdl = generate_with(&schema_from_sdl, &docs, &[Plugin::Typescript], &ts_cfg)
            .expect("ts from sdl");
        let ts_json = generate_with(&schema_from_json, &docs, &[Plugin::Typescript], &ts_cfg)
            .expect("ts from json");
        assert_eq!(
            ts_sdl, ts_json,
            "TS types must be byte-for-byte identical after round-trip"
        );

        let ops_sdl = generate_with(
            &schema_from_sdl,
            &docs,
            &[Plugin::TypescriptOperations],
            &ts_cfg,
        )
        .expect("ops from sdl");
        let ops_json = generate_with(
            &schema_from_json,
            &docs,
            &[Plugin::TypescriptOperations],
            &ts_cfg,
        )
        .expect("ops from json");
        assert_eq!(
            ops_sdl, ops_json,
            "TS operations must be byte-for-byte identical after round-trip"
        );

        // 4. Re-emit introspection JSON from reloaded schema -> byte-for-byte identical!
        let intro_json_2 = crate::generate_with_output_path(
            &schema_from_json,
            &[],
            &[Plugin::Introspection],
            &intro_cfg,
            Some("introspection.json"),
        )
        .expect("re-emit introspection json");
        assert_eq!(
            intro_json, intro_json_2,
            "Introspection JSON must be idempotent across double round-trip"
        );

        // 5. Reject non-.json output paths
        let err = crate::generate_with_output_path(
            &schema_from_sdl,
            &[],
            &[Plugin::Introspection],
            &intro_cfg,
            Some("introspection.ts"),
        )
        .expect_err("non-.json output must be rejected");
        assert!(err.to_string().contains(".json"));
    }
}
