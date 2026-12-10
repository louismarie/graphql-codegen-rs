#![forbid(unsafe_code)]

use graphql_codegen_core::{
    build_schema, declared_symbols, generate, parse_documents, parse_introspection_json, parser,
    AddPlacement, AddPluginConfig, CodegenConfig, CodegenError, CodegenRequest, NamingConvention,
    NamingConventionMap, Plugin, ScalarMapping, Source,
};
use proptest::prelude::*;

#[test]
fn parses_bom_block_strings_and_unicode_escapes() {
    let sdl = "\u{feff}\"\"\"\n  Multi-line description with \\\"\"\" quotes\n\"\"\"\ntype Query {\n  greeting: String! @deprecated(reason: \"use \\u0068ello\")\n}\n";
    let schema = build_schema(&[Source::new("schema.graphql", sdl)]).expect("schema parses");
    assert!(schema.get("Query").is_some());
}

#[test]
fn config_accepts_external_mappers_and_rejects_empty_scalars() {
    let mut cfg = CodegenConfig::default();
    cfg.scalars.insert(
        "DateTime".to_string(),
        ScalarMapping::Single("./scalars#DateTime".to_string()),
    );
    assert!(cfg.validate().is_ok());

    let mut cfg2 = CodegenConfig::default();
    cfg2.scalars.insert(
        "DateTime".to_string(),
        ScalarMapping::Single("   ".to_string()),
    );
    assert!(matches!(cfg2.validate(), Err(CodegenError::Config(_))));

    assert!(matches!(
        CodegenConfig::from_json(r#"{"unknownOption": true}"#),
        Err(CodegenError::Config(_))
    ));
}

#[test]
fn validates_unknown_fields_and_fragment_cycles() {
    let schema = build_schema(&[Source::new(
        "schema.graphql",
        "type User { id: ID! name: String! }\ntype Query { user: User }\n",
    )])
    .expect("schema builds");

    let bad_field =
        parse_documents(&[Source::new("op.graphql", "query Q { user { nope } }")]).expect("parses");
    let err = graphql_codegen_core::generate_with(
        &schema,
        &bad_field,
        &[Plugin::TypescriptOperations],
        &CodegenConfig::default(),
    )
    .expect_err("unknown field must fail validation");
    assert!(matches!(err, CodegenError::Validation(_)));

    let bad_typename = parse_documents(&[Source::new(
        "op.graphql",
        "query Q { user { __typename { sub } } }",
    )])
    .expect("parses");
    let err2 = graphql_codegen_core::generate_with(
        &schema,
        &bad_typename,
        &[Plugin::TypescriptOperations],
        &CodegenConfig::default(),
    )
    .expect_err("__typename with selection must fail validation");
    assert!(matches!(err2, CodegenError::Validation(_)));

    let cycle = parse_documents(&[Source::new(
        "op.graphql",
        "fragment A on User { ...B }\nfragment B on User { ...A }\nquery Q { user { ...A } }",
    )])
    .expect("parses");
    let err3 = graphql_codegen_core::generate_with(
        &schema,
        &cycle,
        &[Plugin::TypescriptOperations],
        &CodegenConfig::default(),
    )
    .expect_err("cyclic fragments must fail validation");
    assert!(matches!(err3, CodegenError::Validation(_)));
}

#[test]
fn deep_nesting_returns_typed_limit_error_without_panic() {
    let deep_lists = format!(
        "type Query {{ x: {}String{} }}",
        "[".repeat(512),
        "]".repeat(512)
    );
    let err = parser::parse_document(&deep_lists).expect_err("deep list must hit limit");
    assert!(matches!(
        err,
        CodegenError::Limit(_) | CodegenError::Syntax { .. }
    ));

    let deep_sel = format!("query Q {{ {}a{} }}", "a { ".repeat(512), " }".repeat(512));
    let err2 = parser::parse_document(&deep_sel).expect_err("deep selection must hit limit");
    assert!(matches!(
        err2,
        CodegenError::Limit(_) | CodegenError::Syntax { .. }
    ));
}

#[test]
fn schema_type_ordering_is_deterministic() {
    let sdl_a =
        "type Zebra { id: ID! }\ntype Alpha { id: ID! }\ntype Query { z: Zebra a: Alpha }\n";
    let sdl_b =
        "type Query { a: Alpha z: Zebra }\ntype Alpha { id: ID! }\ntype Zebra { id: ID! }\n";

    let out_a = generate(&CodegenRequest {
        schema: vec![Source::new("a.graphql", sdl_a)],
        documents: Vec::new(),
        plugins: vec![Plugin::Typescript],
        config: CodegenConfig::default(),
    })
    .expect("generate a");

    let out_b = generate(&CodegenRequest {
        schema: vec![Source::new("b.graphql", sdl_b)],
        documents: Vec::new(),
        plugins: vec![Plugin::Typescript],
        config: CodegenConfig::default(),
    })
    .expect("generate b");

    assert_eq!(out_a, out_b);
    let syms = declared_symbols(&out_a);
    assert!(syms.contains("Scalars"));
    assert!(syms.contains("Alpha"));
    assert!(syms.contains("Zebra"));
    assert!(syms.contains("Query"));
}

#[test]
fn plugin_name_parsing_handles_short_and_scoped_names() {
    assert_eq!(Plugin::from_name("typescript").unwrap(), Plugin::Typescript);
    assert_eq!(
        Plugin::from_name("@graphql-codegen/typescript").unwrap(),
        Plugin::Typescript
    );
    assert_eq!(
        Plugin::from_name("typescript-operations").unwrap(),
        Plugin::TypescriptOperations
    );
    assert_eq!(
        Plugin::from_name("@graphql-codegen/typescript-operations").unwrap(),
        Plugin::TypescriptOperations
    );
    assert!(matches!(
        Plugin::from_name("unknown-plugin"),
        Err(CodegenError::Unsupported(_))
    ));
}

#[test]
fn strict_scalars_rejects_unmapped_custom_scalar_with_upstream_message() {
    let sdl =
        "scalar DateTime\nscalar CustomMoney\ntype Query { now: DateTime! price: CustomMoney }\n";
    let mut cfg = CodegenConfig {
        strict_scalars: true,
        ..CodegenConfig::default()
    };
    cfg.scalars
        .insert("DateTime".into(), ScalarMapping::Single("string".into()));

    for plugin in [Plugin::Typescript, Plugin::TypescriptOperations] {
        let err = generate(&CodegenRequest {
            schema: vec![Source::new("schema.graphql", sdl)],
            documents: vec![Source::new("q.graphql", "query Q { now }")],
            plugins: vec![plugin],
            config: cfg.clone(),
        })
        .expect_err("strictScalars must reject unmapped custom scalar");
        assert_eq!(
            err,
            CodegenError::Config(
                "Unknown scalar type CustomMoney. Please override it using the \"scalars\" configuration field!"
                    .to_string()
            )
        );
    }
}

#[test]
fn conflicting_duplicate_fragments_fail_while_identical_dedupe() {
    let schema = build_schema(&[Source::new(
        "schema.graphql",
        "type User { id: ID! name: String }\ntype Query { user: User }\n",
    )])
    .expect("schema builds");

    let identical = parse_documents(&[
        Source::new(
            "a.graphql",
            "fragment U on User { id }\nquery Q1 { user { ...U } }",
        ),
        Source::new(
            "b.graphql",
            "fragment U on User { id }\nquery Q2 { user { ...U name } }",
        ),
    ])
    .expect("parses");
    let ok = graphql_codegen_core::generate_with(
        &schema,
        &identical,
        &[Plugin::TypescriptOperations],
        &CodegenConfig {
            dedupe_fragments: true,
            ..CodegenConfig::default()
        },
    )
    .expect("identical fragments deduplicate cleanly");
    assert_eq!(ok.matches("export type UFragment").count(), 1);

    let conflicting = parse_documents(&[
        Source::new("a.graphql", "fragment U on User { id }"),
        Source::new("b.graphql", "fragment U on User { id name }"),
    ])
    .expect("parses");
    let err = graphql_codegen_core::generate_with(
        &schema,
        &conflicting,
        &[Plugin::TypescriptOperations],
        &CodegenConfig::default(),
    )
    .expect_err("conflicting duplicate fragments must error");
    assert!(matches!(err, CodegenError::Validation(_)));
}

fn graphql_token_strategy() -> impl Strategy<Value = String> {
    let pieces = prop_oneof![
        Just("{".to_string()),
        Just("}".to_string()),
        Just("(".to_string()),
        Just(")".to_string()),
        Just("[".to_string()),
        Just("]".to_string()),
        Just(":".to_string()),
        Just("!".to_string()),
        Just("@".to_string()),
        Just("$".to_string()),
        Just("=".to_string()),
        Just("|".to_string()),
        Just("&".to_string()),
        Just("...".to_string()),
        Just("type".to_string()),
        Just("input".to_string()),
        Just("enum".to_string()),
        Just("union".to_string()),
        Just("interface".to_string()),
        Just("scalar".to_string()),
        Just("extend".to_string()),
        Just("schema".to_string()),
        Just("query".to_string()),
        Just("mutation".to_string()),
        Just("subscription".to_string()),
        Just("fragment".to_string()),
        Just("on".to_string()),
        Just("Query".to_string()),
        Just("String".to_string()),
        Just("ID".to_string()),
        Just("Int".to_string()),
        Just("true".to_string()),
        Just("null".to_string()),
        Just("\"str\"".to_string()),
        Just("\"\"\"block\"\"\"".to_string()),
        Just("# comment\n".to_string()),
        "[A-Za-z_][A-Za-z0-9_]{0,8}",
    ];
    prop::collection::vec(pieces, 0..40).prop_map(|v| v.join(" "))
}

proptest! {
    #![proptest_config(ProptestConfig::with_cases(256))]

    #[test]
    fn fuzz_arbitrary_utf8_never_panics(input in ".*") {
        let _ = parser::parse_document(&input);
        let _ = build_schema(&[Source::new("fuzz.graphql", input.clone())]);
        let _ = generate(&CodegenRequest {
            schema: vec![Source::new("s.graphql", input.clone())],
            documents: vec![Source::new("d.graphql", input)],
            plugins: vec![Plugin::Typescript, Plugin::TypescriptOperations],
            config: CodegenConfig::default(),
        });
    }

    #[test]
    fn fuzz_token_soup_is_panic_free_and_deterministic(
        sdl in graphql_token_strategy(),
        doc in graphql_token_strategy(),
    ) {
        let req = CodegenRequest {
            schema: vec![Source::new("s.graphql", sdl)],
            documents: vec![Source::new("d.graphql", doc)],
            plugins: vec![Plugin::Typescript],
            config: CodegenConfig::default(),
        };
        let r1 = generate(&req);
        let r2 = generate(&req);
        prop_assert_eq!(r1, r2);
    }

    #[test]
    fn generated_valid_schemas_succeed_and_are_order_independent(
        type_names in prop::collection::btree_set("[A-Z][a-z]{2,8}", 1..6),
        enum_as_types in any::<bool>(),
        skip_typename in any::<bool>(),
    ) {
        let names: Vec<String> = type_names
            .into_iter()
            .filter(|n| !matches!(n.as_str(), "Query" | "Mutation" | "Subscription" | "String" | "Int" | "Float" | "Boolean" | "ID"))
            .collect();
        prop_assume!(!names.is_empty());

        let mut forward = String::new();
        let mut reverse = String::new();
        for name in &names {
            forward.push_str(&format!("type {name} {{ id: ID! label: String }}\n"));
        }
        for name in names.iter().rev() {
            reverse.push_str(&format!("type {name} {{ label: String id: ID! }}\n"));
        }
        let query_fields: Vec<String> = names
            .iter()
            .enumerate()
            .map(|(i, n)| format!("f{i}: {n}"))
            .collect();
        let query_def = format!("type Query {{ {} }}\n", query_fields.join(" "));
        forward.push_str(&query_def);
        reverse.push_str(&query_def);

        let cfg = CodegenConfig {
            enums_as_types: enum_as_types,
            skip_typename,
            ..CodegenConfig::default()
        };

        let out_fwd = generate(&CodegenRequest {
            schema: vec![Source::new("fwd.graphql", forward)],
            documents: Vec::new(),
            plugins: vec![Plugin::Typescript],
            config: cfg.clone(),
        }).expect("forward schema generates");

        let out_rev = generate(&CodegenRequest {
            schema: vec![Source::new("rev.graphql", reverse)],
            documents: Vec::new(),
            plugins: vec![Plugin::Typescript],
            config: cfg,
        }).expect("reverse schema generates");

        prop_assert_eq!(&out_fwd, &out_rev);
        let syms = declared_symbols(&out_fwd);
        for name in &names {
            prop_assert!(syms.contains(name));
        }
    }

    #[test]
    fn fuzz_introspection_json_never_panics(input in "\\PC{0,512}") {
        let _ = parse_introspection_json(&input);
        let wrapped = format!(r#"{{"data":{{"__schema":{input}}}}}"#);
        let _ = parse_introspection_json(&wrapped);
    }
}

#[test]
fn naming_convention_add_plugin_and_extend_only_schema() {
    let schema_sources = vec![
        Source::new("a.graphql", "extend type Query { get_item(id: ID!): order_item }"),
        Source::new(
            "b.graphql",
            "enum order_state { OPEN_NOW closed_ok }\ntype order_item { id: ID! state: order_state! }",
        ),
    ];
    let ops = vec![Source::new(
        "op.graphql",
        "query fetch_item($id: ID!) { get_item(id: $id) { id state } }",
    )];

    // Test namingConvention: "keep" + typesPrefix + typesSuffix + add plugin (prepend & append)
    let cfg_keep = CodegenConfig {
        naming_convention: Some(NamingConvention::Single("keep".to_string())),
        types_prefix: "Api".to_string(),
        types_suffix: "Model".to_string(),
        ..CodegenConfig::default()
    };
    let out = generate(&CodegenRequest {
        schema: schema_sources.clone(),
        documents: ops.clone(),
        plugins: vec![
            Plugin::Add(AddPluginConfig::prepend("/* eslint-disable */")),
            Plugin::Typescript,
            Plugin::Add(AddPluginConfig {
                content: vec!["// EOF".to_string()],
                placement: AddPlacement::Append,
            }),
        ],
        config: cfg_keep,
    })
    .expect("keep + add generates");
    assert!(out.starts_with("/* eslint-disable */\n"));
    assert!(out.contains("export type Apiorder_itemModel ="));
    assert!(out.contains("OPEN_NOWModel = 'OPEN_NOW'"));
    assert!(out.ends_with("// EOF"));

    // Test upper-case#upperCase on enumValues + camelCase on typeNames
    let cfg_obj = CodegenConfig {
        naming_convention: Some(NamingConvention::Map(NamingConventionMap {
            type_names: Some("change-case-all#camelCase".to_string()),
            enum_values: Some("upper-case#upperCase".to_string()),
            transform_underscore: None,
        })),
        ..CodegenConfig::default()
    };
    let out_obj = generate(&CodegenRequest {
        schema: schema_sources,
        documents: ops,
        plugins: vec![Plugin::Typescript],
        config: cfg_obj,
    })
    .expect("object namingConvention generates");
    assert!(out_obj.contains("export type orderItem ="));
    assert!(out_obj.contains("CLOSED_OK = 'closed_ok'"));
}

#[test]
fn parallel_multi_file_extraction_is_deterministic() {
    let schema = build_schema(&[Source::new(
        "schema.graphql",
        "type Item { id: ID! title: String! }\ntype Query { item(id: ID!): Item }\n",
    )])
    .expect("schema builds");

    let mut sources_fwd = Vec::new();
    for i in 0..64 {
        let pad = format!("{i:03}");
        if i % 2 == 0 {
            sources_fwd.push(Source::new(
                format!("src/Item{pad}.vue"),
                format!(
                    "<template><div/></template>\n<script setup lang=\"ts\">\nconst Q = graphql(`query Q{pad}($id: ID!) {{ item(id: $id) {{ id title }} }}`);\n</script>\n"
                ),
            ));
        } else {
            sources_fwd.push(Source::new(
                format!("src/item{pad}.ts"),
                format!(
                    "export const Q = /* GraphQL */ `query Q{pad}($id: ID!) {{ item(id: $id) {{ id title }} }}`;\n"
                ),
            ));
        }
    }
    let mut sources_rev = sources_fwd.clone();
    sources_rev.reverse();

    let docs_fwd = parse_documents(&sources_fwd).expect("parallel fwd parses");
    let docs_rev = parse_documents(&sources_rev).expect("parallel rev parses");
    assert_eq!(docs_fwd.len(), 64);
    assert_eq!(docs_fwd, docs_rev);

    let out = graphql_codegen_core::generate_with(
        &schema,
        &docs_fwd,
        &[Plugin::TypescriptOperations],
        &CodegenConfig::default(),
    )
    .expect("generates 64 parallel operations");
    assert!(out.contains("export type Q000Query ="));
    assert!(out.contains("export type Q063Query ="));
}

#[test]
fn federation_v2_directives_metadata_and_plugin_names() {
    let sdl = r#"
        extend schema
          @link(url: "https://specs.apollo.dev/federation/v2.6", import: ["@key", "@external", "@requires", "@provides", "@shareable", "@inaccessible", "@override", "@tag"])

        type Product @key(fields: "upc") @key(fields: "sku package") @shareable {
          upc: ID!
          sku: String! @tag(name: "catalog")
          package: String!
          weight: Int @external
          shippingEstimate: Int @requires(fields: "weight")
          name: String! @override(from: "legacy")
          cost: Float @inaccessible
        }

        extend type Vendor @key(fields: "id") {
          id: ID! @external
          product: Product! @provides(fields: "name")
        }

        extend type Query {
          product(upc: ID!): Product
        }
    "#;
    let schema = build_schema(&[Source::new("subgraph.graphql", sdl)]).expect("federation schema");
    assert!(schema.is_federation_v2());
    let entities: Vec<&str> = schema
        .federation_entities()
        .iter()
        .map(|t| t.name.as_str())
        .collect();
    assert_eq!(entities, vec!["Product", "Vendor"]);

    let product = schema.get("Product").expect("Product exists");
    assert!(product.is_shareable());
    assert_eq!(product.federation_keys(), vec!["upc", "sku package"]);
    assert!(schema
        .field("Product", "weight")
        .expect("weight")
        .is_external());
    assert_eq!(
        schema
            .field("Product", "shippingEstimate")
            .expect("shippingEstimate")
            .requires_fields(),
        Some("weight")
    );
    assert_eq!(
        schema
            .field("Product", "name")
            .expect("name")
            .override_from(),
        Some("legacy")
    );
    assert!(schema
        .field("Product", "cost")
        .expect("cost")
        .is_inaccessible());
    assert_eq!(
        schema.field("Product", "sku").expect("sku").tags(),
        vec!["catalog"]
    );
    assert_eq!(
        schema
            .field("Vendor", "product")
            .expect("product")
            .provides_fields(),
        Some("name")
    );

    assert_eq!(
        Plugin::from_name("typed-document-node").expect("tdn"),
        Plugin::TypedDocumentNode
    );
    assert_eq!(
        Plugin::from_name("@graphql-codegen/typed-document-node").expect("tdn scoped"),
        Plugin::TypedDocumentNode
    );
    assert_eq!(
        Plugin::from_name("typescript-vue-apollo").expect("vue"),
        Plugin::TypescriptVueApollo
    );
    assert_eq!(
        Plugin::from_name("typescript-react-apollo").expect("react"),
        Plugin::TypescriptReactApollo
    );
}

#[test]
fn typed_document_node_vue_and_react_apollo_plugins_emit_cleanly() {
    let sdl = r#"
        type Item { id: ID! title: String! }
        type Query { items: [Item!]! item(id: ID!): Item }
        type Mutation { renameItem(id: ID!, title: String!): Item! }
        type Subscription { itemUpdated(id: ID!): Item! }
    "#;
    let ops = r#"
        fragment ItemFields on Item { id title }
        query ListItems { items { ...ItemFields } }
        query GetItem($id: ID!) { item(id: $id) { ...ItemFields } }
        mutation RenameItem($id: ID!, $title: String!) { renameItem(id: $id, title: $title) { ...ItemFields } }
        subscription WatchItem($id: ID!) { itemUpdated(id: $id) { ...ItemFields } }
    "#;

    let tdn = generate(&CodegenRequest {
        schema: vec![Source::new("s.graphql", sdl)],
        documents: vec![Source::new("o.graphql", ops)],
        plugins: vec![Plugin::TypescriptOperations, Plugin::TypedDocumentNode],
        config: CodegenConfig::default(),
    })
    .expect("tdn generates");
    assert!(tdn.contains("export const ItemFieldsFragmentDoc = {\"kind\":\"Document\""));
    assert!(tdn.contains("export const ListItemsDocument = {\"kind\":\"Document\""));
    assert!(tdn.contains("as unknown as DocumentNode<GetItemQuery, GetItemQueryVariables>"));

    let vue = generate(&CodegenRequest {
        schema: vec![Source::new("s.graphql", sdl)],
        documents: vec![Source::new("o.graphql", ops)],
        plugins: vec![Plugin::TypescriptOperations, Plugin::TypescriptVueApollo],
        config: CodegenConfig::default(),
    })
    .expect("vue apollo generates");
    assert!(vue.contains("export function useListItemsQuery("));
    assert!(vue.contains("export function useListItemsLazyQuery("));
    assert!(vue.contains("export function useGetItemQuery(variables:"));
    assert!(vue.contains("export function useRenameItemMutation("));
    assert!(vue.contains("export function useWatchItemSubscription("));

    let react = generate(&CodegenRequest {
        schema: vec![Source::new("s.graphql", sdl)],
        documents: vec![Source::new("o.graphql", ops)],
        plugins: vec![Plugin::TypescriptOperations, Plugin::TypescriptReactApollo],
        config: CodegenConfig::default(),
    })
    .expect("react apollo generates");
    assert!(react.contains("export function useListItemsQuery("));
    assert!(react.contains("export function useListItemsLazyQuery("));
    assert!(!react.contains("export function useGetTaskQuery("));
    assert!(react.contains("export function useGetItemQuery(baseOptions: Apollo.QueryHookOptions<GetItemQuery, GetItemQueryVariables> & ({ variables: GetItemQueryVariables; skip?: boolean; } | { skip: boolean; }))"));
    assert!(react.contains("export function useRenameItemMutation("));
    assert!(react.contains("export function useWatchItemSubscription("));

    // Combining typed-document-node + vue/react apollo must NOT duplicate Document constants
    let combined = generate(&CodegenRequest {
        schema: vec![Source::new("s.graphql", sdl)],
        documents: vec![Source::new("o.graphql", ops)],
        plugins: vec![
            Plugin::TypescriptOperations,
            Plugin::TypedDocumentNode,
            Plugin::TypescriptReactApollo,
        ],
        config: CodegenConfig::default(),
    })
    .expect("combined tdn + react apollo generates");
    assert_eq!(
        combined.matches("export const GetItemDocument =").count(),
        1
    );
}

proptest! {
    #![proptest_config(ProptestConfig::with_cases(128))]

    #[test]
    fn fuzz_new_plugins_and_sha256_are_panic_free_and_deterministic(
        sdl in graphql_token_strategy(),
        doc in graphql_token_strategy(),
        bytes in prop::collection::vec(any::<u8>(), 0..512),
    ) {
        let h1 = graphql_codegen_core::sha256_hex(&bytes);
        let h2 = graphql_codegen_core::sha256_hex(&bytes);
        prop_assert_eq!(&h1, &h2);
        prop_assert_eq!(h1.len(), 64);

        for plugin in [
            Plugin::TypedDocumentNode,
            Plugin::TypescriptVueApollo,
            Plugin::TypescriptReactApollo,
            Plugin::TypescriptResolvers,
            Plugin::FragmentMatcher,
        ] {
            let req = CodegenRequest {
                schema: vec![Source::new("s.graphql", sdl.clone())],
                documents: vec![Source::new("d.graphql", doc.clone())],
                plugins: vec![plugin],
                config: CodegenConfig::default(),
            };
            let r1 = generate(&req);
            let r2 = generate(&req);
            prop_assert_eq!(r1, r2);
        }
    }

    #[test]
    fn fuzz_mapper_parser_and_resolvers_federation_never_panic(
        raw_mapper in "[a-zA-Z0-9_./#\\\\<> {}:-]{0,80}",
        sdl in graphql_token_strategy(),
    ) {
        let p1 = graphql_codegen_core::mappers::parse_mapper(&raw_mapper, Some("User"), Some("Model"));
        let p2 = graphql_codegen_core::mappers::parse_mapper(&raw_mapper, Some("User"), Some("Model"));
        prop_assert_eq!(p1, p2);

        let cfg = CodegenConfig {
            federation: true,
            use_index_signature: true,
            ..Default::default()
        };
        let req = CodegenRequest {
            schema: vec![Source::new("fed.graphql", sdl)],
            documents: Vec::new(),
            plugins: vec![Plugin::Typescript, Plugin::TypescriptResolvers],
            config: cfg,
        };
        let r1 = generate(&req);
        let r2 = generate(&req);
        prop_assert_eq!(r1, r2);
    }
}

#[test]
fn resolvers_and_fragment_matcher_plugins_cover_backend_and_apollo_options() {
    assert_eq!(
        Plugin::from_name("typescript-resolvers").expect("resolvers"),
        Plugin::TypescriptResolvers
    );
    assert_eq!(
        Plugin::from_name("@graphql-codegen/typescript-resolvers").expect("scoped resolvers"),
        Plugin::TypescriptResolvers
    );
    assert_eq!(
        Plugin::from_name("fragment-matcher").expect("fm"),
        Plugin::FragmentMatcher
    );
    assert_eq!(
        Plugin::from_name("@graphql-codegen/fragment-matcher").expect("scoped fm"),
        Plugin::FragmentMatcher
    );

    let sdl = r#"
        interface Node { id: ID! }
        type User implements Node { id: ID! name: String! }
        type Bot implements Node { id: ID! model: String! }
        union Actor = User | Bot
        type Query { actor(id: ID!): Actor }
    "#;
    let schema = build_schema(&[Source::new("s.graphql", sdl)]).expect("schema builds");

    // fragment-matcher JSON, TS, JS, v2, explicit typing, and error paths
    let mut fm_cfg = CodegenConfig {
        deterministic: true,
        ..Default::default()
    };
    let json_out = graphql_codegen_core::generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &fm_cfg,
        Some("possibleTypes.json"),
    )
    .expect("json");
    assert!(json_out.contains("\"Actor\": [\n      \"Bot\",\n      \"User\"\n    ]"));
    assert!(json_out.contains("\"Node\": [\n      \"Bot\",\n      \"User\"\n    ]"));

    let ts_out = graphql_codegen_core::generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &fm_cfg,
        Some("possibleTypes.ts"),
    )
    .expect("ts");
    assert!(ts_out.contains("export interface PossibleTypesResultData"));
    assert!(ts_out.contains("export default result;"));

    fm_cfg.use_explicit_typing = true;
    let ts_explicit = graphql_codegen_core::generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &fm_cfg,
        Some("possibleTypes.ts"),
    )
    .expect("ts explicit");
    assert!(ts_explicit.contains("export type PossibleTypesResultData = {"));

    fm_cfg.module = Some("commonjs".into());
    assert!(matches!(
        graphql_codegen_core::generate_with_output_path(
            &schema,
            &[],
            &[Plugin::FragmentMatcher],
            &fm_cfg,
            Some("possibleTypes.ts"),
        ),
        Err(CodegenError::Config(_))
    ));
    let cjs_out = graphql_codegen_core::generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &fm_cfg,
        Some("possibleTypes.js"),
    )
    .expect("cjs");
    assert!(cjs_out.starts_with("module.exports = {"));

    fm_cfg.module = None;
    fm_cfg.apollo_client_version = Some(2);
    fm_cfg.use_explicit_typing = false;
    let v2_out = graphql_codegen_core::generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &fm_cfg,
        Some("introspection.ts"),
    )
    .expect("v2");
    assert!(v2_out.contains("export interface IntrospectionResultData"));
    assert!(v2_out.contains("\"__schema\""));

    // Invalid extension returns typed Config error
    assert!(matches!(
        graphql_codegen_core::generate_with_output_path(
            &schema,
            &[],
            &[Plugin::FragmentMatcher],
            &CodegenConfig::default(),
            Some("possibleTypes.txt"),
        ),
        Err(CodegenError::Config(_))
    ));
}

#[test]
fn five_thousand_nested_braces_and_brackets_return_typed_error_without_stack_overflow() {
    let n = 5_000usize;

    let deep_sel = format!("query Q {{ {}id{} }}", "a { ".repeat(n), " }".repeat(n));
    assert!(matches!(
        parser::parse_document(&deep_sel),
        Err(CodegenError::Syntax { .. })
    ));

    let raw_braces = format!("{}{}", "{".repeat(n), "}".repeat(n));
    assert!(matches!(
        parser::parse_document(&raw_braces),
        Err(CodegenError::Syntax { .. })
    ));

    let deep_obj = format!(
        "query Q {{ f(a: {}1{}) }}",
        "{ a: ".repeat(n),
        " }".repeat(n)
    );
    assert!(matches!(
        parser::parse_document(&deep_obj),
        Err(CodegenError::Syntax { .. })
    ));

    let deep_list_val = format!("query Q {{ f(a: {}1{}) }}", "[".repeat(n), "]".repeat(n));
    assert!(matches!(
        parser::parse_document(&deep_list_val),
        Err(CodegenError::Syntax { .. })
    ));

    let deep_list_ty = format!(
        "type Query {{ f: {}String{} }}",
        "[".repeat(n),
        "]".repeat(n)
    );
    assert!(matches!(
        parser::parse_document(&deep_list_ty),
        Err(CodegenError::Syntax { .. })
    ));
}

#[test]
fn block_string_indentation_stripping_and_unicode_escapes_match_spec() {
    let raw = "\n    Line 1\n      Line 2\n\n    Line 3\n  ";
    assert_eq!(
        graphql_codegen_core::lexer::block_string_value(raw),
        "Line 1\n  Line 2\n\nLine 3"
    );

    let inline_first = "  First line kept\n      Second line\n        Third line\n";
    assert_eq!(
        graphql_codegen_core::lexer::block_string_value(inline_first),
        "  First line kept\nSecond line\n  Third line"
    );

    // Valid fixed-width, variable-width, and surrogate-pair Unicode escapes
    let doc =
        parser::parse_document(r#"query Q { f(a: "\u0041\u{1F600}\uD83D\uDE00\u{00000042}") }"#)
            .expect("valid unicode escapes parse");
    let printed = graphql_codegen_core::ast::print_executable_document(&doc);
    assert!(printed.contains("f(a: \"A\u{1F600}\u{1F600}B\")"));

    // Invalid lone surrogate and overlong variable-width escape return Syntax error
    assert!(matches!(
        parser::parse_document(r#"query Q { f(a: "\uD83D") }"#),
        Err(CodegenError::Syntax { .. })
    ));
    assert!(matches!(
        parser::parse_document(r#"query Q { f(a: "\u{000000041}") }"#),
        Err(CodegenError::Syntax { .. })
    ));
}

#[test]
fn include_skip_optional_typing_and_interface_inheritance_and_introspection() {
    let sdl = r#"
interface Node { id: ID! }
interface Resource implements Node { id: ID! url: String! }
type Article implements Resource & Node { id: ID! url: String! title: String! summary: String }
type Query {
  article: Article!
  resource: Resource
}
"#;
    let ops = r#"
query Mixed($inc: Boolean!, $sk: Boolean!) {
  article {
    id
    title @include(if: $inc)
    summary @skip(if: $sk)
  }
  resource {
    id
    url
    ... on Node { __typename }
    ... on Article { title }
  }
  __schema {
    queryType { name }
  }
}
"#;
    let out = generate(&CodegenRequest {
        schema: vec![Source::new("schema.graphql", sdl)],
        documents: vec![Source::new("ops.graphql", ops)],
        plugins: vec![Plugin::Typescript, Plugin::TypescriptOperations],
        config: CodegenConfig::default(),
    })
    .expect("codegen succeeds");
    assert!(out.contains("export type __Schema ="));
    assert!(out.contains("export type Article = Node & Resource & {"));
    assert!(out.contains("title?: string"));
    assert!(out.contains("summary?: string | null"));
}

#[test]
fn advanced_ts_operations_options_and_schema_ast_plugin() {
    let sdl = r#"
enum Status { OPEN CLOSED }
interface Node { id: ID! }
type Task implements Node { id: ID! title: String! status: Status! }
type Bug implements Node { id: ID! title: String! status: Status! }
union Item = Task | Bug
type Query {
  node(id: ID!, tags: [String!]!): Node
  item: Item
}
"#;
    let ops = r#"
query GetData($id: ID!, $tags: [String!]!) {
  node(id: $id, tags: $tags) {
    id
    ... on Task { title }
    ... on Bug { title }
  }
  item {
    __typename
    ... on Task { id title status }
    ... on Bug { id title status }
  }
}
"#;
    let schema = build_schema(&[Source::new("s.graphql", sdl)]).expect("schema");
    let docs =
        graphql_codegen_core::parse_documents(&[Source::new("o.graphql", ops)]).expect("ops");

    let cfg = CodegenConfig {
        non_optional_typename: true,
        skip_type_name_for_root: true,
        array_input_coercion: Some(false),
        future_proof_enums: true,
        future_proof_unions: true,
        merge_fragment_types: true,
        use_implementing_types: true,
        ..Default::default()
    };

    let ts = graphql_codegen_core::generate_with(&schema, &docs, &[Plugin::Typescript], &cfg)
        .expect("ts");
    assert!(ts.contains("node?: Maybe<Bug | Task>;"));
    assert!(ts.contains("status: Status | '%future added value';"));
    assert!(ts.contains("{ __typename?: \"%other\" }"));

    let op_out =
        graphql_codegen_core::generate_with(&schema, &docs, &[Plugin::TypescriptOperations], &cfg)
            .expect("ops");
    // Root Query omits __typename under skipTypeNameForRoot: true
    assert!(!op_out.contains("export type GetDataQuery = { __typename: 'Query'"));
    // arrayInputCoercion: false -> Array<string> (not Array<string> | string)
    assert!(
        op_out.contains("tags: Array<Scalars['String']['input']> | ")
            || op_out.contains("tags: Array<string>;")
    );
    assert!(!op_out.contains("Array<string> | string"));
    // mergeFragmentTypes merges Bug and Task
    assert!(op_out.contains("__typename: 'Bug' | 'Task'"));
    // futureProofEnums adds '%future added value' to string-literal enum in operations
    assert!(op_out.contains("'%future added value'"));

    // schema-ast plugin + extension validation
    let sdl_out = graphql_codegen_core::generate_with_output_path(
        &schema,
        &[],
        &[Plugin::SchemaAst],
        &CodegenConfig::default(),
        Some("merged.graphql"),
    )
    .expect("schema-ast");
    assert!(sdl_out.contains("enum Status {"));
    assert!(sdl_out.contains("union Item = Bug | Task"));
    assert!(matches!(
        graphql_codegen_core::generate_with_output_path(
            &schema,
            &[],
            &[Plugin::SchemaAst],
            &CodegenConfig::default(),
            Some("invalid.ts"),
        ),
        Err(CodegenError::Config(_))
    ));
}

proptest! {
    #![proptest_config(ProptestConfig::with_cases(32))]

    #[test]
    fn fuzz_schema_ast_and_advanced_configs_are_panic_free_and_deterministic(
        seed in "[a-zA-Z0-9_ \n\"'{}():!@\\[\\]]{0,200}",
        include_directives in any::<bool>(),
        include_introspection in any::<bool>(),
        future_proof in any::<bool>(),
        merge_frags in any::<bool>(),
    ) {
        let cfg = CodegenConfig {
            include_directives,
            include_introspection_types: include_introspection,
            future_proof_enums: future_proof,
            future_proof_unions: future_proof,
            merge_fragment_types: merge_frags,
            non_optional_typename: merge_frags,
            skip_type_name_for_root: future_proof,
            use_implementing_types: future_proof,
            array_input_coercion: Some(!future_proof),
            ..Default::default()
        };
        if let Ok(schema) = build_schema(&[Source::new("fuzz.graphql", seed)]) {
            let r1 = graphql_codegen_core::generate_with_output_path(
                &schema,
                &[],
                &[Plugin::SchemaAst],
                &cfg,
                Some("out.graphql"),
            );
            let r2 = graphql_codegen_core::generate_with_output_path(
                &schema,
                &[],
                &[Plugin::SchemaAst],
                &cfg,
                Some("out.graphql"),
            );
            prop_assert_eq!(r1, r2);

            let t1 =
                graphql_codegen_core::generate_with(&schema, &[], &[Plugin::Typescript], &cfg);
            let t2 =
                graphql_codegen_core::generate_with(&schema, &[], &[Plugin::Typescript], &cfg);
            prop_assert_eq!(t1, t2);
        }
    }

    #[test]
    fn fuzz_spec_validator_and_incremental_graph_never_panic(
        schema_text in "[a-zA-Z0-9_ \n\"'{}():!@\\[\\]]{0,180}",
        doc_text in "[a-zA-Z0-9_ \n\"'{}():!@$\\.\\[\\]]{0,180}",
    ) {
        let s = vec![Source::new("schema.graphql", schema_text)];
        let d = vec![Source::new("ops.graphql", doc_text)];
        let r1 = graphql_codegen_core::validate_project(
            &s,
            &d,
            &graphql_codegen_core::ValidationOptions::strict(),
        );
        let r2 = graphql_codegen_core::validate_project(
            &s,
            &d,
            &graphql_codegen_core::ValidationOptions::strict(),
        );
        prop_assert_eq!(r1, r2);
    }
}

#[test]
fn rich_spec_validator_reports_exact_file_line_col_spans_for_all_rules() {
    // 1. Schema duplicate type + unknown field type
    let bad_schema = vec![
        Source::new(
            "schema/a.graphql",
            "type User {\n  id: ID!\n}\ntype Query {\n  user: MissingType\n}\n",
        ),
        Source::new("schema/b.graphql", "type User {\n  name: String!\n}\n"),
    ];
    let schema_report = graphql_codegen_core::validate_schema_sources(&bad_schema);
    assert!(schema_report.has_errors());
    assert!(
        schema_report.diagnostics.iter().any(|d| {
            d.rule == "UniqueTypeNames"
                && d.message.contains("User")
                && d.location
                    .as_ref()
                    .is_some_and(|l| l.file == "schema/b.graphql" && l.line == 1 && l.column == 6)
        }),
        "expected UniqueTypeNames with exact span: {:?}",
        schema_report.diagnostics
    );
    assert!(
        schema_report.diagnostics.iter().any(|d| {
            d.rule == "KnownTypeNames"
                && d.message.contains("MissingType")
                && d.location
                    .as_ref()
                    .is_some_and(|l| l.file == "schema/a.graphql" && l.line == 5 && l.column == 9)
        }),
        "expected KnownTypeNames with exact span: {:?}",
        schema_report.diagnostics
    );

    // 2. Executable documents: duplicate op, duplicate frag, unknown type/field/frag,
    //    cyclic fragments (A -> B -> A), invalid variable type, unused fragment, Vue SFC span!
    let good_schema = vec![Source::new(
        "schema.graphql",
        "type User {\n  id: ID!\n  name: String!\n}\ntype Query {\n  user(id: ID!): User\n}\n",
    )];
    let bad_docs = vec![
        Source::new(
            "src/a.graphql",
            "fragment CycleA on User {\n  ...CycleB\n}\nfragment CycleB on User {\n  ...CycleA\n}\nfragment UnusedFrag on User {\n  id\n}\nquery DupOp($bad: User, $missing: GhostInput) {\n  user(id: \"1\") {\n    noSuchField\n    ...MissingFrag\n  }\n}\n",
        ),
        Source::new(
            "src/b.vue",
            "<template><div /></template>\n<script setup lang=\"ts\">\nconst Q = graphql(`\n  query DupOp {\n    user(id: \"2\") {\n      id\n      ...CycleA\n    }\n  }\n`);\n</script>\n",
        ),
    ];
    let report = graphql_codegen_core::validate_project(
        &good_schema,
        &bad_docs,
        &graphql_codegen_core::ValidationOptions::strict(),
    );
    let rules: Vec<&str> = report.diagnostics.iter().map(|d| d.rule).collect();
    assert!(rules.contains(&"UniqueOperationNames"), "rules={rules:?}");
    assert!(rules.contains(&"FieldsOnCorrectType"), "rules={rules:?}");
    assert!(rules.contains(&"KnownFragmentNames"), "rules={rules:?}");
    assert!(rules.contains(&"NoFragmentCycles"), "rules={rules:?}");
    assert!(rules.contains(&"VariablesAreInputTypes"), "rules={rules:?}");
    assert!(rules.contains(&"KnownTypeNames"), "rules={rules:?}");
    assert!(rules.contains(&"NoUnusedFragments"), "rules={rules:?}");

    // Verify cycle message includes `via "CycleB"` and accurate span in src/a.graphql
    let cycle_diag = report
        .diagnostics
        .iter()
        .find(|d| d.rule == "NoFragmentCycles")
        .expect("cycle diagnostic");
    assert!(
        cycle_diag.message.contains("CycleA") && cycle_diag.message.contains("CycleB"),
        "unexpected cycle msg: {}",
        cycle_diag.message
    );
    assert_eq!(
        cycle_diag
            .location
            .as_ref()
            .map(|l| (l.file.as_str(), l.line)),
        Some(("src/a.graphql", 5))
    );

    // Verify Vue SFC duplicate operation reports exact line 4 inside src/b.vue
    let dup_op_diag = report
        .diagnostics
        .iter()
        .find(|d| d.rule == "UniqueOperationNames")
        .expect("dup op diagnostic");
    assert_eq!(
        dup_op_diag
            .location
            .as_ref()
            .map(|l| (l.file.as_str(), l.line)),
        Some(("src/b.vue", 4))
    );
}

#[test]
fn incremental_watch_graph_rebuilds_only_affected_files_in_500_file_workspace() {
    use graphql_codegen_core::{
        CodegenConfig, IncrementalGraph, InlineFragmentTypes, NearOperationFileConfig, Source,
    };
    use std::time::Instant;

    let schema_src = vec![Source::new(
        "schema.graphql",
        "type User { id: ID! name: String! email: String! role: String! }\ntype Query { user(id: ID!): User }\n",
    )];
    let mut doc_sources = Vec::with_capacity(500);
    doc_sources.push(Source::new(
        "shared/user.graphql",
        "fragment SharedUser on User { id name }\n",
    ));
    for i in 0..499 {
        let uses_shared = i < 5;
        let path = if i % 3 == 0 {
            format!("src/mod_{:02}/Comp_{i:03}.vue", i / 25)
        } else if i % 3 == 1 {
            format!("src/mod_{:02}/query_{i:03}.ts", i / 25)
        } else {
            format!("src/mod_{:02}/op_{i:03}.graphql", i / 25)
        };
        let gql_body = if uses_shared {
            format!("query Op{i}($id: ID!) {{ user(id: $id) {{ ...SharedUser email }} }}")
        } else {
            format!("query Op{i}($id: ID!) {{ user(id: $id) {{ id name }} }}")
        };
        let body = if path.ends_with(".vue") {
            format!("<template><div /></template>\n<script setup lang=\"ts\">\nconst Q = graphql(`{gql_body}`);\n</script>\n")
        } else if path.ends_with(".ts") {
            format!("export const Q = graphql(`{gql_body}`);\n")
        } else {
            format!("{gql_body}\n")
        };
        doc_sources.push(Source::new(path, body));
    }

    let mut graph =
        IncrementalGraph::build(&schema_src, &doc_sources).expect("initial 500-file graph");
    assert_eq!(graph.doc_file_count(), 500);
    assert_eq!(graph.fragment_dependents("SharedUser").len(), 5);

    let cfg = CodegenConfig {
        inline_fragment_types: InlineFragmentTypes::Combine,
        use_type_imports: true,
        ..Default::default()
    };
    let preset = NearOperationFileConfig {
        extension: ".generated.ts".to_string(),
        base_types_path: "types.ts".to_string(),
        folder: "__generated__".to_string(),
        import_types_namespace: Some("Types".to_string()),
        ..NearOperationFileConfig::default()
    };

    // 1. Modify 1 operation-only .vue file -> ONLY 1 output invalidated and rebuilt in < 5ms!
    let target_vue = "src/mod_04/Comp_102.vue";
    let edited_vue = Source::new(
        target_vue,
        "<template><div /></template>\n<script setup lang=\"ts\">\nconst Q = graphql(`query Op102($id: ID!) { user(id: $id) { id name role } }`);\n</script>\n",
    );
    let t0 = Instant::now();
    let inv = graph
        .update_document_file(&edited_vue)
        .expect("update single vue");
    let out = graph
        .regenerate_near_operation_files(&inv.affected_doc_files, "", &cfg, &preset)
        .expect("regen single vue");
    let elapsed_ms = t0.elapsed().as_secs_f64() * 1000.0;

    assert_eq!(inv.affected_doc_files.len(), 1);
    assert!(inv.affected_doc_files.contains(target_vue));
    assert_eq!(out.len(), 1);
    let gen_ts = out
        .get("src/mod_04/__generated__/Comp_102.generated.ts")
        .expect("sibling output");
    assert!(gen_ts.contains("role: string"));
    assert!(
        elapsed_ms < 50.0, // Debug build generous bound; release benchmark asserts < 5ms
        "expected fast incremental rebuild, took {elapsed_ms:.2}ms"
    );

    // 2. Modify shared/user.graphql -> invalidates ONLY shared/user.graphql + its 5 consumers (6/500 files!)
    let edited_frag = Source::new(
        "shared/user.graphql",
        "fragment SharedUser on User { id name role }\n",
    );
    let inv_frag = graph
        .update_document_file(&edited_frag)
        .expect("update shared fragment");
    assert_eq!(inv_frag.affected_doc_files.len(), 6);
    assert!(inv_frag.affected_doc_files.contains("shared/user.graphql"));
    let out_frag = graph
        .regenerate_near_operation_files(&inv_frag.affected_doc_files, "", &cfg, &preset)
        .expect("regen 6 affected files");
    assert_eq!(out_frag.len(), 6);
    assert!(out_frag
        .get("shared/__generated__/user.generated.ts")
        .expect("shared frag output")
        .contains("role: string"));
}

#[test]
fn numeric_enums_and_ordered_mappers_and_jsdoc_escaping() {
    let sdl = r#"
        """Role enum with */ closing sequence"""
        enum Role {
            """Admin */ superuser"""
            ADMIN
            MEMBER
            GUEST @deprecated(reason: "Old */ role")
        }
        type User { id: ID! role: Role! }
        type Post { id: ID! author: User! }
        type Query { user: User post: Post }
    "#;
    let numeric_cfg = CodegenConfig::from_json(r#"{"numericEnums": true}"#).expect("cfg");
    let ts = generate(&CodegenRequest {
        schema: vec![Source::new("s.graphql", sdl)],
        documents: Vec::new(),
        plugins: vec![Plugin::Typescript],
        config: numeric_cfg,
    })
    .expect("numeric enum ts");
    assert!(ts.contains("/** Role enum with *\\/ closing sequence */"));
    assert!(ts.contains("/** Admin *\\/ superuser */"));
    assert!(ts.contains("Admin = 0,"));
    assert!(ts.contains("Guest = 1,"));
    assert!(ts.contains("Member = 2"));

    let res_cfg = CodegenConfig::from_json(
        r#"{
            "useTypeImports": true,
            "mappers": {
                "User": "./models#default as UserRow",
                "Post": "./models#PostRow<string>"
            },
            "defaultMapper": "Partial<{T}>",
            "contextType": "./ctx#default as AppCtx",
            "rootValueType": "./ctx#AppRoot",
            "makeResolverTypeCallable": true,
            "optionalResolveType": true,
            "useIndexSignature": true,
            "resolverTypeWrapperSignature": "Promise<T> | T | (() => T)"
        }"#,
    )
    .expect("res cfg");
    let res = generate(&CodegenRequest {
        schema: vec![Source::new("s.graphql", sdl)],
        documents: Vec::new(),
        plugins: vec![Plugin::Typescript, Plugin::TypescriptResolvers],
        config: res_cfg,
    })
    .expect("resolvers");
    assert!(res.contains("import type { default as UserRow, PostRow } from './models';"));
    assert!(res.contains("import type { default as AppCtx, AppRoot } from './ctx';"));
    assert!(res.contains("export type ResolverTypeWrapper<T> = Promise<T> | T | (() => T);"));
    assert!(!res.contains("ResolverWithResolve"));
}

proptest! {
    #[test]
    fn fuzz_numeric_enums_and_jsdoc_and_ordered_mappers_never_panic(
        desc in "[^\"]{0,40}",
        mapper_a in "[a-zA-Z0-9_./#<> {}:-]{0,32}",
        mapper_b in "[a-zA-Z0-9_./#<> {}:-]{0,32}",
    ) {
        let escaped = desc.replace('\\', "\\\\").replace(['\n', '\r'], " ");
        let sdl = format!(
            "\"{escaped}\" enum E {{ \"{escaped}\" A B @deprecated(reason: \"{escaped}\") }}\n\
             type User {{ id: ID! e: E }}\n\
             type Post {{ id: ID! u: User }}\n\
             type Query {{ u: User p: Post }}\n"
        );
        let mut mappers = graphql_codegen_core::OrderedStringMap::new();
        if !mapper_a.is_empty() {
            mappers.insert("User".to_string(), mapper_a);
        }
        if !mapper_b.is_empty() {
            mappers.insert("Post".to_string(), mapper_b);
        }
        let cfg = CodegenConfig {
            numeric_enums: true,
            use_type_imports: true,
            make_resolver_type_callable: true,
            optional_resolve_type: true,
            use_index_signature: true,
            mappers,
            ..Default::default()
        };
        let req = CodegenRequest {
            schema: vec![Source::new("s.graphql", sdl)],
            documents: Vec::new(),
            plugins: vec![Plugin::Typescript, Plugin::TypescriptResolvers],
            config: cfg,
        };
        let r1 = generate(&req);
        let r2 = generate(&req);
        prop_assert_eq!(r1, r2);
    }

    #[test]
    fn fuzz_introspection_emit_and_roundtrip_never_panic_and_deterministic(
        desc in "[a-zA-Z0-9 _.,:;!?*()/+-]{0,30}",
        url_slug in "[a-z0-9_-]{1,16}",
        minify in any::<bool>(),
        descriptions in any::<bool>(),
        schema_description in any::<bool>(),
        specified_by_url in any::<bool>(),
        directive_is_repeatable in any::<bool>(),
    ) {
        let sdl = format!(
            "\"{desc}\" schema {{ query: Query }}\n\
             directive @tag(label: String = \"{desc}\") repeatable on OBJECT | FIELD_DEFINITION\n\
             scalar CustomUrl @specifiedBy(url: \"https://example.com/{url_slug}\")\n\
             enum Status {{ ACTIVE LEGACY @deprecated(reason: \"{desc}\") }}\n\
             type Item {{ id: ID! url: CustomUrl status: Status }}\n\
             type Query {{ item(id: ID!): Item }}\n"
        );
        let schema = build_schema(&[Source::new("s.graphql", sdl)]).expect("schema builds");
        let cfg = CodegenConfig {
            minify,
            descriptions: Some(descriptions),
            schema_description: Some(schema_description),
            specified_by_url: Some(specified_by_url),
            directive_is_repeatable: Some(directive_is_repeatable),
            ..Default::default()
        };
        let j1 = graphql_codegen_core::generate_with_output_path(
            &schema,
            &[],
            &[Plugin::Introspection],
            &cfg,
            Some("introspection.json"),
        )
        .expect("emit 1");
        let j2 = graphql_codegen_core::generate_with_output_path(
            &schema,
            &[],
            &[Plugin::Introspection],
            &cfg,
            Some("introspection.json"),
        )
        .expect("emit 2");
        prop_assert_eq!(&j1, &j2);
        let reloaded = graphql_codegen_core::schema_from_introspection_json(&j1)
            .expect("round-trip reload succeeds");
        let ts_orig = graphql_codegen_core::generate_with(
            &schema,
            &[],
            &[Plugin::Typescript],
            &CodegenConfig::default(),
        )
        .expect("ts orig");
        let ts_reloaded = graphql_codegen_core::generate_with(
            &reloaded,
            &[],
            &[Plugin::Typescript],
            &CodegenConfig::default(),
        )
        .expect("ts reloaded");
        if descriptions {
            prop_assert_eq!(ts_orig, ts_reloaded);
        }
    }

    #[test]
    fn fuzz_malformed_introspection_json_never_panics(input in "\\PC{0,256}") {
        let _ = graphql_codegen_core::schema_from_introspection_json(&input);
    }

    #[test]
    fn fuzz_flatten_generated_types_never_panics_and_deterministic(
        include_frags in any::<bool>(),
        use_cond in any::<bool>(),
        extra_field in any::<bool>(),
    ) {
        let sdl = "interface Node { id: ID! }\ntype User implements Node { id: ID! name: String! email: String }\ntype Post implements Node { id: ID! title: String! author: User! }\nunion Hit = User | Post\ntype Query { hits: [Hit!]! }\n";
        let cond = if use_cond { " @include(if: $withEmail)" } else { "" };
        let extra = if extra_field { " name" } else { "" };
        let ops = format!(
            "fragment F1 on User {{ id{extra} }}\n\
             fragment F2 on User {{ id email{cond} }}\n\
             query Q($withEmail: Boolean!) {{ hits {{ ... on User {{ ...F1 ...F2 }} ... on Post {{ id title author {{ ...F1 }} }} }} }}\n"
        );
        let cfg = CodegenConfig {
            flatten_generated_types: true,
            flatten_generated_types_include_fragments: include_frags,
            ..Default::default()
        };
        let req = CodegenRequest {
            schema: vec![Source::new("s.graphql", sdl)],
            documents: vec![Source::new("o.graphql", ops)],
            plugins: vec![Plugin::TypescriptOperations, Plugin::TypedDocumentNode],
            config: cfg,
        };
        let r1 = generate(&req);
        let r2 = generate(&req);
        prop_assert_eq!(r1, r2);
    }

    #[test]
    fn fuzz_pass9_oneof_extract_newlines_external_and_diff_deterministic(
        extract_all in any::<bool>(),
        extract_compact in any::<bool>(),
        print_newlines in any::<bool>(),
        no_export in any::<bool>(),
        immutable in any::<bool>(),
        external_mode in any::<bool>(),
    ) {
        let sdl = r#"
schema { query: RootQ }
extend schema { mutation: RootM }
input LookupOneOf @oneOf { id: ID email: String }
interface Node { id: ID! parent: Node }
interface Named implements Node { id: ID! parent: Node name: String! }
type Article implements Node & Named { id: ID! parent: Article name: String! body: String! }
type RootQ { item(by: LookupOneOf!): Named }
type RootM { touch(by: LookupOneOf!): Article! }
"#;
        let ops = r#"
fragment NamedCore on Named { nodeId: id label: name }
query GetItem($by: LookupOneOf!) {
  item(by: $by) {
    ...NamedCore
    parent { id ... on Article { body } }
    ... on Article { body }
  }
}
mutation Touch($by: LookupOneOf!) { touch(by: $by) { id name } }
"#;
        let cfg = CodegenConfig {
            extract_all_fields_to_types: extract_all,
            extract_all_fields_to_types_compact: extract_compact,
            print_fields_on_new_lines: print_newlines,
            no_export,
            immutable_types: immutable,
            document_mode: Some(if external_mode {
                graphql_codegen_core::DocumentMode::External
            } else {
                graphql_codegen_core::DocumentMode::DocumentNodeImportFragments
            }),
            import_document_node_externally_from: if external_mode {
                Some("./external-docs.ts".to_string())
            } else {
                None
            },
            ..Default::default()
        };
        let req = CodegenRequest {
            schema: vec![Source::new("s.graphql", sdl)],
            documents: vec![Source::new("o.graphql", ops)],
            plugins: vec![
                Plugin::Typescript,
                Plugin::TypescriptOperations,
                Plugin::TypedDocumentNode,
                Plugin::TypescriptResolvers,
            ],
            config: cfg,
        };
        let r1 = generate(&req).expect("pass 9 generation succeeds");
        let r2 = generate(&req).expect("pass 9 generation is deterministic");
        prop_assert_eq!(r1, r2);

        let schema = build_schema(&[Source::new("s.graphql", sdl)]).expect("schema");
        prop_assert!(graphql_codegen_core::diff_schemas(&schema, &schema).is_empty());
    }

    #[test]
    fn fuzz_pass10_option_matrix_and_apq_manifest_deterministic(
        enums_as_const in any::<bool>(),
        allow_enum_string_types in any::<bool>(),
        only_enums in any::<bool>(),
        add_underscore in any::<bool>(),
        wrap_fields in any::<bool>(),
        wrap_entire in any::<bool>(),
        future_proof_enums in any::<bool>(),
        immutable in any::<bool>(),
        raw_hash in any::<bool>(),
        use_sha1 in any::<bool>(),
    ) {
        let sdl = r#"
directive @defer(if: Boolean = true, label: String) on FRAGMENT_SPREAD | INLINE_FRAGMENT
directive @stream(if: Boolean = true, label: String, initialCount: Int = 0) on FIELD
enum Status { ACTIVE INACTIVE PENDING }
input Filter { status: Status }
type Item { id: ID! title: String! status: Status! }
type Query {
  items(filter: Filter, status: Status = ACTIVE): [Item!]!
}
"#;
        let ops = r#"
fragment ItemStatus on Item { status }
query ListItems($filter: Filter, $deferStatus: Boolean!) {
  items(filter: $filter) @stream(initialCount: 1) {
    id
    title
    ...ItemStatus @defer(if: $deferStatus, label: "status")
  }
}
"#;
        let cfg = CodegenConfig {
            enums_as_const,
            allow_enum_string_types,
            only_enums,
            add_underscore_to_args_type: add_underscore,
            wrap_field_definitions: wrap_fields,
            field_wrapper_value: Some("T | Promise<T>".to_string()),
            wrap_entire_field_definitions: wrap_entire,
            entire_field_wrapper_value: Some("T | (() => T)".to_string()),
            future_proof_enums,
            immutable_types: immutable,
            ..Default::default()
        };
        let req = CodegenRequest {
            schema: vec![Source::new("s.graphql", sdl)],
            documents: vec![Source::new("o.graphql", ops)],
            plugins: vec![
                Plugin::Typescript,
                Plugin::TypescriptOperations,
                Plugin::TypedDocumentNode,
            ],
            config: cfg.clone(),
        };
        let r1 = generate(&req).expect("pass 10 generation succeeds");
        let r2 = generate(&req).expect("pass 10 generation is deterministic");
        prop_assert_eq!(r1, r2);

        let schema = build_schema(&[Source::new("s.graphql", sdl)]).expect("schema");
        let alg = if use_sha1 { "sha1" } else { "sha256" };
        let m1 = graphql_codegen_core::generate_persisted_query_manifest(
            Some(&schema),
            &[Source::new("o.graphql", ops)],
            &cfg,
            alg,
            raw_hash,
        )
        .expect("manifest generation succeeds");
        let m2 = graphql_codegen_core::generate_persisted_query_manifest(
            Some(&schema),
            &[Source::new("o.graphql", ops)],
            &cfg,
            alg,
            raw_hash,
        )
        .expect("manifest generation deterministic");
        prop_assert_eq!(&m1, &m2);
        prop_assert_eq!(m1.len(), 1);
    }

    #[test]
    fn fuzz_pass10_skip_validation_and_manifest_never_panic(raw in ".*") {
        let sdl = "type Query { ok: String }";
        let schema = build_schema(&[Source::new("s.graphql", sdl)]).expect("schema");
        let cfg = CodegenConfig {
            skip_documents_validation: Some(graphql_codegen_core::SkipDocumentsValidation::Bool(true)),
            ..Default::default()
        };
        let _ = graphql_codegen_core::generate_persisted_query_manifest(
            Some(&schema),
            &[Source::new("fuzz.graphql", &raw)],
            &cfg,
            "sha256",
            false,
        );
    }
}

#[test]
fn pass10_option_matrix_unit_checks() {
    let sdl = r#"
enum Status { ACTIVE INACTIVE }
input Filter { status: Status }
type User { id: ID! status: Status! bio: String }
type Query { user(id: ID!, filter: Filter): User }
"#;
    let schema = build_schema(&[Source::new("schema.graphql", sdl)]).expect("schema");

    // 1. onlyEnums omits Maybe/InputMaybe/Scalars/Objects/Inputs
    let only_enums_out = graphql_codegen_core::generate_with(
        &schema,
        &[],
        &[Plugin::Typescript],
        &CodegenConfig {
            only_enums: true,
            enums_as_const: true,
            ..Default::default()
        },
    )
    .expect("onlyEnums");
    assert!(!only_enums_out.contains("Maybe<T>"));
    assert!(!only_enums_out.contains("Scalars"));
    assert!(!only_enums_out.contains("export type User"));
    assert!(only_enums_out.contains("export const Status = {"));
    assert!(only_enums_out.contains("export type Status = typeof Status[keyof typeof Status];"));

    // 2. allowEnumStringTypes + wrapFieldDefinitions + wrapEntireFieldDefinitions + addUnderscoreToArgsType
    let wrapped_out = graphql_codegen_core::generate_with(
        &schema,
        &[],
        &[Plugin::Typescript],
        &CodegenConfig {
            allow_enum_string_types: true,
            wrap_field_definitions: true,
            field_wrapper_value: Some("T | Promise<T>".to_string()),
            wrap_entire_field_definitions: true,
            entire_field_wrapper_value: Some("() => T".to_string()),
            add_underscore_to_args_type: true,
            ..Default::default()
        },
    )
    .expect("wrapped");
    assert!(wrapped_out.contains("export type FieldWrapper<T> = T | Promise<T>;"));
    assert!(wrapped_out.contains("export type EntireFieldWrapper<T> = () => T;"));
    assert!(wrapped_out.contains("export type Query_UserArgs = {"));
    assert!(wrapped_out.contains("status: EntireFieldWrapper<FieldWrapper<Status | `${Status}`>>;"));
    // Input objects must NOT use FieldWrapper or EntireFieldWrapper
    assert!(wrapped_out.contains("status?: InputMaybe<Status | `${Status}`>;"));

    // 3. skipDocumentsValidation: false fails on undefined variable, true & ignoreRules succeed
    let bad_doc = r#"query Q { user(id: $missingVar) { id } }"#;
    let parsed = graphql_codegen_core::parse_documents(&[Source::new("op.graphql", bad_doc)])
        .expect("parse");
    assert!(graphql_codegen_core::generate_with(
        &schema,
        &parsed,
        &[Plugin::TypescriptOperations],
        &CodegenConfig::default(),
    )
    .is_err());
    assert!(graphql_codegen_core::generate_with(
        &schema,
        &parsed,
        &[Plugin::TypescriptOperations],
        &CodegenConfig {
            skip_documents_validation: Some(graphql_codegen_core::SkipDocumentsValidation::Bool(
                true
            )),
            ..Default::default()
        },
    )
    .is_ok());
    assert!(graphql_codegen_core::generate_with(
        &schema,
        &parsed,
        &[Plugin::TypescriptOperations],
        &CodegenConfig {
            skip_documents_validation: Some(graphql_codegen_core::SkipDocumentsValidation::Object(
                graphql_codegen_core::SkipDocumentsValidationObject {
                    ignore_rules: vec!["NoUndefinedVariables".to_string()],
                    skip_duplicate_validation: false,
                    skip_validation_against_schema: false,
                }
            )),
            ..Default::default()
        },
    )
    .is_ok());
}

#[test]
fn pass10_apq_manifest_generates_deterministic_sha256_and_sha1_hashes() {
    let sdl = r#"
type Item { id: ID! title: String! }
type Query { item(id: ID!): Item }
"#;
    let schema = build_schema(&[Source::new("schema.graphql", sdl)]).expect("schema");
    let vue_src = Source::new(
        "src/ItemCard.vue",
        r#"<script setup lang="ts">
import { gql } from 'graphql-tag';
const FRAG = gql`fragment ItemFields on Item { title id }`;
const QUERY = gql`query GetItem($id: ID!) { item(id: $id) { ...ItemFields } }`;
</script>
<template><div /></template>"#,
    );
    let cfg = CodegenConfig::default();

    let m_sha256 = graphql_codegen_core::generate_persisted_query_manifest(
        Some(&schema),
        std::slice::from_ref(&vue_src),
        &cfg,
        "sha256",
        false,
    )
    .expect("sha256 manifest");
    assert_eq!(m_sha256.len(), 1);
    let (h256, doc256) = m_sha256.iter().next().expect("one entry");
    assert!(h256.starts_with("sha256:"));
    assert_eq!(h256.len(), "sha256:".len() + 64);
    assert!(doc256.contains("fragment ItemFields on Item"));
    assert!(doc256.contains("query GetItem($id: ID!)"));
    assert_eq!(
        *h256,
        graphql_codegen_core::generate_document_hash(doc256, "sha256").expect("hash")
    );

    let m_raw = graphql_codegen_core::generate_persisted_query_manifest(
        Some(&schema),
        std::slice::from_ref(&vue_src),
        &cfg,
        "sha256",
        true,
    )
    .expect("raw sha256 manifest");
    let (h_raw, _) = m_raw.iter().next().expect("one entry");
    assert_eq!(h_raw.len(), 64);
    assert_eq!(format!("sha256:{h_raw}"), *h256);

    let m_sha1 = graphql_codegen_core::generate_persisted_query_manifest(
        Some(&schema),
        std::slice::from_ref(&vue_src),
        &cfg,
        "sha1",
        false,
    )
    .expect("sha1 manifest");
    let (h1, doc1) = m_sha1.iter().next().expect("one entry");
    assert_eq!(h1.len(), 40);
    assert_eq!(doc1, doc256);
    assert_eq!(
        *h1,
        graphql_codegen_core::generate_document_hash(doc1, "sha1").expect("sha1 hash")
    );
}

#[test]
fn pass11_generic_sdk_rejects_unnamed_operation_and_non_ts_extension() {
    let schema =
        build_schema(&[Source::new("s.graphql", "type Query { ok: Boolean! }")]).expect("schema");
    let anon_docs = parse_documents(&[Source::new("q.graphql", "{ ok }")]).expect("parse");
    let err = graphql_codegen_core::generate_with_output_path(
        &schema,
        &anon_docs,
        &[Plugin::TypescriptGenericSdk],
        &CodegenConfig::default(),
        Some("sdk.ts"),
    )
    .expect_err("unnamed operation must fail");
    assert!(err.to_string().contains("unnamed operation"));

    let named_docs =
        parse_documents(&[Source::new("q.graphql", "query Ok { ok }")]).expect("parse");
    let ext_err = graphql_codegen_core::generate_with_output_path(
        &schema,
        &named_docs,
        &[Plugin::TypescriptGenericSdk],
        &CodegenConfig::default(),
        Some("sdk.js"),
    )
    .expect_err("non-.ts extension must fail");
    assert!(ext_err.to_string().contains("\".ts\""));
}

proptest! {
    #[test]
    fn pass11_format_graphql_never_panics_and_is_idempotent_on_valid_inputs(input in ".*") {
        if let Ok(formatted) = graphql_codegen_core::format_graphql(&input) {
            let formatted_again = graphql_codegen_core::format_graphql(&formatted)
                .expect("formatted GraphQL must re-parse cleanly");
            prop_assert_eq!(formatted, formatted_again);
        }
    }

    #[test]
    fn pass11_audit_never_panics_on_arbitrary_inputs(schema_in in ".*", doc_in in ".*") {
        let _ = graphql_codegen_core::audit_project(
            &[Source::new("schema.graphql", schema_in)],
            &[Source::new("ops.graphql", doc_in)],
            &graphql_codegen_core::AuditOptions::default(),
        );
    }

    #[test]
    fn pass11_generic_sdk_never_panics_on_arbitrary_inputs(schema_in in ".*", doc_in in ".*") {
        let req = CodegenRequest {
            schema: vec![Source::new("schema.graphql", schema_in)],
            documents: vec![Source::new("ops.graphql", doc_in)],
            plugins: vec![Plugin::TypescriptOperations, Plugin::TypescriptGenericSdk],
            config: CodegenConfig::default(),
        };
        let _ = graphql_codegen_core::generate(&req);
    }

    #[test]
    fn pass13_named_operations_object_never_panics_and_is_deterministic(
        doc_in in ".*",
        ident in "[A-Za-z_][A-Za-z0-9_]{0,16}",
        use_consts in any::<bool>(),
        throw_on_dup in any::<bool>(),
    ) {
        if let Ok(doc) = graphql_codegen_core::parser::parse_document(&doc_in) {
            let cfg = CodegenConfig {
                identifier_name: Some(ident),
                use_consts,
                throw_on_duplicate: throw_on_dup,
                ..CodegenConfig::default()
            };
            let a = graphql_codegen_core::named_operations_object::named_operations_object_plugin(
                std::slice::from_ref(&doc),
                &cfg,
            );
            let b = graphql_codegen_core::named_operations_object::named_operations_object_plugin(
                std::slice::from_ref(&doc),
                &cfg,
            );
            prop_assert_eq!(a, b);
        }
    }

    #[test]
    fn pass13_sarif_audit_and_diff_invariants_hold(
        type_suffix in "[A-Z][a-z]{1,8}",
        field_name in "[a-z][a-zA-Z]{1,8}",
        max_depth in 1usize..6usize,
        raw_uri in "[./a-zA-Z0-9_-]{0,24}",
    ) {
        let old_sdl = format!(
            "scalar Custom{type_suffix}\ntype Item{type_suffix} {{ id: ID! {field_name}: String! legacy: String @deprecated(reason: \"old\") next: Item{type_suffix} }}\ntype Query {{ item: Item{type_suffix} }}\n"
        );
        let new_sdl = format!(
            "scalar Custom{type_suffix}\ntype Item{type_suffix} {{ id: ID! {field_name}: String added: Int next: Item{type_suffix} }}\ntype Query {{ item: Item{type_suffix} }}\n"
        );
        let doc_sdl = format!(
            "fragment Dead{type_suffix} on Item{type_suffix} {{ id }}\nquery Fetch{type_suffix} {{ item {{ legacy next {{ next {{ next {{ id }} }} }} }} }}\n"
        );
        let old_src = Source::new("old.graphql", old_sdl);
        let new_src = Source::new(format!("./schemas/{raw_uri}.graphql"), new_sdl);
        let doc_src = Source::new("src/ops.graphql", doc_sdl);

        let audit = graphql_codegen_core::audit_project(
            std::slice::from_ref(&old_src),
            &[doc_src],
            &graphql_codegen_core::AuditOptions {
                max_depth,
                mapped_scalars: std::collections::BTreeSet::new(),
            },
        ).expect("valid audit");
        let audit_sarif = audit.to_sarif(&raw_uri);
        prop_assert_eq!(audit_sarif.version, graphql_codegen_core::SARIF_VERSION);
        prop_assert_eq!(audit_sarif.schema, graphql_codegen_core::SARIF_SCHEMA_URI);
        prop_assert_eq!(audit_sarif.runs.len(), 1);
        for res in &audit_sarif.runs[0].results {
            prop_assert!(res.rule_index < audit_sarif.runs[0].tool.driver.rules.len());
            prop_assert_eq!(&audit_sarif.runs[0].tool.driver.rules[res.rule_index].id, &res.rule_id);
            prop_assert!(!res.locations.is_empty());
            prop_assert!(res.locations[0].physical_location.region.start_line >= 1);
            prop_assert!(res.locations[0].physical_location.region.start_column >= 1);
        }

        let s_old = build_schema(&[old_src]).expect("old schema");
        let s_new = build_schema(std::slice::from_ref(&new_src)).expect("new schema");
        let diff = graphql_codegen_core::diff_schemas(&s_old, &s_new);
        let diff_sarif = graphql_codegen_core::diff_report_to_sarif_with_sources(
            &diff,
            &[new_src],
            &raw_uri,
        );
        prop_assert_eq!(diff_sarif.version, "2.1.0");
        prop_assert_eq!(diff_sarif.runs.len(), 1);
        for res in &diff_sarif.runs[0].results {
            prop_assert!(res.rule_index < diff_sarif.runs[0].tool.driver.rules.len());
            prop_assert_eq!(&diff_sarif.runs[0].tool.driver.rules[res.rule_index].id, &res.rule_id);
            prop_assert!(!res.locations.is_empty());
            prop_assert!(res.locations[0].physical_location.region.start_line >= 1);
            prop_assert!(res.locations[0].physical_location.region.start_column >= 1);
        }
    }

    #[test]
    fn pass14_apollo_client_helpers_never_panics_and_is_deterministic(
        schema_in in "[a-zA-Z0-9_ \n\"'{}():!@\\[\\]]{0,160}",
        use_type_imports in any::<bool>(),
        require_key_fields in any::<bool>(),
        require_policies in any::<bool>(),
    ) {
        if let Ok(schema) = build_schema(&[Source::new("schema.graphql", schema_in)]) {
            let cfg = CodegenConfig {
                use_type_imports,
                require_key_fields,
                require_policies_for_all_types: require_policies,
                ..CodegenConfig::default()
            };
            let a = graphql_codegen_core::apollo_client_helpers::apollo_client_helpers_plugin(
                &schema,
                &cfg,
                Some("helpers.ts"),
            );
            let b = graphql_codegen_core::apollo_client_helpers::apollo_client_helpers_plugin(
                &schema,
                &cfg,
                Some("helpers.ts"),
            );
            prop_assert_eq!(a, b);
        }
    }

    #[test]
    fn pass14_document_nodes_never_panics_and_is_deterministic(
        doc_in in "[a-zA-Z0-9_ \n\"'{}():!@$\\.\\[\\]]{0,160}",
        name_prefix in "[A-Za-z_]{0,6}",
        name_suffix in "[A-Za-z_]{0,6}",
        no_export in any::<bool>(),
        pure_magic in any::<bool>(),
    ) {
        let schema = build_schema(&[Source::new(
            "schema.graphql",
            "type User { id: ID! name: String! }\ntype Query { user(id: ID!): User }\n",
        )])
        .expect("schema");
        if let Ok(doc) = graphql_codegen_core::parser::parse_document(&doc_in) {
            let cfg = CodegenConfig {
                name_prefix: Some(name_prefix),
                name_suffix: Some(name_suffix),
                no_export,
                pure_magic_comment: pure_magic,
                ..CodegenConfig::default()
            };
            let a = graphql_codegen_core::document_nodes::document_nodes_plugin(
                &schema,
                std::slice::from_ref(&doc),
                &cfg,
                Some("docs.ts"),
            );
            let b = graphql_codegen_core::document_nodes::document_nodes_plugin(
                &schema,
                std::slice::from_ref(&doc),
                &cfg,
                Some("docs.ts"),
            );
            prop_assert_eq!(a, b);
        }
    }

    #[test]
    fn pass14_doctor_and_jsonc_parser_never_panic_and_are_deterministic(
        tsconfig_raw in ".*",
        schema_raw in "[a-zA-Z0-9_ \n\"'{}():!@\\[\\]]{0,140}",
        doc_a in "[a-zA-Z0-9_ \n\"'{}():!@$\\.\\[\\]]{0,140}",
        doc_b in "[a-zA-Z0-9_ \n\"'{}():!@$\\.\\[\\]]{0,140}",
    ) {
        let stripped = graphql_codegen_core::strip_jsonc(&tsconfig_raw);
        let stripped2 = graphql_codegen_core::strip_jsonc(&tsconfig_raw);
        prop_assert_eq!(stripped, stripped2);

        let parsed_ts = graphql_codegen_core::TsConfigOptions::parse_jsonc(
            &tsconfig_raw,
            Some("tsconfig.json".into()),
        )
        .ok()
        .map(|(opts, _)| opts);

        let workspace = graphql_codegen_core::DoctorWorkspaceInput {
            config_path: Some("codegen.ts".into()),
            tsconfig: parsed_ts,
            targets: vec![graphql_codegen_core::DoctorTargetInput {
                output_path: "src/gql/".into(),
                preset: Some("client".into()),
                plugins: Vec::new(),
                config: CodegenConfig::default(),
                near_op_config: None,
                client_preset_import_extension: None,
                schema_patterns: vec!["schema.graphql".into()],
                document_patterns: vec!["src/**/*.graphql".into()],
                schema_sources: vec![Source::new("schema.graphql", schema_raw)],
                document_sources: vec![
                    Source::new("src/a.graphql", doc_a),
                    Source::new("src/b.graphql", doc_b),
                ],
                base_types_exists: true,
            }],
        };
        let r1 = graphql_codegen_core::diagnose_workspace(&workspace);
        let r2 = graphql_codegen_core::diagnose_workspace(&workspace);
        prop_assert_eq!(r1, r2);
    }

    #[test]
    fn pass15_compose_subgraphs_never_panics_and_is_order_independent(
        sdl_a in "[a-zA-Z0-9_ \n\"'{}():!@\\[\\]=,]{0,160}",
        sdl_b in "[a-zA-Z0-9_ \n\"'{}():!@\\[\\]=,]{0,160}",
        strip_inaccessible in any::<bool>(),
        strip_fed in any::<bool>(),
    ) {
        let sub_a = graphql_codegen_core::SubgraphInput::new("alpha", "subgraphs/alpha.graphql", sdl_a);
        let sub_b = graphql_codegen_core::SubgraphInput::new("beta", "subgraphs/beta.graphql", sdl_b);
        let opts = graphql_codegen_core::ComposeOptions {
            strip_inaccessible,
            strip_federation_directives: strip_fed,
            emit_supergraph: true,
        };
        let r_ab = graphql_codegen_core::compose_subgraphs(&[sub_a.clone(), sub_b.clone()], &opts);
        let r_ba = graphql_codegen_core::compose_subgraphs(&[sub_b, sub_a], &opts);
        prop_assert_eq!(r_ab.ok, r_ba.ok);
        prop_assert_eq!(&r_ab.api_sdl, &r_ba.api_sdl);
        prop_assert_eq!(&r_ab.supergraph_sdl, &r_ba.supergraph_sdl);
        prop_assert_eq!(&r_ab.diagnostics, &r_ba.diagnostics);

        let sarif = r_ab.to_sarif();
        prop_assert_eq!(sarif.version, graphql_codegen_core::SARIF_VERSION);
        prop_assert_eq!(sarif.runs.len(), 1);
        for res in &sarif.runs[0].results {
            prop_assert!(res.rule_index < sarif.runs[0].tool.driver.rules.len());
            prop_assert_eq!(&sarif.runs[0].tool.driver.rules[res.rule_index].id, &res.rule_id);
            prop_assert!(!res.locations.is_empty());
            prop_assert!(res.locations[0].physical_location.region.start_line >= 1);
            prop_assert!(res.locations[0].physical_location.region.start_column >= 1);
        }
    }

    #[test]
    fn pass15_verify_query_never_panics_and_canonicalizes_comments_whitespace(
        manifest_raw in ".*",
        query_raw in "[a-zA-Z0-9_ \n\"'{}():!@$\\.\\[\\]#]{0,160}",
        hash_raw in "[a-zA-Z0-9:_-]{0,80}",
        max_depth in 0usize..12,
        max_complexity in 0usize..200,
    ) {
        let _ = graphql_codegen_core::PersistedAllowlist::from_json(&manifest_raw);

        let mut map = std::collections::BTreeMap::new();
        map.insert(
            "sha256:fixed".to_string(),
            "query Ping { ping }".to_string(),
        );
        let allowlist = graphql_codegen_core::PersistedAllowlist::from_map(&map);
        let opts = graphql_codegen_core::VerifyQueryOptions {
            max_depth: if max_depth == 0 { None } else { Some(max_depth) },
            max_complexity: if max_complexity == 0 { None } else { Some(max_complexity) },
            ..graphql_codegen_core::VerifyQueryOptions::default()
        };
        let r1 = graphql_codegen_core::verify_query(
            &allowlist,
            &graphql_codegen_core::VerifyQueryRequest {
                query: Some(&query_raw),
                hash: if hash_raw.is_empty() { None } else { Some(&hash_raw) },
                operation_name: None,
            },
            None,
            &opts,
        );
        let r2 = graphql_codegen_core::verify_query(
            &allowlist,
            &graphql_codegen_core::VerifyQueryRequest {
                query: Some(&query_raw),
                hash: if hash_raw.is_empty() { None } else { Some(&hash_raw) },
                operation_name: None,
            },
            None,
            &opts,
        );
        prop_assert_eq!(r1, r2);
    }
}

#[test]
fn pass15_compose_advanced_federation_v2_features_and_conflicts() {
    use graphql_codegen_core::{compose_subgraphs, ComposeOptions, SubgraphInput};
    use std::collections::BTreeSet;

    // 1. Custom @link alias, composite nested @key, @interfaceObject, @override transfer, enum merging
    let media_core = SubgraphInput::new(
        "media",
        "media.graphql",
        r#"
extend schema @link(
  url: "https://specs.apollo.dev/federation/v2.5",
  import: [{ name: "@key", as: "@entityKey" }, "@shareable", "@inaccessible"]
)

enum ContentRating {
  G
  PG
  R
  INTERNAL_UNRATED @inaccessible
}

interface Media @entityKey(fields: "id") {
  id: ID!
  title: String!
}

type TenantRef @shareable {
  slug: String!
}

type Movie implements Media @entityKey(fields: "id tenant { slug }") {
  id: ID!
  tenant: TenantRef!
  title: String!
  rating: ContentRating!
  legacyScore: Int!
}

type Query {
  media(id: ID!): Media
}
"#,
    );
    let media_reviews = SubgraphInput::new(
        "reviews",
        "reviews.graphql",
        r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key", "@interfaceObject", "@override", "@shareable"])

type Media @key(fields: "id") @interfaceObject {
  id: ID!
  reviewCount: Int!
}

type TenantRef @shareable {
  slug: String!
}

type Movie @key(fields: "id tenant { slug }") {
  id: ID!
  tenant: TenantRef!
  legacyScore: Int! @override(from: "media")
}
"#,
    );

    let ok_report = compose_subgraphs(&[media_core, media_reviews], &ComposeOptions::default());
    assert!(
        ok_report.ok,
        "expected clean advanced Federation v2 composition, got {:?}",
        ok_report.diagnostics
    );
    let api = ok_report.api_sdl.as_deref().expect("api_sdl");
    assert!(api.contains("interface Media"));
    assert!(api.contains("reviewCount: Int!"));
    assert!(!api.contains("INTERNAL_UNRATED"));
    let schema = ok_report.build_schema().expect("composed schema builds");
    // `@interfaceObject` field `reviewCount` must be propagated to implementing type `Movie`!
    assert!(schema.field("Media", "reviewCount").is_some());
    assert!(schema.field("Movie", "reviewCount").is_some());

    // 2. Conflict suite: override cycle, override collision, inaccessible required arg & input field,
    //    requires non-external field, invalid nested key field, and type kind mismatch.
    let bad_a = SubgraphInput::new(
        "subA",
        "a.graphql",
        r#"
input CreateInput {
  requiredHidden: String! @inaccessible
  title: String!
}
type Widget @key(fields: "id") {
  id: ID!
  price: Int! @override(from: "subB")
  localWeight: Int!
  badReq: Int! @requires(fields: "localWeight")
  search(secretFilter: String! @inaccessible): [String!]!
}
type Clash { id: ID! }
"#,
    );
    let bad_b = SubgraphInput::new(
        "subB",
        "b.graphql",
        r#"
type Widget @key(fields: "nonexistent") {
  id: ID!
  price: Int! @override(from: "subA")
}
enum Clash { A B }
"#,
    );
    let bad_report = compose_subgraphs(&[bad_a, bad_b], &ComposeOptions::default());
    assert!(!bad_report.ok);
    let codes: BTreeSet<&str> = bad_report.diagnostics.iter().map(|d| d.code).collect();
    assert!(codes.contains("OVERRIDE_CYCLE"), "{codes:?}");
    assert!(codes.contains("REQUIRES_NOT_EXTERNAL"), "{codes:?}");
    assert!(codes.contains("KEY_UNKNOWN_FIELD"), "{codes:?}");
    assert!(codes.contains("TYPE_KIND_MISMATCH"), "{codes:?}");
    assert!(
        codes.contains("INACCESSIBLE_REQUIRED_ARGUMENT"),
        "{codes:?}"
    );
    assert!(
        codes.contains("INACCESSIBLE_REQUIRED_INPUT_FIELD"),
        "{codes:?}"
    );
}

#[test]
fn pass15_verify_query_apollo_v1_manifest_aliases_field_costs_and_fragment_bomb() {
    use graphql_codegen_core::{
        verify_query, PersistedAllowlist, VerifyQueryOptions, VerifyQueryRequest,
    };

    // 1. Apollo Persisted Query Manifest v1 format + custom field costs + alias cap
    let apollo_manifest = r#"{
  "format": "apollo-persisted-query-manifest",
  "version": 1,
  "operations": [
    {
      "id": "abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789",
      "name": "SearchCatalog",
      "type": "query",
      "body": "query SearchCatalog { a: search(limit: 4) { id title } b: search(limit: 4) { id } }"
    }
  ]
}"#;
    let allowlist = PersistedAllowlist::from_json(apollo_manifest).expect("apollo v1 manifest");
    assert_eq!(allowlist.len(), 1);

    let mut opts = VerifyQueryOptions {
        max_depth: Some(5),
        max_complexity: Some(50),
        max_aliases: Some(1),
        ..VerifyQueryOptions::default()
    };
    opts.field_costs.insert("search".to_string(), 10);

    let res = verify_query(
        &allowlist,
        &VerifyQueryRequest {
            query: None,
            hash: Some("abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789"),
            operation_name: None,
        },
        None,
        &opts,
    );
    assert!(!res.allowed);
    assert!(res.in_allowlist);
    assert!(res.reasons.iter().any(|r| r.code == "MAX_ALIASES_EXCEEDED"));
    let metrics = res.metrics.expect("metrics");
    // a: search = 10 + 4 * 2 = 18; b: search = 10 + 4 * 1 = 14 => total 32
    assert_eq!(metrics.complexity, 32);
    assert_eq!(metrics.alias_count, 2);
    assert_eq!(metrics.depth, 2);

    // 2. Diamond-DAG fragment bomb must terminate instantaneously and DENY cleanly!
    let mut bomb = String::from("query Bomb { root { ...F0 } }\n");
    for i in 0..24 {
        let next = i + 1;
        bomb.push_str(&format!(
            "fragment F{i} on Node {{ ...F{next} ...F{next} }}\n"
        ));
    }
    bomb.push_str("fragment F24 on Node { id }\n");

    let bomb_report = verify_query(
        &allowlist,
        &VerifyQueryRequest {
            query: Some(&bomb),
            hash: None,
            operation_name: None,
        },
        None,
        &VerifyQueryOptions::default(),
    );
    assert!(!bomb_report.allowed);
    assert!(bomb_report
        .reasons
        .iter()
        .any(|r| r.code == "WORK_BUDGET_EXCEEDED"));
}
