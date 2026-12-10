# Parity Scoreboard — graphql-codegen-rs

Upstream target: `@graphql-codegen/cli (TypeScript/Node.js)`

Oracle packages: `@graphql-codegen/add@8.0.0`, `@graphql-codegen/cli@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/introspection@7.0.0`, `@graphql-codegen/named-operations-object@5.0.0`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-apollo-client-helpers@5.0.0`, `@graphql-codegen/typescript-document-nodes@7.0.0`, `@graphql-codegen/typescript-generic-sdk@6.0.1`, `@graphql-codegen/typescript-graphql-request@8.0.2`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `graphql-request@7.4.0`, `typescript@7.0.2`

**Live Oracle + Recorded Corpus Score:** `310/310` (100.0%) — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-generic-sdk`, `typescript-graphql-request`, `typescript-resolvers`, `named-operations-object`, `typescript-apollo-client-helpers`, `typescript-document-nodes`, `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `add`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, Federation v2, plus `typescript-vue-apollo` & `typescript-react-apollo` strict `tsc` verification

**TypeScript Strict Verification (`tsc --noEmit --strict`):** `902/902` generated & consumer files passed

| Case | Category | Mode | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |
|---|---|---|---|---:|---:|---|---|
| `01_shop_scalars` | scalars | standard | PASS | 776 | 27.12 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1745 bytes) + tsc --noEmit --strict OK |
| `02_audit_scalar_mappings` | scalars | standard | PASS | 336 | 45.39 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1940 bytes) + tsc --noEmit --strict OK |
| `03_fulfillment_enums` | enums | standard | PASS | 310 | 26.20 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1755 bytes) + tsc --noEmit --strict OK |
| `04_support_enum_types` | enums | standard | PASS | 296 | 25.73 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1361 bytes) + tsc --noEmit --strict OK |
| `05_survey_list_nullability` | nullability | standard | PASS | 357 | 27.75 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1683 bytes) + tsc --noEmit --strict OK |
| `06_shipping_input_defaults` | inputs | standard | PASS | 364 | 51.53 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2055 bytes) + tsc --noEmit --strict OK |
| `07_crm_recursive_filters` | inputs | standard | PASS | 337 | 27.31 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1872 bytes) + tsc --noEmit --strict OK |
| `08_library_interface_inheritance` | interfaces | standard | PASS | 484 | 25.02 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2501 bytes) + tsc --noEmit --strict OK |
| `09_marketplace_union` | unions | standard | PASS | 325 | 30.90 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `10_admin_schema_directives` | directives | standard | PASS | 346 | 19.08 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2020 bytes) + tsc --noEmit --strict OK |
| `11_blog_nested_fragments` | fragments | standard | PASS | 402 | 58.09 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1895 bytes) + tsc --noEmit --strict OK |
| `12_media_conditional_selections` | directives | standard | PASS | 378 | 42.58 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1634 bytes) + tsc --noEmit --strict OK |
| `13_relay_catalog` | relay | standard | PASS | 449 | 19.41 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2249 bytes) + tsc --noEmit --strict OK |
| `14_warehouse_custom_roots` | schema | standard | PASS | 390 | 32.02 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2015 bytes) + tsc --noEmit --strict OK |
| `15_storefront_query_extension` | operations | standard | PASS | 298 | 28.95 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1355 bytes) + tsc --noEmit --strict OK |
| `16_order_edge_names` | naming | standard | PASS | 299 | 23.11 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1408 bytes) + tsc --noEmit --strict OK |
| `17_chat_subscription` | operations | standard | PASS | 460 | 38.74 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2462 bytes) + tsc --noEmit --strict OK |
| `18_route_nested_variables` | variables | standard | PASS | 312 | 21.71 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1647 bytes) + tsc --noEmit --strict OK |
| `19_billing_schema_only` | schema | standard | PASS | 276 | 22.38 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1239 bytes) + tsc --noEmit --strict OK |
| `20_newsroom_fragment_query` | fragments | standard | PASS | 491 | 14.26 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2113 bytes) + tsc --noEmit --strict OK |
| `21_calendar_mapped_events` | scalars | standard | PASS | 336 | 16.24 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1719 bytes) + tsc --noEmit --strict OK |
| `22_inventory_mutation_batches` | operations | standard | PASS | 382 | 19.71 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2139 bytes) + tsc --noEmit --strict OK |
| `23_avoid_optionals_bool` | config | standard | PASS | 511 | 49.57 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3104 bytes) + tsc --noEmit --strict OK |
| `24_avoid_optionals_granular` | config | standard | PASS | 507 | 25.69 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3111 bytes) + tsc --noEmit --strict OK |
| `25_immutable_types` | config | standard | PASS | 1678 | 17.42 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3561 bytes) + tsc --noEmit --strict OK |
| `26_use_type_imports` | config | standard | PASS | 644 | 27.77 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3121 bytes) + tsc --noEmit --strict OK |
| `27_skip_and_non_optional_typename` | config | standard | PASS | 514 | 13.98 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3155 bytes) + tsc --noEmit --strict OK |
| `28_const_enums` | enums | standard | PASS | 537 | 15.16 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3128 bytes) + tsc --noEmit --strict OK |
| `29_enums_as_const` | enums | standard | PASS | 512 | 14.98 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3162 bytes) + tsc --noEmit --strict OK |
| `30_strict_scalars_mapped` | scalars | standard | PASS | 504 | 28.88 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `31_default_scalar_type` | scalars | standard | PASS | 526 | 37.63 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `32_dedupe_fragments` | fragments | standard | PASS | 517 | 59.52 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2716 bytes) + tsc --noEmit --strict OK |
| `33_extract_ts_tsx` | extractor | standard | PASS | 525 | 23.58 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2936 bytes) + tsc --noEmit --strict OK |
| `34_extract_vue_sfc` | extractor | standard | PASS | 425 | 22.29 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2558 bytes) + tsc --noEmit --strict OK |
| `35_client_preset_docnode` | client-preset | client-preset | PASS | 482 | 23.65 | PASS | exact byte-for-byte match (4 files, 15 symbols, 11105 bytes) + tsc --noEmit --strict project OK |
| `36_client_preset_string` | client-preset | client-preset | PASS | 413 | 18.09 | PASS | exact byte-for-byte match (4 files, 14 symbols, 8625 bytes) + tsc --noEmit --strict project OK |
| `37_near_operation_file` | near-operation-file | near-operation-file | PASS | 508 | 36.77 | PASS | exact byte-for-byte match (3 files, 21 symbols, 2437 bytes) + tsc --noEmit --strict project OK |
| `38_introspection_json` | introspection | standard | PASS | 896 | 30.27 | PASS | exact byte-for-byte match (2 files, 24 symbols, 3592 bytes) + tsc --noEmit --strict OK |
| `39_http_introspection_live` | introspection | standard | PASS | 1741 | 41.72 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2840 bytes) + tsc --noEmit --strict OK |
| `40_multifile_schema_extend` | schema | standard | PASS | 617 | 38.71 | PASS | exact byte-for-byte match (2 files, 23 symbols, 3120 bytes) + tsc --noEmit --strict OK |
| `41_pre_resolve_types_false` | config | standard | PASS | 483 | 25.11 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2271 bytes) + tsc --noEmit --strict OK |
| `42_only_operation_types` | config | standard | PASS | 391 | 23.33 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1516 bytes) + tsc --noEmit --strict OK |
| `43_types_prefix_suffix` | naming | standard | PASS | 529 | 22.10 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2841 bytes) + tsc --noEmit --strict OK |
| `44_naming_convention` | naming | standard | PASS | 411 | 22.07 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2199 bytes) + tsc --noEmit --strict OK |
| `45_add_banner_and_codegen_ts` | config | standard | PASS | 305 | 31.07 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `46_federation_v2_subgraph` | federation | standard | PASS | 739 | 52.01 | PASS | exact byte-for-byte match (2 files, 27 symbols, 3962 bytes) + tsc --noEmit --strict OK |
| `47_github_style_graph` | enterprise | standard | PASS | 2790 | 48.04 | PASS | exact byte-for-byte match (2 files, 73 symbols, 13590 bytes) + tsc --noEmit --strict OK |
| `48_ecommerce_storefront_graph` | enterprise | standard | PASS | 2749 | 52.21 | PASS | exact byte-for-byte match (2 files, 59 symbols, 11606 bytes) + tsc --noEmit --strict OK |
| `49_analytics_filters_graph` | enterprise | standard | PASS | 1236 | 68.48 | PASS | exact byte-for-byte match (2 files, 43 symbols, 10700 bytes) + tsc --noEmit --strict OK |
| `50_typed_document_node_ops` | typed-document-node | typed-document-node | PASS | 703 | 22.63 | PASS | exact byte-for-byte match (2 files, 26 symbols, 7680 bytes) + tsc --noEmit --strict project OK |
| `51_typed_document_node_directives` | typed-document-node | typed-document-node | PASS | 641 | 26.74 | PASS | exact byte-for-byte match (2 files, 20 symbols, 7409 bytes) + tsc --noEmit --strict project OK |
| `52_typed_document_node_typename_pure` | typed-document-node | typed-document-node | PASS | 533 | 16.02 | PASS | exact byte-for-byte match (2 files, 17 symbols, 5057 bytes) + tsc --noEmit --strict project OK |
| `53_typed_document_node_custom_vars` | typed-document-node | typed-document-node | PASS | 355 | 22.44 | PASS | exact byte-for-byte match (2 files, 20 symbols, 5267 bytes) + tsc --noEmit --strict project OK |
| `54_typed_document_node_string_mode` | typed-document-node | typed-document-node | PASS | 424 | 23.98 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2723 bytes) + tsc --noEmit --strict project OK |
| `55_typed_document_node_fragments` | typed-document-node | typed-document-node | PASS | 967 | 32.42 | PASS | exact byte-for-byte match (2 files, 23 symbols, 11107 bytes) + tsc --noEmit --strict project OK |
| `56_vue_apollo_composables` | vue-apollo | vue-apollo | PASS | 1404 | 51.14 | PASS | exact byte-for-byte match (3 files, 55 symbols, 16168 bytes) + tsc --noEmit --strict project OK |
| `57_react_apollo_hooks` | react-apollo | react-apollo | PASS | 1438 | 41.88 | PASS | exact byte-for-byte match (3 files, 65 symbols, 14355 bytes) + tsc --noEmit --strict project OK |
| `58_incremental_cache_noop` | cache | standard | PASS | 398 | 12.40 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1845 bytes) + tsc --noEmit --strict OK |
| `59_custom_directives_and_descriptions` | directives | standard | PASS | 541 | 14.95 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3996 bytes) + tsc --noEmit --strict OK |
| `60_stress_2000_types_enterprise` | stress | standard | PASS | 99412 | 1273.36 | PASS | exact byte-for-byte match (2 files, 4415 symbols, 868324 bytes) + tsc --noEmit --strict OK |
| `61_resolvers_basic_crud` | resolvers | resolvers | PASS | 448 | 14.73 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8483 bytes) + tsc --noEmit --strict project OK |
| `62_resolvers_context_type` | resolvers | resolvers | PASS | 164 | 10.25 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5953 bytes) + tsc --noEmit --strict project OK |
| `63_resolvers_mappers_models` | resolvers | resolvers | PASS | 211 | 7.88 | PASS | exact byte-for-byte match (1 files, 31 symbols, 6891 bytes) + tsc --noEmit --strict project OK |
| `64_resolvers_unions_interfaces` | resolvers | resolvers | PASS | 644 | 8.82 | PASS | exact byte-for-byte match (1 files, 42 symbols, 9560 bytes) + tsc --noEmit --strict project OK |
| `65_resolvers_subscriptions` | resolvers | resolvers | PASS | 397 | 7.68 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6816 bytes) + tsc --noEmit --strict project OK |
| `66_resolvers_federation_reference` | resolvers | resolvers | PASS | 476 | 12.06 | PASS | exact byte-for-byte match (1 files, 33 symbols, 8179 bytes) + tsc --noEmit --strict project OK |
| `67_fragment_matcher_possible_types` | fragment-matcher | fragment-matcher | PASS | 126 | 10.28 | PASS | exact byte-for-byte match (2 files, 2 symbols, 631 bytes) + tsc --noEmit --strict project OK |
| `68_enum_values_custom_map` | enums | standard | PASS | 465 | 16.13 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1711 bytes) + tsc --noEmit --strict project OK |
| `69_scalar_external_imports` | scalars | standard | PASS | 447 | 14.27 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2198 bytes) + tsc --noEmit --strict project OK |
| `70_omit_and_custom_op_suffix` | naming | standard | PASS | 461 | 11.65 | PASS | exact byte-for-byte match (2 files, 19 symbols, 1888 bytes) + tsc --noEmit --strict OK |
| `71_declaration_kind_interface` | config | standard | PASS | 384 | 13.96 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1751 bytes) + tsc --noEmit --strict OK |
| `72_custom_maybe_value` | config | standard | PASS | 423 | 14.90 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2049 bytes) + tsc --noEmit --strict OK |
| `73_export_fragment_spread_subtypes` | fragments | standard | PASS | 365 | 12.65 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1693 bytes) + tsc --noEmit --strict project OK |
| `74_fullstack_schema_ops_and_resolvers` | fullstack | fullstack | PASS | 914 | 27.59 | PASS | exact byte-for-byte match (4 files, 52 symbols, 13020 bytes) + tsc --noEmit --strict project OK |
| `75_stress_resolvers_500_types` | stress | resolvers | PASS | 26316 | 235.18 | PASS | exact byte-for-byte match (1 files, 1164 symbols, 362669 bytes) + tsc --noEmit --strict project OK |
| `76_dedupe_operation_suffix` | naming | standard | PASS | 617 | 14.61 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1660 bytes) + tsc --noEmit --strict OK |
| `77_introspection_queries` | regression | standard | PASS | 891 | 24.17 | PASS | exact byte-for-byte match (2 files, 26 symbols, 14145 bytes) + tsc --noEmit --strict OK |
| `78_client_preset_plain_graphql` | regression | client-preset | PASS | 373 | 19.28 | PASS | exact byte-for-byte match (4 files, 12 symbols, 8301 bytes) + tsc --noEmit --strict project OK |
| `79_vue_sfc_script_order_and_regex` | regression | client-preset | PASS | 334 | 26.99 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8275 bytes) + tsc --noEmit --strict project OK |
| `80_template_interpolations_pluck` | regression | client-preset | PASS | 410 | 19.82 | PASS | exact byte-for-byte match (4 files, 14 symbols, 9945 bytes) + tsc --noEmit --strict project OK |
| `81_include_skip_conditional_fields` | regression | standard | PASS | 521 | 26.51 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1787 bytes) + tsc --noEmit --strict OK |
| `82_interface_implements_interface` | regression | standard | PASS | 641 | 17.33 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2670 bytes) + tsc --noEmit --strict OK |
| `83_block_strings_and_unicode_escapes` | regression | typed-document-node | PASS | 346 | 14.20 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2641 bytes) + tsc --noEmit --strict project OK |
| `84_deep_nesting_dos_guard` | regression | standard | PASS | 214 | 17.13 | - | rejected cleanly as expected: operations.graphql: Syntax Error (1:531): Document nesting exceeds the maximum depth of 128. |
| `85_skip_typename_for_root` | config | standard | PASS | 508 | 16.15 | PASS | exact byte-for-byte match (2 files, 18 symbols, 1854 bytes) + tsc --noEmit --strict OK |
| `86_strict_scalars_unmapped_error` | scalars | standard | PASS | 151 | 18.40 | - | rejected cleanly as expected: invalid configuration: Unknown scalar type UnmappedMoney. Please override it using the "scalars" configuration field! |
| `87_array_input_coercion_false` | config | standard | PASS | 298 | 16.16 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1868 bytes) + tsc --noEmit --strict OK |
| `88_future_proof_enums_and_unions` | config | standard | PASS | 373 | 12.77 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1795 bytes) + tsc --noEmit --strict OK |
| `89_future_proof_enums_as_types_immutable` | config | standard | PASS | 347 | 20.28 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1920 bytes) + tsc --noEmit --strict OK |
| `90_stress_200_types` | stress | standard | PASS | 10202 | 201.33 | PASS | exact byte-for-byte match (2 files, 474 symbols, 89095 bytes) + tsc --noEmit --strict OK |
| `91_stress_1000_types` | stress | standard | PASS | 60677 | 700.04 | PASS | exact byte-for-byte match (2 files, 2270 symbols, 447028 bytes) + tsc --noEmit --strict OK |
| `92_stress_500_vue_ts_files` | stress | standard | PASS | 33043 | 2679.81 | PASS | exact byte-for-byte match (2 files, 1023 symbols, 155533 bytes) + tsc --noEmit --strict OK |
| `93_use_implementing_types` | interfaces | standard | PASS | 467 | 20.12 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1803 bytes) + tsc --noEmit --strict OK |
| `94_inline_fragment_types_combine` | fragments | standard | PASS | 279 | 15.04 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1946 bytes) + tsc --noEmit --strict OK |
| `95_inline_fragment_types_mask` | fragments | standard | PASS | 319 | 11.94 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1576 bytes) + tsc --noEmit --strict OK |
| `96_merge_fragment_types_small_and_large` | fragments | standard | PASS | 364 | 13.93 | PASS | exact byte-for-byte match (2 files, 19 symbols, 2777 bytes) + tsc --noEmit --strict OK |
| `97_avoid_optionals_full_granular` | config | standard | PASS | 228 | 16.40 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1657 bytes) + tsc --noEmit --strict OK |
| `98_naming_convention_granular_underscore` | naming | standard | PASS | 182 | 11.28 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `99_naming_convention_transform_underscore_true` | naming | standard | PASS | 239 | 10.81 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1362 bytes) + tsc --noEmit --strict OK |
| `100_schema_ast_basic_and_deprecated` | schema-ast | schema-ast | PASS | 123 | 16.13 | - | exact byte-for-byte match (1 files, 5 symbols, 750 bytes) |
| `101_schema_ast_include_directives` | schema-ast | schema-ast | PASS | 88 | 25.73 | - | exact byte-for-byte match (1 files, 2 symbols, 573 bytes) |
| `102_schema_ast_introspection_and_federation` | schema-ast | schema-ast | PASS | 148 | 20.03 | - | exact byte-for-byte match (1 files, 10 symbols, 7257 bytes) |
| `103_enterprise_mega_schema_multiframework` | enterprise | standard | PASS | 5499 | 392.65 | PASS | exact byte-for-byte match (2 files, 296 symbols, 74268 bytes) + tsc --noEmit --strict OK |
| `104_only_operation_types_and_pre_resolve_false` | config | standard | PASS | 421 | 20.23 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `105_client_preset_no_fragment_masking` | presets | client-preset | PASS | 369 | 53.44 | PASS | exact byte-for-byte match (3 files, 11 symbols, 5006 bytes) + tsc --noEmit --strict project OK |
| `106_client_preset_custom_unmask_function` | presets | client-preset | PASS | 275 | 73.41 | PASS | exact byte-for-byte match (4 files, 12 symbols, 9155 bytes) + tsc --noEmit --strict project OK |
| `107_client_preset_persisted_documents_docnode` | presets | client-preset | PASS | 899 | 41.19 | PASS | exact byte-for-byte match (5 files, 18 symbols, 16266 bytes) + tsc --noEmit --strict project OK |
| `108_client_preset_persisted_documents_string_mode` | presets | client-preset | PASS | 540 | 31.41 | PASS | exact byte-for-byte match (5 files, 12 symbols, 7899 bytes) + tsc --noEmit --strict project OK |
| `109_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 473 | 45.06 | PASS | exact byte-for-byte match (5 files, 8 symbols, 7169 bytes) + tsc --noEmit --strict project OK |
| `110_client_preset_persisted_sha1_and_defer` | presets | client-preset | PASS | 532 | 37.86 | PASS | exact byte-for-byte match (5 files, 11 symbols, 9627 bytes) + tsc --noEmit --strict project OK |
| `111_client_preset_vue_tsx_string_mode_enums` | presets | client-preset | PASS | 476 | 59.33 | PASS | exact byte-for-byte match (4 files, 12 symbols, 7834 bytes) + tsc --noEmit --strict project OK |
| `112_near_op_folder_and_custom_extension` | presets | near-operation-file | PASS | 633 | 59.01 | PASS | exact byte-for-byte match (3 files, 25 symbols, 2787 bytes) + tsc --noEmit --strict project OK |
| `113_near_op_cross_dir_fragment_imports_combine` | presets | near-operation-file | PASS | 691 | 83.07 | PASS | exact byte-for-byte match (3 files, 27 symbols, 3044 bytes) + tsc --noEmit --strict project OK |
| `114_near_op_cross_dir_fragment_imports_mask` | presets | near-operation-file | PASS | 607 | 42.98 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2738 bytes) + tsc --noEmit --strict project OK |
| `115_near_op_vue_ts_tsx_colocated` | presets | near-operation-file | PASS | 740 | 59.91 | PASS | exact byte-for-byte match (4 files, 28 symbols, 3349 bytes) + tsc --noEmit --strict project OK |
| `116_near_op_nested_base_types_path` | presets | near-operation-file | PASS | 563 | 58.80 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2629 bytes) + tsc --noEmit --strict project OK |
| `117_federation_v2_subgraph_typescript_and_ops` | federation | standard | PASS | 587 | 78.36 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2157 bytes) + tsc --noEmit --strict OK |
| `118_federation_v2_subgraph_resolvers_link` | federation | resolvers | PASS | 721 | 68.10 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10395 bytes) + tsc --noEmit --strict project OK |
| `119_federation_v2_entities_service_fullstack` | federation | fullstack | PASS | 988 | 75.23 | PASS | exact byte-for-byte match (4 files, 63 symbols, 15969 bytes) + tsc --noEmit --strict project OK |
| `120_federation_v2_interface_key_and_non_resolvable` | federation | resolvers | PASS | 526 | 42.40 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10819 bytes) + tsc --noEmit --strict project OK |
| `121_validator_cyclic_fragment_spread_error` | validation | standard | PASS | 234 | 31.29 | - | rejected cleanly as expected: GraphQL document validation failed: 8:3: error [NoFragmentCycles]: Cannot spread fragment "FragA" within itself via "FragB". (see also: 3:3) |
| `122_validator_invalid_variable_and_unknown_field_error` | validation | standard | PASS | 192 | 27.78 | - | rejected cleanly as expected: GraphQL document validation failed: 1:29: error [VariablesAreInputTypes]: Variable "$userObj" cannot be non-input type "User!". |
| `123_resolvers_mappers_default_alias_generics` | resolvers | resolvers | PASS | 558 | 24.68 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10413 bytes) + tsc --noEmit --strict project OK |
| `124_resolvers_mappers_interface_union_enum` | resolvers | resolvers | PASS | 543 | 26.08 | PASS | exact byte-for-byte match (1 files, 49 symbols, 11031 bytes) + tsc --noEmit --strict project OK |
| `125_resolvers_default_mapper_placeholder` | resolvers | resolvers | PASS | 771 | 19.27 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11653 bytes) + tsc --noEmit --strict project OK |
| `126_resolvers_default_mapper_external_module` | resolvers | resolvers | PASS | 806 | 16.43 | PASS | exact byte-for-byte match (1 files, 50 symbols, 12045 bytes) + tsc --noEmit --strict project OK |
| `127_resolvers_root_value_and_default_context` | resolvers | resolvers | PASS | 259 | 16.17 | PASS | exact byte-for-byte match (1 files, 30 symbols, 5710 bytes) + tsc --noEmit --strict project OK |
| `128_resolvers_custom_resolver_fn_and_callable` | resolvers | resolvers | PASS | 730 | 25.16 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11461 bytes) + tsc --noEmit --strict project OK |
| `129_resolvers_custom_resolver_fn_inline_and_wrapper` | resolvers | resolvers | PASS | 258 | 12.82 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5515 bytes) + tsc --noEmit --strict project OK |
| `130_resolvers_avoid_optionals_bool_and_granular` | resolvers | resolvers | PASS | 673 | 35.80 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11296 bytes) + tsc --noEmit --strict project OK |
| `131_resolvers_federation_mappers_callable_avoid_opt` | federation | resolvers | PASS | 614 | 27.77 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10582 bytes) + tsc --noEmit --strict project OK |
| `132_numeric_enums_and_enum_values` | config | standard | PASS | 401 | 25.11 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1622 bytes) + tsc --noEmit --strict OK |
| `133_const_enums_and_immutable_types_combo` | config | standard | PASS | 443 | 24.26 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2443 bytes) + tsc --noEmit --strict OK |
| `134_declaration_kind_object_granular` | config | standard | PASS | 447 | 28.13 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2142 bytes) + tsc --noEmit --strict OK |
| `135_declaration_kind_interface_with_operations` | config | standard | PASS | 402 | 27.61 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2009 bytes) + tsc --noEmit --strict OK |
| `136_export_subtypes_omit_result_dedupe_combo` | config | standard | PASS | 676 | 37.65 | PASS | exact byte-for-byte match (2 files, 25 symbols, 2567 bytes) + tsc --noEmit --strict OK |
| `137_jsdoc_escaping_multiline_and_deprecated` | schema | standard | PASS | 540 | 48.77 | PASS | exact byte-for-byte match (2 files, 15 symbols, 3495 bytes) + tsc --noEmit --strict OK |
| `138_recursive_inputs_mutually_nested_union_interface_directives` | operations | standard | PASS | 894 | 69.41 | PASS | exact byte-for-byte match (2 files, 37 symbols, 5358 bytes) + tsc --noEmit --strict OK |
| `139_extract_vue3_script_setup_generics` | extraction | standard | PASS | 232 | 35.48 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1395 bytes) + tsc --noEmit --strict OK |
| `140_extract_ts_tsx_generics_casts_nested_templates` | extraction | standard | PASS | 318 | 27.18 | PASS | exact byte-for-byte match (2 files, 22 symbols, 2109 bytes) + tsc --noEmit --strict OK |
| `141_client_preset_vue3_generics_and_tsx_casts` | presets | client-preset | PASS | 269 | 28.82 | PASS | exact byte-for-byte match (4 files, 14 symbols, 10439 bytes) + tsc --noEmit --strict project OK |
| `142_fullstack_mappers_numeric_enums_vue_generics` | fullstack | fullstack | PASS | 471 | 27.39 | PASS | exact byte-for-byte match (4 files, 48 symbols, 11321 bytes) + tsc --noEmit --strict project OK |
| `143_introspection_default_and_directives` | introspection | introspection | PASS | 784 | 11.40 | - | exact byte-for-byte match (1 files, 0 symbols, 56998 bytes) |
| `144_introspection_full_options_specified_by_schema_desc` | introspection | introspection | PASS | 1099 | 11.19 | - | exact byte-for-byte match (1 files, 0 symbols, 58014 bytes) |
| `145_introspection_minified_no_descriptions` | introspection | introspection | PASS | 791 | 9.86 | - | exact byte-for-byte match (1 files, 0 symbols, 22435 bytes) |
| `146_introspection_federation_remove_spec` | federation | introspection | PASS | 712 | 11.38 | - | exact byte-for-byte match (1 files, 0 symbols, 44322 bytes) |
| `147_introspection_bidirectional_roundtrip` | introspection | introspection-roundtrip | PASS | 2106 | 6398.54 | PASS | exact byte-for-byte match (3 files, 26 symbols, 54542 bytes) + tsc --noEmit --strict OK |
| `148_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 852 | 40.32 | PASS | exact byte-for-byte match (5 files, 16 symbols, 12441 bytes) + tsc --noEmit --strict project OK |
| `149_client_preset_persisted_sha1_string_mode` | presets | client-preset | PASS | 399 | 26.39 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7643 bytes) + tsc --noEmit --strict project OK |
| `150_inline_fragment_types_mask_standalone` | operations | standard | PASS | 527 | 42.10 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2378 bytes) + tsc --noEmit --strict OK |
| `151_merge_fragment_types_overlapping_unions_interfaces` | operations | standard | PASS | 532 | 50.02 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2164 bytes) + tsc --noEmit --strict OK |
| `152_flatten_generated_types_operations_and_tdn` | operations | typed-document-node | PASS | 663 | 50.45 | PASS | exact byte-for-byte match (2 files, 15 symbols, 4025 bytes) + tsc --noEmit --strict project OK |
| `153_flatten_generated_types_include_fragments` | operations | standard | PASS | 536 | 28.24 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1812 bytes) + tsc --noEmit --strict OK |
| `154_fragment_matcher_v3_explicit_typing_es2015` | fragment-matcher | fragment-matcher | PASS | 105 | 24.81 | PASS | exact byte-for-byte match (3 files, 2 symbols, 941 bytes) + tsc --noEmit --strict project OK |
| `155_fragment_matcher_v3_commonjs_module` | fragment-matcher | fragment-matcher | PASS | 86 | 12.44 | - | exact byte-for-byte match (2 files, 0 symbols, 286 bytes) |
| `156_add_plugin_prepend_content_append_multi_pipeline` | plugins | typed-document-node | PASS | 331 | 36.04 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1980 bytes) + tsc --noEmit --strict project OK |
| `157_multi_target_four_simultaneous_outputs` | fullstack | multi-target | PASS | 1438 | 85.77 | PASS | exact byte-for-byte match (8 files, 54 symbols, 61807 bytes) + tsc --noEmit --strict project OK |
| `158_ecosystem_github_v4_relay_client_preset` | ecosystem | client-preset | PASS | 1927 | 179.75 | PASS | exact byte-for-byte match (5 files, 24 symbols, 24426 bytes) + tsc --noEmit --strict project OK |
| `159_ecosystem_shopify_storefront_multi_target` | ecosystem | multi-target | PASS | 4823 | 148.20 | PASS | exact byte-for-byte match (8 files, 137 symbols, 149025 bytes) + tsc --noEmit --strict project OK |
| `160_ecosystem_hasura_aggregates_bool_exp_subscriptions` | ecosystem | typed-document-node | PASS | 933 | 65.83 | PASS | exact byte-for-byte match (2 files, 63 symbols, 20813 bytes) + tsc --noEmit --strict project OK |
| `161_ecosystem_linear_issues_workflows_client_preset` | ecosystem | client-preset | PASS | 1124 | 110.08 | PASS | exact byte-for-byte match (5 files, 22 symbols, 18311 bytes) + tsc --noEmit --strict project OK |
| `162_ecosystem_apollo_federation_v2_multi_subgraph_resolvers` | federation | fullstack | PASS | 1926 | 112.94 | PASS | exact byte-for-byte match (4 files, 56 symbols, 19481 bytes) + tsc --noEmit --strict project OK |
| `163_ecosystem_github_v4_near_operation_file` | ecosystem | near-operation-file | PASS | 2265 | 155.43 | PASS | exact byte-for-byte match (6 files, 80 symbols, 13343 bytes) + tsc --noEmit --strict project OK |
| `164_ecosystem_shopify_storefront_introspection_roundtrip` | ecosystem | introspection-roundtrip | PASS | 4247 | 133.86 | PASS | exact byte-for-byte match (3 files, 52 symbols, 108401 bytes) + tsc --noEmit --strict OK |
| `165_oneof_input_unions_standard` | oneOf | standard | PASS | 616 | 42.50 | PASS | exact byte-for-byte match (2 files, 20 symbols, 3698 bytes) + tsc --noEmit --strict OK |
| `166_oneof_immutable_avoid_optionals_prefix_suffix` | oneOf | standard | PASS | 363 | 41.17 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2417 bytes) + tsc --noEmit --strict OK |
| `167_oneof_fullstack_resolvers_and_tdn` | oneOf | fullstack | PASS | 710 | 59.37 | PASS | exact byte-for-byte match (4 files, 46 symbols, 10219 bytes) + tsc --noEmit --strict project OK |
| `168_oneof_introspection_roundtrip` | oneOf | introspection-roundtrip | PASS | 1163 | 163.69 | PASS | exact byte-for-byte match (3 files, 12 symbols, 41305 bytes) + tsc --noEmit --strict OK |
| `169_custom_root_extend_schema_fullstack` | schema | fullstack | PASS | 854 | 39.61 | PASS | exact byte-for-byte match (4 files, 50 symbols, 12981 bytes) + tsc --noEmit --strict project OK |
| `170_custom_root_extend_schema_multi_target` | schema | multi-target | PASS | 1039 | 71.52 | PASS | exact byte-for-byte match (7 files, 47 symbols, 54330 bytes) + tsc --noEmit --strict project OK |
| `171_document_mode_external_import_path` | typed-document-node | typed-document-node | PASS | 430 | 41.76 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1406 bytes) + tsc --noEmit --strict project OK |
| `172_document_mode_external_near_operation_file` | near-operation-file | near-operation-file | PASS | 550 | 31.90 | PASS | exact byte-for-byte match (4 files, 20 symbols, 2243 bytes) + tsc --noEmit --strict project OK |
| `173_extract_all_fields_to_types_standard` | operations | standard | PASS | 564 | 28.36 | PASS | exact byte-for-byte match (2 files, 26 symbols, 2852 bytes) + tsc --noEmit --strict OK |
| `174_extract_all_fields_prefix_suffix_interface_override` | operations | standard | PASS | 378 | 37.14 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2052 bytes) + tsc --noEmit --strict OK |
| `175_extract_all_fields_compact_and_print_newlines` | operations | standard | PASS | 281 | 25.88 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2509 bytes) + tsc --noEmit --strict OK |
| `176_print_fields_on_new_lines_unions_immutable` | operations | standard | PASS | 233 | 25.17 | PASS | exact byte-for-byte match (2 files, 13 symbols, 2171 bytes) + tsc --noEmit --strict OK |
| `177_no_export_multi_plugin_pipeline` | config | fullstack | PASS | 404 | 29.51 | PASS | exact byte-for-byte match (4 files, 43 symbols, 9872 bytes) + tsc --noEmit --strict project OK |
| `178_near_operation_file_prefix_suffix_and_resolvers` | near-operation-file | near-operation-file | PASS | 663 | 54.04 | PASS | exact byte-for-byte match (5 files, 59 symbols, 15186 bytes) + tsc --noEmit --strict project OK |
| `179_diamond_multi_interface_covariance_fullstack` | interfaces | fullstack | PASS | 879 | 65.95 | PASS | exact byte-for-byte match (4 files, 56 symbols, 20071 bytes) + tsc --noEmit --strict project OK |
| `180_diamond_interfaces_extract_fields_and_newlines` | interfaces | standard | PASS | 336 | 20.20 | PASS | exact byte-for-byte match (2 files, 25 symbols, 3141 bytes) + tsc --noEmit --strict OK |
| `181_combined_oneof_custom_roots_diamond_multi_target` | ecosystem | multi-target | PASS | 1727 | 58.28 | PASS | exact byte-for-byte match (7 files, 63 symbols, 71007 bytes) + tsc --noEmit --strict project OK |
| `182_advanced_near_op_vue_ts_resolvers_oneof_newlines` | near-operation-file | near-operation-file | PASS | 1167 | 56.25 | PASS | exact byte-for-byte match (5 files, 57 symbols, 13478 bytes) + tsc --noEmit --strict project OK |
| `183_enums_as_const_standard` | enums | standard | PASS | 588 | 12.89 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2140 bytes) + tsc --noEmit --strict OK |
| `184_allow_enum_string_types_standard` | enums | standard | PASS | 385 | 41.95 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1832 bytes) + tsc --noEmit --strict OK |
| `185_allow_enum_string_types_future_proof` | enums | standard | PASS | 324 | 25.18 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1990 bytes) + tsc --noEmit --strict OK |
| `186_only_enums_standard` | enums | standard | PASS | 280 | 28.31 | PASS | exact byte-for-byte match (2 files, 7 symbols, 646 bytes) + tsc --noEmit --strict OK |
| `187_only_enums_as_const_and_prefix` | enums | standard | PASS | 267 | 25.80 | PASS | exact byte-for-byte match (2 files, 8 symbols, 995 bytes) + tsc --noEmit --strict OK |
| `188_add_underscore_to_args_type_standard` | config | standard | PASS | 375 | 17.45 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2168 bytes) + tsc --noEmit --strict OK |
| `189_add_underscore_to_args_type_resolvers` | resolvers | resolvers | PASS | 373 | 9.25 | PASS | exact byte-for-byte match (1 files, 33 symbols, 6487 bytes) + tsc --noEmit --strict project OK |
| `190_wrap_field_definitions_custom` | config | standard | PASS | 443 | 23.07 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2004 bytes) + tsc --noEmit --strict OK |
| `191_wrap_entire_field_definitions_custom` | config | standard | PASS | 312 | 17.45 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1770 bytes) + tsc --noEmit --strict OK |
| `192_wrap_field_and_entire_matrix` | config | standard | PASS | 369 | 14.55 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1993 bytes) + tsc --noEmit --strict OK |
| `193_skip_documents_validation_bool` | validation | standard | PASS | 369 | 14.21 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1431 bytes) + tsc --noEmit --strict OK |
| `194_skip_documents_validation_ignore_rules` | validation | standard | PASS | 333 | 17.11 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1289 bytes) + tsc --noEmit --strict OK |
| `195_defer_and_stream_typed_document_node` | incremental | typed-document-node | PASS | 687 | 19.57 | PASS | exact byte-for-byte match (2 files, 18 symbols, 6637 bytes) + tsc --noEmit --strict project OK |
| `196_defer_stream_client_preset_masking` | incremental | client-preset | PASS | 651 | 18.12 | PASS | exact byte-for-byte match (4 files, 13 symbols, 13955 bytes) + tsc --noEmit --strict project OK |
| `197_defer_stream_client_preset_string_persisted` | incremental | client-preset | PASS | 476 | 21.07 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7950 bytes) + tsc --noEmit --strict project OK |
| `198_resolvers_advanced_matrix_full` | resolvers | resolvers | PASS | 658 | 11.74 | PASS | exact byte-for-byte match (1 files, 47 symbols, 10505 bytes) + tsc --noEmit --strict project OK |
| `199_resolvers_matrix_federation` | resolvers | resolvers | PASS | 507 | 32.93 | PASS | exact byte-for-byte match (1 files, 34 symbols, 8583 bytes) + tsc --noEmit --strict project OK |
| `200_near_op_vue_tsx_defer_stream_matrix` | near-operation-file | near-operation-file | PASS | 1083 | 41.56 | PASS | exact byte-for-byte match (4 files, 53 symbols, 13215 bytes) + tsc --noEmit --strict project OK |
| `201_enum_type_native_with_string_values_client_preset` | enums | client-preset | PASS | 420 | 24.15 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8253 bytes) + tsc --noEmit --strict project OK |
| `202_pass10_multi_target_option_matrix_showcase` | ecosystem | multi-target | PASS | 1925 | 38.91 | PASS | exact byte-for-byte match (8 files, 53 symbols, 63872 bytes) + tsc --noEmit --strict project OK |
| `203_generic_sdk_default_gql_tag` | generic-sdk | generic-sdk | PASS | 548 | 29.42 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3146 bytes) + tsc --noEmit --strict project OK |
| `204_generic_sdk_raw_request` | generic-sdk | generic-sdk | PASS | 243 | 19.70 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2278 bytes) + tsc --noEmit --strict project OK |
| `205_generic_sdk_plain_string_mode` | generic-sdk | generic-sdk | PASS | 228 | 27.85 | PASS | exact byte-for-byte match (1 files, 12 symbols, 1889 bytes) + tsc --noEmit --strict project OK |
| `206_generic_sdk_string_remapped_to_plain_string` | generic-sdk | generic-sdk | PASS | 203 | 18.33 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1246 bytes) + tsc --noEmit --strict project OK |
| `207_generic_sdk_document_node_ast` | generic-sdk | generic-sdk | PASS | 214 | 26.66 | PASS | exact byte-for-byte match (1 files, 9 symbols, 2561 bytes) + tsc --noEmit --strict project OK |
| `208_generic_sdk_subscriptions_and_live_query` | generic-sdk | generic-sdk | PASS | 244 | 14.16 | PASS | exact byte-for-byte match (1 files, 12 symbols, 2065 bytes) + tsc --noEmit --strict project OK |
| `209_generic_sdk_custom_observable_rxjs` | generic-sdk | generic-sdk | PASS | 211 | 30.62 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1861 bytes) + tsc --noEmit --strict project OK |
| `210_generic_sdk_external_mode_and_namespace` | generic-sdk | generic-sdk | PASS | 162 | 42.87 | PASS | exact byte-for-byte match (1 files, 6 symbols, 998 bytes) + tsc --noEmit --strict project OK |
| `211_generic_sdk_custom_gql_import_and_suffixes` | generic-sdk | generic-sdk | PASS | 223 | 15.84 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1645 bytes) + tsc --noEmit --strict project OK |
| `212_generic_sdk_inline_referenced_fragments` | generic-sdk | generic-sdk | PASS | 276 | 14.78 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2008 bytes) + tsc --noEmit --strict project OK |
| `213_scalars_split_input_output_standard` | scalars | standard | PASS | 303 | 21.52 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2431 bytes) + tsc --noEmit --strict OK |
| `214_scalars_split_input_output_client_preset` | scalars | client-preset | PASS | 565 | 25.86 | PASS | exact byte-for-byte match (4 files, 15 symbols, 10769 bytes) + tsc --noEmit --strict project OK |
| `215_scalars_split_input_output_resolvers` | scalars | resolvers | PASS | 433 | 14.22 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6735 bytes) + tsc --noEmit --strict project OK |
| `216_scalars_split_input_output_generic_sdk` | scalars | generic-sdk | PASS | 354 | 13.00 | PASS | exact byte-for-byte match (1 files, 7 symbols, 1197 bytes) + tsc --noEmit --strict project OK |
| `217_subscriptions_variables_fragments_client_preset` | subscriptions | client-preset | PASS | 744 | 27.97 | PASS | exact byte-for-byte match (4 files, 17 symbols, 13147 bytes) + tsc --noEmit --strict project OK |
| `218_subscriptions_variables_fragments_near_op` | subscriptions | near-operation-file | PASS | 949 | 35.19 | PASS | exact byte-for-byte match (4 files, 26 symbols, 7042 bytes) + tsc --noEmit --strict project OK |
| `219_subscriptions_variables_fragments_resolvers` | subscriptions | resolvers | PASS | 475 | 12.90 | PASS | exact byte-for-byte match (1 files, 34 symbols, 7168 bytes) + tsc --noEmit --strict project OK |
| `220_federation_v2_multi_subgraph_users_orders` | federation | resolvers | PASS | 654 | 16.32 | PASS | exact byte-for-byte match (1 files, 36 symbols, 9015 bytes) + tsc --noEmit --strict project OK |
| `221_federation_v2_interface_object_and_entities` | federation | resolvers | PASS | 520 | 18.94 | PASS | exact byte-for-byte match (1 files, 31 symbols, 8053 bytes) + tsc --noEmit --strict project OK |
| `222_federation_v2_subgraph_schema_ast_and_introspection` | federation | multi-target | PASS | 1840 | 135.13 | PASS | exact byte-for-byte match (9 files, 55 symbols, 64583 bytes) + tsc --noEmit --strict project OK |
| `223_monorepo_full_stack_all_plugins_ecommerce` | ecosystem | multi-target | PASS | 2444 | 58.09 | PASS | exact byte-for-byte match (10 files, 82 symbols, 74530 bytes) + tsc --noEmit --strict project OK |
| `224_monorepo_saas_analytics_persisted_sdk_federation` | ecosystem | multi-target | PASS | 2010 | 69.57 | PASS | exact byte-for-byte match (11 files, 60 symbols, 64153 bytes) + tsc --noEmit --strict project OK |
| `225_monorepo_realtime_chat_subscriptions_all_targets` | ecosystem | multi-target | PASS | 2803 | 123.46 | PASS | exact byte-for-byte match (10 files, 94 symbols, 84028 bytes) + tsc --noEmit --strict project OK |
| `226_pass11_grand_monorepo_sdk_federation_showcase` | ecosystem | multi-target | PASS | 3759 | 226.02 | PASS | exact byte-for-byte match (11 files, 101 symbols, 90248 bytes) + tsc --noEmit --strict project OK |
| `227_graphql_request_basic_crud` | graphql-request | graphql-request | PASS | 439 | 28.62 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4615 bytes) + tsc --noEmit --strict project OK |
| `228_graphql_request_raw_request_default` | graphql-request | graphql-request | PASS | 365 | 25.17 | PASS | exact byte-for-byte match (1 files, 26 symbols, 5035 bytes) + tsc --noEmit --strict project OK |
| `229_graphql_request_raw_request_plain_string` | graphql-request | graphql-request | PASS | 581 | 24.62 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4829 bytes) + tsc --noEmit --strict project OK |
| `230_graphql_request_document_node_mode` | graphql-request | graphql-request | PASS | 447 | 24.28 | PASS | exact byte-for-byte match (1 files, 14 symbols, 4497 bytes) + tsc --noEmit --strict project OK |
| `231_graphql_request_docnode_import_fragments` | graphql-request | graphql-request | PASS | 835 | 31.14 | PASS | exact byte-for-byte match (1 files, 26 symbols, 9881 bytes) + tsc --noEmit --strict project OK |
| `232_graphql_request_string_remapped_and_subscriptions` | graphql-request | graphql-request | PASS | 719 | 24.70 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4685 bytes) + tsc --noEmit --strict project OK |
| `233_graphql_request_external_mode_and_namespace` | graphql-request | graphql-request | PASS | 361 | 27.52 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1517 bytes) + tsc --noEmit --strict project OK |
| `234_graphql_request_custom_gql_import_and_naming` | graphql-request | graphql-request | PASS | 650 | 46.57 | PASS | exact byte-for-byte match (1 files, 18 symbols, 4436 bytes) + tsc --noEmit --strict project OK |
| `235_graphql_request_inline_referenced_fragments` | graphql-request | graphql-request | PASS | 669 | 20.57 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3000 bytes) + tsc --noEmit --strict project OK |
| `236_tdn_use_type_imports_dedupe_combine` | typed-document-node | typed-document-node | PASS | 993 | 28.57 | PASS | exact byte-for-byte match (2 files, 31 symbols, 11816 bytes) + tsc --noEmit --strict project OK |
| `237_tdn_inline_fragment_types_mask` | typed-document-node | typed-document-node | PASS | 976 | 27.75 | PASS | exact byte-for-byte match (2 files, 31 symbols, 12458 bytes) + tsc --noEmit --strict project OK |
| `238_tdn_inline_fragment_types_inline_immutable` | typed-document-node | typed-document-node | PASS | 1062 | 37.88 | PASS | exact byte-for-byte match (2 files, 31 symbols, 12903 bytes) + tsc --noEmit --strict project OK |
| `239_tdn_graphql_tag_mode_parity` | typed-document-node | typed-document-node | PASS | 904 | 53.68 | PASS | exact byte-for-byte match (2 files, 31 symbols, 5138 bytes) + tsc --noEmit --strict project OK |
| `240_tdn_plain_string_mode_parity` | typed-document-node | typed-document-node | PASS | 880 | 40.13 | PASS | exact byte-for-byte match (2 files, 31 symbols, 5029 bytes) + tsc --noEmit --strict project OK |
| `241_tdn_near_operation_file_dedupe_combine` | typed-document-node | near-operation-file | PASS | 993 | 29.46 | PASS | exact byte-for-byte match (4 files, 29 symbols, 9561 bytes) + tsc --noEmit --strict project OK |
| `242_tdn_near_operation_file_mask_string_mode` | typed-document-node | near-operation-file | PASS | 803 | 33.10 | PASS | exact byte-for-byte match (4 files, 27 symbols, 6294 bytes) + tsc --noEmit --strict project OK |
| `243_relay_cursor_connections_client_preset` | relay | client-preset | PASS | 803 | 23.52 | PASS | exact byte-for-byte match (4 files, 13 symbols, 15543 bytes) + tsc --noEmit --strict project OK |
| `244_relay_cursor_connections_graphql_request` | relay | graphql-request | PASS | 534 | 15.24 | PASS | exact byte-for-byte match (1 files, 14 symbols, 3051 bytes) + tsc --noEmit --strict project OK |
| `245_relay_cursor_connections_near_op` | relay | near-operation-file | PASS | 1075 | 51.92 | PASS | exact byte-for-byte match (5 files, 33 symbols, 10240 bytes) + tsc --noEmit --strict project OK |
| `246_federation_v2_key_shareable_override_inaccessible` | federation | resolvers | PASS | 592 | 28.85 | PASS | exact byte-for-byte match (1 files, 37 symbols, 9914 bytes) + tsc --noEmit --strict project OK |
| `247_federation_v2_multi_target_with_graphql_request` | federation | multi-target | PASS | 2032 | 69.33 | PASS | exact byte-for-byte match (10 files, 71 symbols, 71435 bytes) + tsc --noEmit --strict project OK |
| `248_oneof_polymorphic_mutations_client_preset` | oneof | client-preset | PASS | 799 | 36.18 | PASS | exact byte-for-byte match (5 files, 18 symbols, 13365 bytes) + tsc --noEmit --strict project OK |
| `249_oneof_polymorphic_mutations_graphql_request` | oneof | graphql-request | PASS | 449 | 45.49 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3532 bytes) + tsc --noEmit --strict project OK |
| `250_oneof_polymorphic_mutations_resolvers` | oneof | resolvers | PASS | 338 | 38.29 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8935 bytes) + tsc --noEmit --strict project OK |
| `251_monorepo_fintech_ledger_all_targets` | ecosystem | multi-target | PASS | 2555 | 75.94 | PASS | exact byte-for-byte match (12 files, 103 symbols, 82076 bytes) + tsc --noEmit --strict project OK |
| `252_monorepo_healthcare_ehr_relay_federation` | ecosystem | multi-target | PASS | 2060 | 49.92 | PASS | exact byte-for-byte match (10 files, 74 symbols, 74660 bytes) + tsc --noEmit --strict project OK |
| `253_monorepo_media_streaming_tdn_and_sdk` | ecosystem | multi-target | PASS | 2269 | 66.69 | PASS | exact byte-for-byte match (12 files, 116 symbols, 81702 bytes) + tsc --noEmit --strict project OK |
| `254_pass12_grand_monorepo_graphql_request_relay_federation_oneof` | ecosystem | multi-target | PASS | 2313 | 122.95 | PASS | exact byte-for-byte match (12 files, 124 symbols, 102327 bytes) + tsc --noEmit --strict project OK |
| `255_named_operations_object_basic` | named-operations-object | named-operations-object | PASS | 166 | 18.59 | PASS | exact byte-for-byte match (1 files, 1 symbols, 252 bytes) + tsc --noEmit --strict project OK |
| `256_named_operations_object_use_consts_and_identifier` | named-operations-object | named-operations-object | PASS | 134 | 12.03 | PASS | exact byte-for-byte match (1 files, 1 symbols, 315 bytes) + tsc --noEmit --strict project OK |
| `257_named_operations_object_vue_tsx_extraction` | named-operations-object | named-operations-object | PASS | 149 | 19.87 | PASS | exact byte-for-byte match (1 files, 1 symbols, 279 bytes) + tsc --noEmit --strict project OK |
| `258_named_operations_object_combined_with_operations_and_tdn` | named-operations-object | named-operations-object | PASS | 329 | 16.40 | PASS | exact byte-for-byte match (1 files, 19 symbols, 4673 bytes) + tsc --noEmit --strict project OK |
| `259_named_operations_object_combined_with_graphql_request` | named-operations-object | named-operations-object | PASS | 254 | 16.65 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3314 bytes) + tsc --noEmit --strict project OK |
| `260_named_operations_object_dedupe_without_throw` | named-operations-object | named-operations-object | PASS | 141 | 12.82 | PASS | exact byte-for-byte match (1 files, 1 symbols, 128 bytes) + tsc --noEmit --strict project OK |
| `261_named_operations_object_throw_on_duplicate_error` | named-operations-object | named-operations-object | PASS | 93 | 8.59 | - | rejected cleanly as expected: GraphQL document validation failed: Duplicated operation name(s): DuplicatePing |
| `262_near_op_import_all_fragments_from_package` | near-operation-file | near-operation-file | PASS | 324 | 15.92 | PASS | exact byte-for-byte match (4 files, 14 symbols, 1885 bytes) + tsc --noEmit --strict project OK |
| `263_near_op_import_all_fragments_from_relative_esm` | near-operation-file | near-operation-file | PASS | 297 | 18.21 | PASS | exact byte-for-byte match (4 files, 14 symbols, 1906 bytes) + tsc --noEmit --strict project OK |
| `264_near_op_base_types_path_tilde_package` | near-operation-file | near-operation-file | PASS | 402 | 18.03 | PASS | exact byte-for-byte match (3 files, 12 symbols, 1554 bytes) + tsc --noEmit --strict project OK |
| `265_near_op_with_graphql_request_cross_dir_fragments` | near-operation-file | near-operation-file | PASS | 606 | 24.73 | PASS | exact byte-for-byte match (4 files, 34 symbols, 5598 bytes) + tsc --noEmit --strict project OK |
| `266_near_op_with_generic_sdk_cross_dir_fragments` | near-operation-file | near-operation-file | PASS | 372 | 27.87 | PASS | exact byte-for-byte match (3 files, 18 symbols, 2867 bytes) + tsc --noEmit --strict project OK |
| `267_near_op_with_tdn_graphql_tag_transitive_fragments` | near-operation-file | near-operation-file | PASS | 405 | 38.47 | PASS | exact byte-for-byte match (5 files, 22 symbols, 4082 bytes) + tsc --noEmit --strict project OK |
| `268_near_op_with_named_operations_object_colocated` | near-operation-file | near-operation-file | PASS | 480 | 31.19 | PASS | exact byte-for-byte match (4 files, 21 symbols, 2372 bytes) + tsc --noEmit --strict project OK |
| `269_near_op_file_name_merge_multi_dir` | near-operation-file | near-operation-file | PASS | 417 | 33.06 | PASS | exact byte-for-byte match (3 files, 15 symbols, 1773 bytes) + tsc --noEmit --strict project OK |
| `270_near_op_file_per_operation_colocated` | near-operation-file | near-operation-file | PASS | 485 | 34.99 | PASS | exact byte-for-byte match (4 files, 18 symbols, 2229 bytes) + tsc --noEmit --strict project OK |
| `271_near_op_typename_only_and_polymorphic_fragments` | near-operation-file | near-operation-file | PASS | 345 | 60.83 | PASS | exact byte-for-byte match (4 files, 22 symbols, 2488 bytes) + tsc --noEmit --strict project OK |
| `272_near_op_large_monorepo_5_domains_vue_tsx_graphql` | near-operation-file | near-operation-file | PASS | 1060 | 106.24 | PASS | exact byte-for-byte match (9 files, 64 symbols, 19107 bytes) + tsc --noEmit --strict project OK |
| `273_federation_v2_custom_directives_oneof_named_ops_multi_target` | federation | multi-target | PASS | 1237 | 84.99 | PASS | exact byte-for-byte match (12 files, 70 symbols, 65111 bytes) + tsc --noEmit --strict project OK |
| `274_federation_v2_near_op_oneof_graphql_request` | federation | near-operation-file | PASS | 786 | 67.98 | PASS | exact byte-for-byte match (3 files, 55 symbols, 10802 bytes) + tsc --noEmit --strict project OK |
| `275_defer_stream_oneof_named_ops_client_preset` | incremental-delivery | multi-target | PASS | 1576 | 48.60 | PASS | exact byte-for-byte match (12 files, 60 symbols, 60077 bytes) + tsc --noEmit --strict project OK |
| `276_relay_connections_custom_directives_multi_target` | relay | multi-target | PASS | 1508 | 111.54 | PASS | exact byte-for-byte match (12 files, 87 symbols, 74438 bytes) + tsc --noEmit --strict project OK |
| `277_near_op_graphql_request_raw_request_extensions_plain_string` | near-operation-file | near-operation-file | PASS | 564 | 26.50 | PASS | exact byte-for-byte match (4 files, 29 symbols, 4645 bytes) + tsc --noEmit --strict project OK |
| `278_monorepo_logistics_near_op_tdn_named_ops` | ecosystem | near-operation-file | PASS | 787 | 56.16 | PASS | exact byte-for-byte match (7 files, 49 symbols, 15855 bytes) + tsc --noEmit --strict project OK |
| `279_monorepo_saas_billing_federation_oneof_all_plugins` | ecosystem | multi-target | PASS | 2085 | 95.74 | PASS | exact byte-for-byte match (13 files, 124 symbols, 93146 bytes) + tsc --noEmit --strict project OK |
| `280_pass13_grand_monorepo_named_ops_near_op_federation_oneof_all_targets` | ecosystem | multi-target | PASS | 2636 | 121.84 | PASS | exact byte-for-byte match (13 files, 137 symbols, 103899 bytes) + tsc --noEmit --strict project OK |
| `281_apollo_helpers_basic_policies` | apollo-client-helpers | apollo-client-helpers | PASS | 197 | 5.73 | PASS | exact byte-for-byte match (1 files, 14 symbols, 2620 bytes) + tsc --noEmit --strict project OK |
| `282_apollo_helpers_require_key_fields` | apollo-client-helpers | apollo-client-helpers | PASS | 115 | 8.08 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1536 bytes) + tsc --noEmit --strict project OK |
| `283_apollo_helpers_require_policies_for_all_types` | apollo-client-helpers | apollo-client-helpers | PASS | 125 | 4.83 | PASS | exact byte-for-byte match (1 files, 14 symbols, 2570 bytes) + tsc --noEmit --strict project OK |
| `284_apollo_helpers_require_all_and_key_fields_relay` | apollo-client-helpers | apollo-client-helpers | PASS | 133 | 4.70 | PASS | exact byte-for-byte match (1 files, 14 symbols, 2964 bytes) + tsc --noEmit --strict project OK |
| `285_apollo_helpers_federation_v2_entities` | apollo-client-helpers | apollo-client-helpers | PASS | 167 | 10.29 | PASS | exact byte-for-byte match (1 files, 10 symbols, 2023 bytes) + tsc --noEmit --strict project OK |
| `286_apollo_helpers_combined_with_typescript_and_fragment_matcher` | apollo-client-helpers | apollo-client-helpers | PASS | 173 | 8.15 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3338 bytes) + tsc --noEmit --strict project OK |
| `287_apollo_helpers_natural_sort_and_interface_hierarchy` | apollo-client-helpers | apollo-client-helpers | PASS | 130 | 5.59 | PASS | exact byte-for-byte match (1 files, 14 symbols, 3040 bytes) + tsc --noEmit --strict project OK |
| `288_apollo_helpers_combined_with_operations_and_tdn` | apollo-client-helpers | apollo-client-helpers | PASS | 464 | 14.40 | PASS | exact byte-for-byte match (1 files, 26 symbols, 5881 bytes) + tsc --noEmit --strict project OK |
| `289_document_nodes_basic_gql_tag` | document-nodes | document-nodes | PASS | 254 | 20.49 | PASS | exact byte-for-byte match (1 files, 5 symbols, 745 bytes) + tsc --noEmit --strict project OK |
| `290_document_nodes_name_prefix_suffix_and_fragments` | document-nodes | document-nodes | PASS | 164 | 7.70 | PASS | exact byte-for-byte match (1 files, 3 symbols, 427 bytes) + tsc --noEmit --strict project OK |
| `291_document_nodes_custom_gql_import_pure_comment` | document-nodes | document-nodes | PASS | 119 | 7.36 | PASS | exact byte-for-byte match (1 files, 2 symbols, 318 bytes) + tsc --noEmit --strict project OK |
| `292_document_nodes_inline_referenced_fragments` | document-nodes | document-nodes | PASS | 240 | 11.38 | PASS | exact byte-for-byte match (1 files, 4 symbols, 621 bytes) + tsc --noEmit --strict project OK |
| `293_document_nodes_document_node_ast_mode` | document-nodes | document-nodes | PASS | 210 | 9.40 | PASS | exact byte-for-byte match (1 files, 2 symbols, 1942 bytes) + tsc --noEmit --strict project OK |
| `294_document_nodes_import_fragments_ast_mode` | document-nodes | document-nodes | PASS | 248 | 9.25 | PASS | exact byte-for-byte match (1 files, 3 symbols, 3008 bytes) + tsc --noEmit --strict project OK |
| `295_document_nodes_plain_string_and_no_export` | document-nodes | document-nodes | PASS | 145 | 10.19 | PASS | exact byte-for-byte match (1 files, 2 symbols, 314 bytes) + tsc --noEmit --strict project OK |
| `296_document_nodes_vue_tsx_extraction_and_combined` | document-nodes | document-nodes | PASS | 286 | 21.54 | PASS | exact byte-for-byte match (1 files, 17 symbols, 2001 bytes) + tsc --noEmit --strict project OK |
| `297_document_nodes_near_op_colocated_fragments` | document-nodes | near-operation-file | PASS | 335 | 27.92 | PASS | exact byte-for-byte match (4 files, 20 symbols, 2813 bytes) + tsc --noEmit --strict project OK |
| `298_near_op_apollo_helpers_base_and_document_nodes` | near-operation-file | near-operation-file | PASS | 361 | 42.25 | PASS | exact byte-for-byte match (4 files, 32 symbols, 4548 bytes) + tsc --noEmit --strict project OK |
| `299_near_op_graphql_request_named_ops_import_all_fragments_esm` | near-operation-file | near-operation-file | PASS | 309 | 35.19 | PASS | exact byte-for-byte match (3 files, 29 symbols, 4749 bytes) + tsc --noEmit --strict project OK |
| `300_relay_connections_apollo_helpers_document_nodes_multi_target` | relay | multi-target | PASS | 1491 | 69.23 | PASS | exact byte-for-byte match (15 files, 102 symbols, 77202 bytes) + tsc --noEmit --strict project OK |
| `301_federation_v2_multi_subgraph_commerce_apollo_helpers` | federation | multi-target | PASS | 1728 | 58.89 | PASS | exact byte-for-byte match (13 files, 87 symbols, 75302 bytes) + tsc --noEmit --strict project OK |
| `302_federation_v2_oneof_defer_stream_all_plugins` | incremental-delivery | multi-target | PASS | 1707 | 41.96 | PASS | exact byte-for-byte match (15 files, 87 symbols, 68931 bytes) + tsc --noEmit --strict project OK |
| `303_resolvers_directive_field_context_mappers_federation` | resolvers | resolvers | PASS | 663 | 11.06 | PASS | exact byte-for-byte match (1 files, 43 symbols, 9363 bytes) + tsc --noEmit --strict project OK |
| `304_client_preset_string_mode_persisted_masking_custom_gql_tag` | client-preset | client-preset | PASS | 537 | 20.06 | PASS | exact byte-for-byte match (5 files, 14 symbols, 8935 bytes) + tsc --noEmit --strict project OK |
| `305_graphql_request_custom_directives_oneof_avoid_optionals` | graphql-request | graphql-request | PASS | 544 | 11.36 | PASS | exact byte-for-byte match (1 files, 17 symbols, 5792 bytes) + tsc --noEmit --strict project OK |
| `306_generic_sdk_rxjs_observable_subscriptions_plain_string` | generic-sdk | generic-sdk | PASS | 488 | 22.08 | PASS | exact byte-for-byte match (1 files, 15 symbols, 2869 bytes) + tsc --noEmit --strict project OK |
| `307_monorepo_fintech_clearing_near_op_6_domains` | ecosystem | near-operation-file | PASS | 1601 | 101.91 | PASS | exact byte-for-byte match (7 files, 68 symbols, 17988 bytes) + tsc --noEmit --strict project OK |
| `308_monorepo_iot_telemetry_federation_subscriptions_all_plugins` | ecosystem | multi-target | PASS | 2906 | 82.48 | PASS | exact byte-for-byte match (14 files, 124 symbols, 85849 bytes) + tsc --noEmit --strict project OK |
| `309_monorepo_cloud_iam_rbac_relay_apollo_helpers_all_plugins` | ecosystem | multi-target | PASS | 2981 | 63.74 | PASS | exact byte-for-byte match (14 files, 132 symbols, 91963 bytes) + tsc --noEmit --strict project OK |
| `310_pass14_grand_monorepo_all_plugins_apollo_helpers_doc_nodes_federation` | ecosystem | multi-target | PASS | 4754 | 179.09 | PASS | exact byte-for-byte match (15 files, 165 symbols, 109928 bytes) + tsc --noEmit --strict project OK |

## Benchmarks (In-Process Steady-State)

| Fixture | Generated Output | `@graphql-codegen/cli` (ms) | `graphql-codegen-rs` (ms) | Speedup |
|---|---|---:|---:|---:|
| `90_stress_200_types` | 51 KB `types.ts` + 35 KB `operations.ts` | 288.13 | 23.42 | **12.3x** |
| `91_stress_1000_types` | 284 KB `types.ts` + 152 KB `operations.ts` | 850.69 | 77.55 | **11.0x** |
| `92_stress_500_vue_ts_files` | 2 KB `types.ts` + 149 KB `operations.ts` | 2706.90 | 48.10 | **56.3x** |
| `60_stress_2000_types_enterprise` | 581 KB `types.ts` + 266 KB `operations.ts` | 1549.50 | 148.58 | **10.4x** |
| `75_stress_resolvers_500_types` | 354 KB `resolvers.ts` | 339.05 | 34.48 | **9.8x** |

**Incremental `--watch` Dependency Graph (500 `.vue`/`.ts`/`.graphql` files, 1-file edit):** `0.123 ms` median (`0.113 ms` min, `1` / `500` output regenerated)

**1,000-File Monorepo (`327` `.tsx` + `327` `.vue` + `346` `.graphql`, `1001` outputs, `540 KB`):** Cold in-process `106.18 ms` (`99.14 ms` min) vs upstream `5353.63 ms` (**50.4x faster**) | CLI cold on-disk: `500.36 ms`, warm `--cache`: `517.38 ms` | Warm `--watch` leaf edit (`1`/`1000`): `0.116 ms` | Shared fragment fan-out (`11`/`1000`): `0.926 ms`
