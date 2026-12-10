#![forbid(unsafe_code)]

use graphql_codegen_core::{
    analyze_project_cost, audit_project, build_schema, cost_report_to_sarif, format_graphql,
    generate, generate_with, generate_with_output_path, migration_plan_to_sarif, parse_documents,
    parser, plan_project_migration, validate_documents, AuditOptions, AvoidOptionals,
    CodegenConfig, CodegenRequest, CostOptions, DocumentMode, InlineFragmentTypes, Plugin,
    SkipDocumentsValidation, Source,
};
use proptest::prelude::*;

#[test]
fn adversarial_deep_nesting_selection_sets_and_values_and_types_are_bounded_and_deterministic() {
    // 1. Deeply nested selection sets (129, 500, 5000, 15000)
    for depth in [129usize, 500, 5_000, 15_000] {
        let mut q = String::with_capacity(depth * 4 + 32);
        q.push_str("query Deep ");
        for _ in 0..depth {
            q.push_str("{ a ");
        }
        q.push_str("id");
        for _ in 0..depth {
            q.push_str(" }");
        }
        let err1 = parser::parse_document(&q).expect_err("deep selection set must fail");
        let err2 = parser::parse_document(&q).expect_err("second parse must also fail");
        assert_eq!(err1, err2, "diagnostics must be deterministic");
        assert!(
            err1.to_string().contains("maximum depth"),
            "unexpected error for depth {depth}: {err1}"
        );
    }

    // 2. Deeply nested list types in SDL
    let mut sdl = String::from("type Query { x: ");
    for _ in 0..300 {
        sdl.push('[');
    }
    sdl.push_str("String");
    for _ in 0..300 {
        sdl.push(']');
    }
    sdl.push_str(" }");
    let err = parser::parse_document(&sdl).expect_err("deep list type must fail");
    assert!(err.to_string().contains("maximum depth"));

    // 3. Deeply nested input object values
    let mut obj_q = String::from("query V { f(x: ");
    for _ in 0..300 {
        obj_q.push_str("{ a: ");
    }
    obj_q.push('1');
    for _ in 0..300 {
        obj_q.push_str(" }");
    }
    obj_q.push_str(") }");
    let err = parser::parse_document(&obj_q).expect_err("deep object value must fail");
    assert!(err.to_string().contains("maximum depth"));

    // 4. Deeply nested list values
    let mut list_q = String::from("query L { f(x: ");
    for _ in 0..300 {
        list_q.push('[');
    }
    list_q.push('1');
    for _ in 0..300 {
        list_q.push(']');
    }
    list_q.push_str(") }");
    let err = parser::parse_document(&list_q).expect_err("deep list value must fail");
    assert!(err.to_string().contains("maximum depth"));

    // 5. Deeply nested inline fragments
    let mut frag_q = String::from("query IF { ");
    for _ in 0..300 {
        frag_q.push_str("... on Query { ");
    }
    frag_q.push_str("id");
    for _ in 0..300 {
        frag_q.push_str(" }");
    }
    frag_q.push_str(" }");
    let err = parser::parse_document(&frag_q).expect_err("deep inline fragments must fail");
    assert!(err.to_string().contains("maximum depth"));
}

#[test]
fn adversarial_recursive_input_and_fragment_cycles_never_hang_or_panic() {
    let schema_sdl = r#"
input NodeFilter {
  id: ID
  and: [NodeFilter!]
  or: [NodeFilter!]
  not: NodeFilter
}
input DirectSelfInput {
  selfRef: DirectSelfInput
}
type Query {
  search(filter: NodeFilter, d: DirectSelfInput): String
  id: ID!
}
"#;
    let schema = build_schema(&[Source::new("schema.graphql", schema_sdl)]).expect("schema");

    // 1. Recursive input types generate deterministically across all plugins
    let valid_ops = parse_documents(&[Source::new(
        "ops.graphql",
        "query Search($f: NodeFilter, $d: DirectSelfInput) { search(filter: $f, d: $d) }",
    )])
    .expect("parse");
    for plugins in [
        vec![Plugin::Typescript],
        vec![Plugin::TypescriptOperations, Plugin::TypedDocumentNode],
        vec![Plugin::TypescriptOperations, Plugin::TypescriptGenericSdk],
        vec![
            Plugin::TypescriptOperations,
            Plugin::TypescriptGraphqlRequest,
        ],
    ] {
        let a = generate_with(&schema, &valid_ops, &plugins, &CodegenConfig::default())
            .expect("recursive input must succeed");
        let b = generate_with(&schema, &valid_ops, &plugins, &CodegenConfig::default())
            .expect("second run must succeed");
        assert_eq!(a, b);
    }

    // 2. Fragment cycles: self-cycle, mutual 2-cycle, and 50-node ring cycle
    let mut ring = String::from("query Ring { ...F0 }\n");
    for i in 0..50 {
        let next = (i + 1) % 50;
        ring.push_str(&format!("fragment F{i} on Query {{ id ...F{next} }}\n"));
    }
    let cyclic_cases = [
        "query SelfCycle { ...A } fragment A on Query { id ...A }",
        "query TwoCycle { ...A } fragment A on Query { id ...B } fragment B on Query { id ...A }",
        ring.as_str(),
    ];

    let skip_cfg = CodegenConfig {
        skip_documents_validation: Some(SkipDocumentsValidation::Bool(true)),
        ..CodegenConfig::default()
    };
    let flatten_skip_cfg = CodegenConfig {
        skip_documents_validation: Some(SkipDocumentsValidation::Bool(true)),
        flatten_generated_types: true,
        ..CodegenConfig::default()
    };

    for doc_str in cyclic_cases {
        let docs = parse_documents(&[Source::new("cycle.graphql", doc_str)]).expect("parse");
        // Default validation must deterministically reject fragment cycles
        let v1 = validate_documents(&schema, &docs).expect_err("cycle must fail validation");
        let v2 = validate_documents(&schema, &docs).expect_err("cycle must fail deterministically");
        assert_eq!(v1, v2);
        assert!(v1.to_string().contains("Cannot spread fragment"));

        // Even with skipDocumentsValidation: true, NO emitter may stack overflow or loop infinitely!
        for cfg in [&skip_cfg, &flatten_skip_cfg] {
            for mode in [
                DocumentMode::DocumentNode,
                DocumentMode::DocumentNodeImportFragments,
                DocumentMode::GraphQLTag,
                DocumentMode::PlainString,
                DocumentMode::String,
            ] {
                let mut mcfg = cfg.clone();
                mcfg.document_mode = Some(mode);
                let _ = generate_with(&schema, &docs, &[Plugin::TypedDocumentNode], &mcfg);
                let _ = generate_with(&schema, &docs, &[Plugin::TypescriptGenericSdk], &mcfg);
                let _ = generate_with(&schema, &docs, &[Plugin::TypescriptGraphqlRequest], &mcfg);
                let _ = generate_with(&schema, &docs, &[Plugin::TypescriptOperations], &mcfg);
            }
        }

        // Audit must terminate cleanly without hanging on cyclic fragments
        let _ = audit_project(
            &[Source::new("schema.graphql", schema_sdl)],
            &[Source::new("cycle.graphql", doc_str)],
            &AuditOptions::default(),
        );
    }
}

#[test]
fn adversarial_diamond_fragment_dag_dos_bomb_terminates_quickly() {
    let schema_sdl = "type Query { id: ID! leaf: String }";
    let schema = build_schema(&[Source::new("schema.graphql", schema_sdl)]).expect("schema");

    // 26-level diamond DAG: F0 spreads F1 twice, F1 spreads F2 twice, ... => 2^26 = 67M paths!
    let mut doc = String::from("query DiamondBomb { ...F0 }\n");
    for i in 0..26 {
        let next = i + 1;
        doc.push_str(&format!(
            "fragment F{i} on Query {{ ...F{next} ...F{next} }}\n"
        ));
    }
    doc.push_str("fragment F26 on Query { id leaf }\n");

    let docs = parse_documents(&[Source::new("bomb.graphql", &doc)]).expect("parse");

    // Validation must succeed deterministically in linear time
    validate_documents(&schema, &docs).expect("acyclic diamond DAG is valid GraphQL");

    // Emitters must stay linear-time and never suffer exponential blowup
    for mode in [
        DocumentMode::DocumentNode,
        DocumentMode::DocumentNodeImportFragments,
        DocumentMode::GraphQLTag,
        DocumentMode::PlainString,
        DocumentMode::String,
    ] {
        let cfg = CodegenConfig {
            document_mode: Some(mode),
            ..CodegenConfig::default()
        };
        let tdn =
            generate_with(&schema, &docs, &[Plugin::TypedDocumentNode], &cfg).expect("tdn diamond");
        assert!(tdn.contains("DiamondBombDocument"));
        let req = generate_with(&schema, &docs, &[Plugin::TypescriptGraphqlRequest], &cfg)
            .expect("graphql-request diamond");
        assert!(req.contains("DiamondBomb"));
    }

    // Flattening optimizer must trip bounded work budget instead of OOMing
    let flatten_cfg = CodegenConfig {
        flatten_generated_types: true,
        ..CodegenConfig::default()
    };
    let res = generate_with(&schema, &docs, &[Plugin::TypedDocumentNode], &flatten_cfg);
    assert!(
        res.is_err(),
        "diamond fragment flattening bomb must hit bounded work limit"
    );

    // Audit must finish quickly within bounded step budget
    let audit = audit_project(
        &[Source::new("schema.graphql", schema_sdl)],
        &[Source::new("bomb.graphql", &doc)],
        &AuditOptions::default(),
    )
    .expect("audit diamond");
    assert_eq!(audit.summary.total, 0);
}

#[test]
fn adversarial_massive_union_and_interface_hierarchies_are_deterministic() {
    let mut sdl = String::new();
    // 40-level interface inheritance chain + 120-member union
    sdl.push_str("interface I0 { id: ID! }\n");
    for i in 1..40 {
        sdl.push_str(&format!(
            "interface I{i} implements I{} {{ id: ID! f{i}: String }}\n",
            i - 1
        ));
    }
    let mut members = Vec::with_capacity(120);
    for m in 0..120 {
        let iface = m % 40;
        let mut impls = Vec::new();
        for k in 0..=iface {
            impls.push(format!("I{k}"));
        }
        let mut fields = String::from("id: ID! ");
        for k in 1..=iface {
            fields.push_str(&format!("f{k}: String "));
        }
        sdl.push_str(&format!(
            "type Member{m} implements {} {{ {fields} code{m}: Int! }}\n",
            impls.join(" & ")
        ));
        members.push(format!("Member{m}"));
    }
    sdl.push_str(&format!("union MegaUnion = {}\n", members.join(" | ")));
    sdl.push_str("type Query { node: I0 item: MegaUnion }\n");

    let ops = r#"
query MegaQuery {
  node {
    id
    ... on I39 {
      f39
    }
    ... on Member119 {
      code119
    }
  }
  item {
    __typename
    ... on Member0 { id code0 }
    ... on Member60 { id code60 }
    ... on Member119 { id code119 }
  }
}
"#;

    let schema = build_schema(&[Source::new("mega.graphql", &sdl)]).expect("mega schema");
    let docs = parse_documents(&[Source::new("mega.ops.graphql", ops)]).expect("mega ops");

    let out1 = generate_with(
        &schema,
        &docs,
        &[
            Plugin::TypescriptOperations,
            Plugin::TypescriptGraphqlRequest,
        ],
        &CodegenConfig::default(),
    )
    .expect("mega graphql-request");
    let out2 = generate_with(
        &schema,
        &docs,
        &[
            Plugin::TypescriptOperations,
            Plugin::TypescriptGraphqlRequest,
        ],
        &CodegenConfig::default(),
    )
    .expect("mega graphql-request deterministic");
    assert_eq!(out1, out2);

    let fm1 = generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &CodegenConfig::default(),
        Some("possibleTypes.json"),
    )
    .expect("fragment-matcher");
    let fm2 = generate_with_output_path(
        &schema,
        &[],
        &[Plugin::FragmentMatcher],
        &CodegenConfig::default(),
        Some("possibleTypes.json"),
    )
    .expect("fragment-matcher deterministic");
    assert_eq!(fm1, fm2);
    assert!(fm1.contains("MegaUnion"));
}

#[test]
fn adversarial_escaped_block_strings_unicode_and_malformed_directives() {
    // Valid escaped triple-quote block strings in descriptions & arguments
    let valid_sdl = r####"
"""
Leading escaped triple quote: \"""
Middle escaped: foo \""" bar
Trailing backslashes: \\ \"""
"""
type Query {
  echo(
    text: String = """
      Line 1 with \""" quotes
      Line 2 with \\""" escaped
    """
  ): String
}
"####;
    let schema = build_schema(&[Source::new("block.graphql", valid_sdl)]).expect("valid block str");
    let docs = parse_documents(&[Source::new(
        "block_ops.graphql",
        "query Echo { echo(text: \"\"\"hello \\\"\"\" world\"\"\") }",
    )])
    .expect("parse escaped block string");
    let tdn = generate_with(
        &schema,
        &docs,
        &[Plugin::TypedDocumentNode],
        &CodegenConfig::default(),
    )
    .expect("tdn block string");
    assert!(tdn.contains(r#"hello \"\"\" world"#));

    let formatted = format_graphql(valid_sdl).expect("format escaped block string");
    assert_eq!(
        formatted,
        format_graphql(&formatted).expect("reformat escaped block string")
    );

    // Malformed strings, invalid unicode escapes, control chars, broken directives
    let malformed = [
        "query { a(x: \"\\uD800\") }",
        "query { a(x: \"\\u{110000}\") }",
        "query { a(x: \"\\u{}\") }",
        "query { a(x: \"\\u12\") }",
        "query { a(x: \"unterminated\n\") }",
        "query { a(x: \"\"\"unterminated block string) }",
        "query { a(x: \"\"\"\\\"",
        "query { a @ () }",
        "query { a @dir(x: ) }",
        "query { a @dir(@nested) }",
        "query { a @123invalid }",
        "type Q { a: String \0 }",
        "\u{FEFF}query { \u{0007} }",
        "directive @ on FIELD",
        "directive @dup on | |",
    ];
    for bad in malformed {
        let e1 = parser::parse_document(bad).expect_err("malformed input must fail");
        let e2 = parser::parse_document(bad).expect_err("malformed input must fail cleanly");
        assert_eq!(e1, e2, "deterministic error required for: {bad:?}");
    }
}

#[test]
fn adversarial_graphql_request_extension_validation_and_anonymous_op_handling() {
    let schema =
        build_schema(&[Source::new("s.graphql", "type Query { ok: Boolean! }")]).expect("schema");
    let named_docs =
        parse_documents(&[Source::new("q.graphql", "query Ok { ok }")]).expect("parse");

    // Valid extensions: .ts, .mts, .cts
    for ok_ext in ["sdk.ts", "sdk.mts", "sdk.cts", "-"] {
        let out = generate_with_output_path(
            &schema,
            &named_docs,
            &[
                Plugin::TypescriptOperations,
                Plugin::TypescriptGraphqlRequest,
            ],
            &CodegenConfig::default(),
            Some(ok_ext),
        )
        .expect("allowed extension must succeed");
        assert!(out.contains("export function getSdk("));
    }

    // Invalid extensions: .js, .tsx, .json
    for bad_ext in ["sdk.js", "sdk.tsx", "sdk.json", "sdk"] {
        let err = generate_with_output_path(
            &schema,
            &named_docs,
            &[Plugin::TypescriptGraphqlRequest],
            &CodegenConfig::default(),
            Some(bad_ext),
        )
        .expect_err("invalid extension must fail");
        assert!(err.to_string().contains("typescript-graphql-request"));
    }

    // Anonymous operations are skipped (matching upstream GraphQLRequestVisitor)
    let anon_docs = parse_documents(&[Source::new("q.graphql", "{ ok }")]).expect("parse");
    let out = generate_with_output_path(
        &schema,
        &anon_docs,
        &[Plugin::TypescriptGraphqlRequest],
        &CodegenConfig::default(),
        Some("sdk.ts"),
    )
    .expect("anonymous op should be ignored, not panic");
    assert!(out.contains("export function getSdk("));
    assert!(!out.contains("client.request"));
}

#[test]
fn adversarial_pathological_config_matrix_is_deterministic_and_panic_free() {
    let schema_sdl = r#"
scalar DateTime
enum Status { ACTIVE ARCHIVED }
interface Node { id: ID! }
type Item implements Node { id: ID! title: String! status: Status! createdAt: DateTime }
type Query { items: [Item!]! node(id: ID!): Node }
"#;
    let ops_sdl = r#"
fragment ItemFields on Item { id title status createdAt }
query GetItems { items { ...ItemFields } }
"#;
    let schema = build_schema(&[Source::new("s.graphql", schema_sdl)]).expect("schema");
    let docs = parse_documents(&[Source::new("o.graphql", ops_sdl)]).expect("ops");

    let doc_modes = [
        None,
        Some(DocumentMode::GraphQLTag),
        Some(DocumentMode::DocumentNode),
        Some(DocumentMode::DocumentNodeImportFragments),
        Some(DocumentMode::PlainString),
        Some(DocumentMode::String),
        Some(DocumentMode::External),
    ];
    let inline_modes = [
        InlineFragmentTypes::Inline,
        InlineFragmentTypes::Combine,
        InlineFragmentTypes::Mask,
    ];

    for doc_mode in doc_modes {
        for inline_mode in inline_modes {
            for (raw_request, use_type_imports, dedupe_fragments, immutable_types) in [
                (false, false, false, false),
                (true, true, true, true),
                (true, false, true, false),
                (false, true, false, true),
            ] {
                let mut cfg = CodegenConfig {
                    document_mode: doc_mode,
                    inline_fragment_types: inline_mode,
                    raw_request,
                    use_type_imports,
                    dedupe_fragments,
                    immutable_types,
                    avoid_optionals: AvoidOptionals::Bool(immutable_types),
                    extensions_type: Some("unknown".to_string()),
                    import_document_node_externally_from: Some("./documents".to_string()),
                    ..CodegenConfig::default()
                };
                cfg.scalars.insert(
                    "DateTime".to_string(),
                    graphql_codegen_core::ScalarMapping::Single("string".to_string()),
                );

                for plugins in [
                    vec![Plugin::TypescriptOperations, Plugin::TypedDocumentNode],
                    vec![
                        Plugin::TypescriptOperations,
                        Plugin::TypescriptGraphqlRequest,
                    ],
                    vec![Plugin::TypescriptOperations, Plugin::TypescriptGenericSdk],
                ] {
                    let r1 = generate_with(&schema, &docs, &plugins, &cfg);
                    let r2 = generate_with(&schema, &docs, &plugins, &cfg);
                    assert_eq!(r1, r2, "matrix output must be deterministic");
                    assert!(
                        r1.is_ok(),
                        "matrix config failed unexpectedly: {:?} {:?}",
                        doc_mode,
                        inline_mode
                    );
                }
            }
        }
    }
}

fn adversarial_token_soup() -> impl Strategy<Value = String> {
    prop::collection::vec(
        prop_oneof![
            Just("query".to_string()),
            Just("mutation".to_string()),
            Just("subscription".to_string()),
            Just("fragment".to_string()),
            Just("on".to_string()),
            Just("type".to_string()),
            Just("interface".to_string()),
            Just("union".to_string()),
            Just("input".to_string()),
            Just("enum".to_string()),
            Just("directive".to_string()),
            Just("extend".to_string()),
            Just("implements".to_string()),
            Just("{".to_string()),
            Just("}".to_string()),
            Just("(".to_string()),
            Just(")".to_string()),
            Just("[".to_string()),
            Just("]".to_string()),
            Just("...".to_string()),
            Just("@".to_string()),
            Just("$".to_string()),
            Just("!".to_string()),
            Just(":".to_string()),
            Just("=".to_string()),
            Just("|".to_string()),
            Just("&".to_string()),
            Just("\"\"\"\\\"".to_string()),
            Just("\"\"\"\\\"\"\"\"\"\"".to_string()),
            Just("\"\\u0041\"".to_string()),
            Just("\"\\uD800\"".to_string()),
            Just("# comment\n".to_string()),
            Just("a".to_string()),
            Just("F".to_string()),
            Just(" ".to_string()),
            Just("\r\n".to_string()),
        ],
        0..64,
    )
    .prop_map(|tokens| tokens.concat())
}

proptest! {
    #[test]
    fn fuzz_adversarial_token_soup_parser_formatter_validator_deterministic(
        s1 in adversarial_token_soup(),
        s2 in adversarial_token_soup(),
    ) {
        let p1 = parser::parse_document(&s1);
        let p2 = parser::parse_document(&s1);
        prop_assert_eq!(p1.is_ok(), p2.is_ok());
        if let (Err(e1), Err(e2)) = (&p1, &p2) {
            prop_assert_eq!(e1, e2);
        }

        if let Ok(formatted) = format_graphql(&s1) {
            let formatted2 = format_graphql(&formatted).expect("formatted must re-parse");
            prop_assert_eq!(formatted, formatted2);
        }

        let req = CodegenRequest {
            schema: vec![Source::new("s.graphql", s1.clone())],
            documents: vec![Source::new("d.graphql", s2.clone())],
            plugins: vec![
                Plugin::TypescriptOperations,
                Plugin::TypescriptGraphqlRequest,
            ],
            config: CodegenConfig::default(),
        };
        let r1 = generate(&req);
        let r2 = generate(&req);
        prop_assert_eq!(r1, r2);
    }

    #[test]
    fn fuzz_adversarial_block_strings_and_directives_never_panic(
        raw in "[\\x00-\\x7F\"\\\\@{}()\\[\\]$!:#\\r\\n]{0,128}",
    ) {
        let as_block = format!("query Q {{ f(x: \"\"\"{raw}\"\"\") }}");
        let r1 = parser::parse_document(&as_block);
        let r2 = parser::parse_document(&as_block);
        prop_assert_eq!(r1.is_ok(), r2.is_ok());

        let as_dir = format!("query Q {{ f @{raw} }}");
        let d1 = parser::parse_document(&as_dir);
        let d2 = parser::parse_document(&as_dir);
        prop_assert_eq!(d1.is_ok(), d2.is_ok());
    }

    #[test]
    fn fuzz_adversarial_graphql_request_and_tdn_config_matrix(
        doc_mode_idx in 0usize..7,
        inline_idx in 0usize..3,
        raw_request in any::<bool>(),
        use_type_imports in any::<bool>(),
        dedupe_fragments in any::<bool>(),
        pure_magic_comment in any::<bool>(),
        omit_op_suffix in any::<bool>(),
        add_typename in any::<bool>(),
        ext_type in prop_oneof![Just("any"), Just("unknown"), Just("Record<string, unknown>")],
    ) {
        let schema = build_schema(&[Source::new(
            "s.graphql",
            "enum Role { ADMIN USER }\ntype User { id: ID! role: Role! }\ntype Query { user(id: ID!): User }",
        )])
        .expect("schema");
        let docs = parse_documents(&[Source::new(
            "o.graphql",
            "fragment U on User { id role }\nquery GetUser($id: ID!) { user(id: $id) { ...U } }",
        )])
        .expect("docs");

        let doc_mode = match doc_mode_idx {
            0 => None,
            1 => Some(DocumentMode::GraphQLTag),
            2 => Some(DocumentMode::DocumentNode),
            3 => Some(DocumentMode::DocumentNodeImportFragments),
            4 => Some(DocumentMode::PlainString),
            5 => Some(DocumentMode::String),
            _ => Some(DocumentMode::External),
        };
        let inline_fragment_types = match inline_idx {
            0 => InlineFragmentTypes::Inline,
            1 => InlineFragmentTypes::Combine,
            _ => InlineFragmentTypes::Mask,
        };
        let cfg = CodegenConfig {
            document_mode: doc_mode,
            inline_fragment_types,
            raw_request,
            use_type_imports,
            dedupe_fragments,
            pure_magic_comment,
            omit_operation_suffix: omit_op_suffix,
            add_typename_to_selection_sets: add_typename,
            extensions_type: Some(ext_type.to_string()),
            import_document_node_externally_from: Some("./ops".to_string()),
            ..CodegenConfig::default()
        };

        let g1 = generate_with(
            &schema,
            &docs,
            &[Plugin::TypescriptOperations, Plugin::TypescriptGraphqlRequest],
            &cfg,
        );
        let g2 = generate_with(
            &schema,
            &docs,
            &[Plugin::TypescriptOperations, Plugin::TypescriptGraphqlRequest],
            &cfg,
        );
        prop_assert_eq!(g1.as_ref().ok(), g2.as_ref().ok());
        prop_assert!(g1.is_ok());

        let t1 = generate_with(
            &schema,
            &docs,
            &[Plugin::TypescriptOperations, Plugin::TypedDocumentNode],
            &cfg,
        );
        let t2 = generate_with(
            &schema,
            &docs,
            &[Plugin::TypescriptOperations, Plugin::TypedDocumentNode],
            &cfg,
        );
        prop_assert_eq!(t1.as_ref().ok(), t2.as_ref().ok());
        prop_assert!(t1.is_ok());
    }
}

#[test]
fn adversarial_cost_analyzer_handles_120_member_union_diamond_dag_and_alias_bombs() {
    let mut sdl = String::from(
        "directive @cost(weight: String!) on OBJECT | FIELD_DEFINITION\n\
         directive @listSize(assumedSize: Int, slicingArguments: [String!]) on FIELD_DEFINITION\n",
    );
    let mut members = Vec::with_capacity(120);
    for i in 0..120 {
        let extra = if i == 119 {
            " @cost(weight: \"50\")"
        } else {
            ""
        };
        sdl.push_str(&format!(
            "type Member{i}{extra} {{ id: ID! items(limit: Int): [Member{i}!]! @listSize(assumedSize: 10, slicingArguments: [\"limit\"]) }}\n"
        ));
        members.push(format!("Member{i}"));
    }
    sdl.push_str(&format!("union MegaUnion = {}\n", members.join(" | ")));
    sdl.push_str("type Query { search(limit: Int): [MegaUnion!]! @listSize(assumedSize: 10, slicingArguments: [\"limit\"]) }\n");

    let mut ops = String::from(
        "query MegaUnionQuery {\n  search(limit: 3) {\n    __typename\n    ... on Member0 { id }\n    ... on Member119 { id items(limit: 4) { id } }\n  }\n}\n",
    );
    ops.push_str("query AliasFlood {\n");
    for i in 0..80 {
        ops.push_str(&format!("  a{i}: search(limit: 1) {{ __typename }}\n"));
    }
    ops.push_str("}\n");

    let report = analyze_project_cost(
        &[Source::new("mega.graphql", sdl)],
        &[Source::new("ops.graphql", ops)],
        &CostOptions::default(),
    )
    .expect("cost analysis must succeed cleanly");
    assert!(!report.ok);
    let mega = report
        .operations
        .iter()
        .find(|o| o.operation_name == "MegaUnionQuery")
        .expect("MegaUnionQuery");
    // Member119 is strictly the worst branch: search(1) + 3 * (Member119(50) + id(1) + items(1 + 4*(Member119(50) + id(1))))
    // = 1 + 3 * (50 + 1 + 1 + 204) = 1 + 3 * 256 = 769
    assert_eq!(mega.cost, 769);
    assert!(mega
        .hotspots
        .iter()
        .any(|h| h.worst_branch.as_deref() == Some("Member119")));

    let sarif = cost_report_to_sarif(&report);
    let sarif_json = sarif.to_json_pretty().expect("sarif json");
    assert!(sarif_json.contains("MaxAliasesExceeded"));
}

#[test]
fn adversarial_migrate_plan_handles_recursive_inputs_and_cyclic_fragments() {
    let old_sdl = r#"
input FilterNode {
  and: [FilterNode!]
  or: [FilterNode!]
  legacyTerm: String
}
type Node {
  id: ID!
  legacyLabel: String
  parent: Node
}
type Query {
  search(filter: FilterNode): [Node!]!
}
"#;
    let new_sdl = r#"
input FilterNode {
  and: [FilterNode!]
  or: [FilterNode!]
  term: String!
}
type Node {
  id: ID!
  label: String!
  parent: Node
}
type Query {
  search(filter: FilterNode): [Node!]!
}
"#;
    let docs = vec![Source::new(
        "src/cyclic.graphql",
        "fragment A on Node { id legacyLabel parent { ...B } }\n\
         fragment B on Node { parent { ...A } }\n\
         query RecursiveSearch($f: FilterNode) { search(filter: $f) { ...A } }\n",
    )];
    let plan1 = plan_project_migration(
        &[Source::new("old.graphql", old_sdl)],
        &[Source::new("new.graphql", new_sdl)],
        &docs,
    )
    .expect("plan 1");
    let plan2 = plan_project_migration(
        &[Source::new("old.graphql", old_sdl)],
        &[Source::new("new.graphql", new_sdl)],
        &docs,
    )
    .expect("plan 2");
    assert_eq!(plan1, plan2);
    assert!(plan1.summary.affected_operations >= 1);
    let sarif = migration_plan_to_sarif(&plan1, "new.graphql");
    assert_eq!(sarif.version, "2.1.0");
    assert!(!sarif.runs[0].results.is_empty());
}
