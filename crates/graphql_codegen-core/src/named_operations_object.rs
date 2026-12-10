//! Clean-room Rust emitter matching `@graphql-codegen/named-operations-object@5.0.0`.
//!
//! Emits a strongly-typed runtime map of GraphQL operation and fragment names:
//! ```ts
//! export const namedOperations = {
//!   Query: {
//!     GetUser: 'GetUser'
//!   },
//!   Mutation: {
//!     UpdateUser: 'UpdateUser'
//!   },
//!   Subscription: {
//!     OnUserUpdated: 'OnUserUpdated'
//!   },
//!   Fragment: {
//!     UserFields: 'UserFields'
//!   }
//! }
//! ```
//! Supports `identifierName`, `useConsts`, and `throwOnDuplicate`.

use crate::ast::{Definition, Document, OperationKind};
use crate::config::CodegenConfig;
use crate::{CodegenError, PluginOutput};
use std::collections::HashSet;

#[derive(Default)]
struct OrderedNameSet {
    seen: HashSet<String>,
    order: Vec<String>,
}

impl OrderedNameSet {
    fn contains(&self, name: &str) -> bool {
        self.seen.contains(name)
    }

    fn insert(&mut self, name: String) -> bool {
        if self.seen.insert(name.clone()) {
            self.order.push(name);
            true
        } else {
            false
        }
    }

    fn is_empty(&self) -> bool {
        self.order.is_empty()
    }
}

/// Emits `@graphql-codegen/named-operations-object` output for the provided parsed documents.
pub fn named_operations_object_plugin(
    documents: &[Document],
    cfg: &CodegenConfig,
) -> Result<PluginOutput, CodegenError> {
    let identifier_name = cfg
        .identifier_name
        .as_deref()
        .filter(|s| !s.is_empty())
        .unwrap_or("namedOperations");

    let mut queries = OrderedNameSet::default();
    let mut mutations = OrderedNameSet::default();
    let mut subscriptions = OrderedNameSet::default();
    let mut fragments = OrderedNameSet::default();
    let mut duplicate_operation_names: Vec<String> = Vec::new();

    for doc in documents {
        for def in &doc.definitions {
            match def {
                Definition::Operation(op) => {
                    if let Some(name) = op.name.as_deref().filter(|s| !s.is_empty()) {
                        let bucket = match op.kind {
                            OperationKind::Query => &mut queries,
                            OperationKind::Mutation => &mut mutations,
                            OperationKind::Subscription => &mut subscriptions,
                        };
                        if bucket.contains(name) {
                            duplicate_operation_names.push(name.to_string());
                        } else {
                            bucket.insert(name.to_string());
                        }
                    }
                }
                Definition::Fragment(frag) if !frag.name.is_empty() => {
                    fragments.insert(frag.name.clone());
                }
                _ => {}
            }
        }
    }

    if cfg.throw_on_duplicate && !duplicate_operation_names.is_empty() {
        return Err(CodegenError::Validation(format!(
            "Duplicated operation name(s): {}",
            duplicate_operation_names.join(", ")
        )));
    }

    let const_suffix = if cfg.use_consts { " as const" } else { "" };
    let sections: [(&str, &OrderedNameSet); 4] = [
        ("Query", &queries),
        ("Mutation", &mutations),
        ("Subscription", &subscriptions),
        ("Fragment", &fragments),
    ];

    let mut object_items: Vec<String> = Vec::new();
    for (root_field_name, names) in sections {
        if names.is_empty() {
            continue;
        }
        let entries: Vec<String> = names
            .order
            .iter()
            .map(|name| format!("    {name}: '{name}'{const_suffix}"))
            .collect();
        object_items.push(format!(
            "  {root_field_name}: {{\n{}\n  }}",
            entries.join(",\n")
        ));
    }

    if object_items.is_empty() {
        return Ok(PluginOutput::default());
    }

    let content = format!(
        "export const {identifier_name} = {{\n{}\n}}",
        object_items.join(",\n")
    );
    Ok(PluginOutput {
        prepend: Vec::new(),
        content,
        append: Vec::new(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::parser::parse_document;

    #[test]
    fn emits_all_operation_kinds_and_fragments_in_order() {
        let doc = parse_document(
            r#"
            fragment UserCard on User { id name }
            query GetUser { user { ...UserCard } }
            query ListUsers { users { id } }
            mutation CreateUser { createUser { id } }
            subscription OnUserCreated { userCreated { id } }
            query { __typename }
            "#,
        )
        .expect("parse");
        let out = named_operations_object_plugin(&[doc], &CodegenConfig::default()).expect("emit");
        assert_eq!(
            out.content,
            "export const namedOperations = {\n  Query: {\n    GetUser: 'GetUser',\n    ListUsers: 'ListUsers'\n  },\n  Mutation: {\n    CreateUser: 'CreateUser'\n  },\n  Subscription: {\n    OnUserCreated: 'OnUserCreated'\n  },\n  Fragment: {\n    UserCard: 'UserCard'\n  }\n}"
        );
    }

    #[test]
    fn supports_identifier_name_and_use_consts() {
        let doc =
            parse_document("query Ping { ping }\nfragment F on Query { ping }").expect("parse");
        let cfg = CodegenConfig {
            identifier_name: Some("OperationsMap".to_string()),
            use_consts: true,
            ..CodegenConfig::default()
        };
        let out = named_operations_object_plugin(&[doc], &cfg).expect("emit");
        assert_eq!(
            out.content,
            "export const OperationsMap = {\n  Query: {\n    Ping: 'Ping' as const\n  },\n  Fragment: {\n    F: 'F' as const\n  }\n}"
        );
    }

    #[test]
    fn empty_identifier_name_falls_back_to_default() {
        let doc = parse_document("query Ping { ping }").expect("parse");
        let cfg = CodegenConfig {
            identifier_name: Some(String::new()),
            ..CodegenConfig::default()
        };
        let out = named_operations_object_plugin(&[doc], &cfg).expect("emit");
        assert!(out.content.starts_with("export const namedOperations = {"));
    }

    #[test]
    fn throw_on_duplicate_rejects_duplicate_operations_only() {
        let d1 = parse_document("query Same { ping }\nfragment Shared on Query { ping }")
            .expect("parse");
        let d2 = parse_document("query Same { ping }\nfragment Shared on Query { ping }")
            .expect("parse");
        let ok_out =
            named_operations_object_plugin(&[d1.clone(), d2.clone()], &CodegenConfig::default())
                .expect("dedupes when throwOnDuplicate is false");
        assert!(ok_out.content.contains("Same: 'Same'"));

        let strict_cfg = CodegenConfig {
            throw_on_duplicate: true,
            ..CodegenConfig::default()
        };
        let err = named_operations_object_plugin(&[d1, d2], &strict_cfg)
            .expect_err("must reject duplicate operation");
        assert!(err
            .to_string()
            .contains("Duplicated operation name(s): Same"));
    }

    #[test]
    fn empty_or_anonymous_documents_produce_empty_output() {
        let doc = parse_document("{ ping }").expect("parse");
        let out = named_operations_object_plugin(&[doc], &CodegenConfig::default()).expect("emit");
        assert!(out.content.is_empty());
        assert!(out.prepend.is_empty());
        assert!(out.append.is_empty());
    }
}
