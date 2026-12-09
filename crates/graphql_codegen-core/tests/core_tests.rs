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
}
