//! Clean-room Rust emitter matching `@graphql-codegen/typescript-apollo-client-helpers@5.0.0`.
//!
//! Emits Apollo Client 3+ strongly-typed cache `TypePolicies`:
//! - `<Type>KeySpecifier`
//! - `<Type>FieldPolicy`
//! - `StrictTypedTypePolicies`
//! - `TypedTypePolicies`
//!
//! Supports `useTypeImports`, `requireKeyFields`, and `requirePoliciesForAllTypes`, plus
//! upstream `.ts`/`.tsx` output extension validation.

use crate::config::CodegenConfig;
use crate::schema::{Schema, TypeDef};
use crate::{CodegenError, PluginOutput};
use std::path::Path;

/// Emits `@graphql-codegen/typescript-apollo-client-helpers` output for the provided schema.
pub fn apollo_client_helpers_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    if let Some(path) = output_path {
        let ext = Path::new(path).extension().and_then(|e| e.to_str());
        if !matches!(ext, Some("ts" | "tsx")) {
            return Err(CodegenError::Config(
                "Plugin \"apollo-client-helpers\" requires extension to be \".ts\" or \".tsx\"!"
                    .into(),
            ));
        }
    }

    let mut per_type_policies: Vec<String> = Vec::new();
    let mut typed_type_policies: Vec<(&str, String)> = Vec::new();
    let key_fields_opt = if cfg.require_key_fields { "" } else { "?" };

    for named in &schema.types {
        if named.name.starts_with("__") {
            continue;
        }
        let obj = match &named.def {
            TypeDef::Object(o) | TypeDef::Interface(o) => o,
            _ => continue,
        };
        let type_name = named.name.as_str();
        let field_names: Vec<&str> = obj
            .fields
            .iter()
            .map(|f| f.name.as_str())
            .filter(|f| !f.starts_with("__"))
            .collect();

        let key_specifier_name = format!("{type_name}KeySpecifier");
        let field_policy_name = format!("{type_name}FieldPolicy");

        let quoted_fields = field_names
            .iter()
            .map(|f| format!("'{f}'"))
            .collect::<Vec<_>>()
            .join(" | ");
        per_type_policies.push(format!(
            "export type {key_specifier_name} = ({quoted_fields} | {key_specifier_name})[];"
        ));

        let field_policy_entries = field_names
            .iter()
            .map(|field_name| format!("\t{field_name}?: FieldPolicy<any> | FieldReadFunction<any>"))
            .collect::<Vec<_>>()
            .join(",\n");
        per_type_policies.push(format!(
            "export type {field_policy_name} = {{\n{field_policy_entries}\n}};"
        ));

        let policy_body = format!(
            "Omit<TypePolicy, \"fields\" | \"keyFields\"> & {{\n\t\tkeyFields{key_fields_opt}: false | {key_specifier_name} | (() => undefined | {key_specifier_name}),\n\t\tfields?: {field_policy_name},\n\t}}"
        );
        typed_type_policies.push((type_name, policy_body));
    }

    let root_types: [Option<&str>; 3] = [
        schema.query_type.as_deref(),
        schema.mutation_type.as_deref(),
        schema.subscription_type.as_deref(),
    ];

    let root_entries = typed_type_policies
        .iter()
        .map(|(type_name, body)| {
            let is_root = root_types.contains(&Some(*type_name));
            let non_optional = cfg.require_policies_for_all_types && !is_root;
            let opt = if non_optional { "" } else { "?" };
            format!("\n\t{type_name}{opt}: {body}")
        })
        .collect::<Vec<_>>()
        .join(",");

    let root_content = format!(
        "export type StrictTypedTypePolicies = {{{root_entries}\n}};\nexport type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;"
    );

    per_type_policies.push(root_content);

    let import_line = format!(
        "import {}{{ FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy }} from '@apollo/client/cache';",
        if cfg.use_type_imports { "type " } else { "" }
    );

    Ok(PluginOutput {
        prepend: vec![import_line],
        content: per_type_policies.join("\n"),
        append: Vec::new(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{build_schema, Source};

    #[test]
    fn emits_default_type_policies_in_sorted_order() {
        let schema = build_schema(&[Source::new(
            "schema.graphql",
            r#"
            interface Node { id: ID! }
            type User implements Node { id: ID!, email: String! }
            enum Role { ADMIN }
            union Search = User
            input UserInput { email: String! }
            type Query { user(id: ID!): User }
            "#,
        )])
        .expect("schema");
        let out =
            apollo_client_helpers_plugin(&schema, &CodegenConfig::default(), Some("helpers.ts"))
                .expect("emit");
        assert_eq!(
            out.prepend,
            vec!["import { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';"]
        );
        assert!(out
            .content
            .contains("export type NodeKeySpecifier = ('id' | NodeKeySpecifier)[];"));
        assert!(out
            .content
            .contains("export type UserKeySpecifier = ('email' | 'id' | UserKeySpecifier)[];"));
        assert!(out
            .content
            .contains("\tNode?: Omit<TypePolicy, \"fields\" | \"keyFields\">"));
        assert!(out.content.contains(
            "\t\tkeyFields?: false | UserKeySpecifier | (() => undefined | UserKeySpecifier),"
        ));
        assert!(out
            .content
            .contains("export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;"));
        assert!(!out.content.contains("RoleKeySpecifier"));
        assert!(!out.content.contains("SearchKeySpecifier"));
        assert!(!out.content.contains("UserInputKeySpecifier"));
    }

    #[test]
    fn respects_require_key_fields_require_policies_and_type_imports() {
        let schema = build_schema(&[Source::new(
            "schema.graphql",
            r#"
            schema { query: RootQuery, mutation: RootMutation }
            type RootQuery { item: Item }
            type RootMutation { save: Item }
            type Item { id: ID! }
            "#,
        )])
        .expect("schema");
        let cfg = CodegenConfig {
            use_type_imports: true,
            require_key_fields: true,
            require_policies_for_all_types: true,
            ..CodegenConfig::default()
        };
        let out = apollo_client_helpers_plugin(&schema, &cfg, Some("helpers.tsx")).expect("emit");
        assert_eq!(
            out.prepend,
            vec!["import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';"]
        );
        assert!(out.content.contains("\n\tItem: Omit<TypePolicy"));
        assert!(out.content.contains("\n\tRootQuery?: Omit<TypePolicy"));
        assert!(out.content.contains("\n\tRootMutation?: Omit<TypePolicy"));
        assert!(out.content.contains(
            "\t\tkeyFields: false | ItemKeySpecifier | (() => undefined | ItemKeySpecifier),"
        ));
    }

    #[test]
    fn rejects_non_ts_output_extension() {
        let schema = build_schema(&[Source::new("schema.graphql", "type Query { ok: Boolean }")])
            .expect("schema");
        let err =
            apollo_client_helpers_plugin(&schema, &CodegenConfig::default(), Some("helpers.js"))
                .expect_err("must reject .js");
        assert!(err.to_string().contains(
            "Plugin \"apollo-client-helpers\" requires extension to be \".ts\" or \".tsx\"!"
        ));
    }
}
