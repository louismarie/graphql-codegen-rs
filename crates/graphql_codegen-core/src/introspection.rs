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
    Argument, Definition, Directive, Document, EnumTypeDefinition, EnumValueDefinition,
    FieldDefinition, InputObjectTypeDefinition, InputValueDefinition, ObjectTypeDefinition,
    OperationKind, ScalarTypeDefinition, SchemaDefinition, Type, TypeDefinition,
    UnionTypeDefinition, Value,
};
use crate::parser::{parse_value, MAX_DEPTH};
use crate::schema::Schema;
use crate::CodegenError;
use serde::Deserialize;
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
            "SCALAR" => TypeDefinition::Scalar(ScalarTypeDefinition {
                // Upstream `buildClientSchema` leaves `astNode` undefined on scalars so the
                // `typescript` plugin does not emit JSDoc comments inside `export type Scalars`.
                description: None,
                name: t.name.clone(),
                directives: Vec::new(),
                span: crate::ast::Span::default(),
            }),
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
}
