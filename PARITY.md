# Parity Scoreboard — graphql-codegen-rs

Upstream target: `@graphql-codegen/cli (TypeScript/Node.js)`

Oracle packages: `@graphql-codegen/add@8.0.0`, `@graphql-codegen/cli@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/introspection@7.0.0`, `@graphql-codegen/named-operations-object@5.0.0`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-apollo-client-helpers@5.0.0`, `@graphql-codegen/typescript-document-nodes@7.0.0`, `@graphql-codegen/typescript-generic-sdk@6.0.1`, `@graphql-codegen/typescript-graphql-request@8.0.2`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `graphql-request@7.4.0`, `typescript@7.0.2`

**Live Oracle + Recorded Corpus Score:** `364/364` (100.0%) — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-generic-sdk`, `typescript-graphql-request`, `typescript-resolvers`, `named-operations-object`, `typescript-apollo-client-helpers`, `typescript-document-nodes`, `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `add`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, Federation v2, plus `typescript-vue-apollo` & `typescript-react-apollo` strict `tsc` verification

**TypeScript Strict Verification (`tsc --noEmit --strict`):** `1213/1213` generated & consumer files passed

| Case | Category | Mode | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |
|---|---|---|---|---:|---:|---|---|
| `01_shop_scalars` | scalars | standard | PASS | 915 | 98.03 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1745 bytes) + tsc --noEmit --strict OK |
| `02_audit_scalar_mappings` | scalars | standard | PASS | 490 | 85.43 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1940 bytes) + tsc --noEmit --strict OK |
| `03_fulfillment_enums` | enums | standard | PASS | 473 | 101.51 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1755 bytes) + tsc --noEmit --strict OK |
| `04_support_enum_types` | enums | standard | PASS | 436 | 53.28 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1361 bytes) + tsc --noEmit --strict OK |
| `05_survey_list_nullability` | nullability | standard | PASS | 430 | 67.80 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1683 bytes) + tsc --noEmit --strict OK |
| `06_shipping_input_defaults` | inputs | standard | PASS | 530 | 57.96 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2055 bytes) + tsc --noEmit --strict OK |
| `07_crm_recursive_filters` | inputs | standard | PASS | 453 | 21.42 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1872 bytes) + tsc --noEmit --strict OK |
| `08_library_interface_inheritance` | interfaces | standard | PASS | 643 | 80.12 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2501 bytes) + tsc --noEmit --strict OK |
| `09_marketplace_union` | unions | standard | PASS | 496 | 29.78 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `10_admin_schema_directives` | directives | standard | PASS | 3534 | 77.54 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2020 bytes) + tsc --noEmit --strict OK |
| `11_blog_nested_fragments` | fragments | standard | PASS | 1734 | 59.47 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1895 bytes) + tsc --noEmit --strict OK |
| `12_media_conditional_selections` | directives | standard | PASS | 2463 | 67.82 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1634 bytes) + tsc --noEmit --strict OK |
| `13_relay_catalog` | relay | standard | PASS | 2776 | 71.13 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2249 bytes) + tsc --noEmit --strict OK |
| `14_warehouse_custom_roots` | schema | standard | PASS | 523 | 28.38 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2015 bytes) + tsc --noEmit --strict OK |
| `15_storefront_query_extension` | operations | standard | PASS | 376 | 62.51 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1355 bytes) + tsc --noEmit --strict OK |
| `16_order_edge_names` | naming | standard | PASS | 4487 | 57.25 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1408 bytes) + tsc --noEmit --strict OK |
| `17_chat_subscription` | operations | standard | PASS | 619 | 54.15 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2462 bytes) + tsc --noEmit --strict OK |
| `18_route_nested_variables` | variables | standard | PASS | 439 | 45.20 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1647 bytes) + tsc --noEmit --strict OK |
| `19_billing_schema_only` | schema | standard | PASS | 4476 | 28.98 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1239 bytes) + tsc --noEmit --strict OK |
| `20_newsroom_fragment_query` | fragments | standard | PASS | 659 | 115.83 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2113 bytes) + tsc --noEmit --strict OK |
| `21_calendar_mapped_events` | scalars | standard | PASS | 489 | 51.90 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1719 bytes) + tsc --noEmit --strict OK |
| `22_inventory_mutation_batches` | operations | standard | PASS | 575 | 45.07 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2139 bytes) + tsc --noEmit --strict OK |
| `23_avoid_optionals_bool` | config | standard | PASS | 662 | 94.96 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3104 bytes) + tsc --noEmit --strict OK |
| `24_avoid_optionals_granular` | config | standard | PASS | 5731 | 46.69 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3111 bytes) + tsc --noEmit --strict OK |
| `25_immutable_types` | config | standard | PASS | 734 | 80.12 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3561 bytes) + tsc --noEmit --strict OK |
| `26_use_type_imports` | config | standard | PASS | 678 | 67.19 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3121 bytes) + tsc --noEmit --strict OK |
| `27_skip_and_non_optional_typename` | config | standard | PASS | 767 | 127.14 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3155 bytes) + tsc --noEmit --strict OK |
| `28_const_enums` | enums | standard | PASS | 752 | 81.45 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3128 bytes) + tsc --noEmit --strict OK |
| `29_enums_as_const` | enums | standard | PASS | 730 | 71.88 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3162 bytes) + tsc --noEmit --strict OK |
| `30_strict_scalars_mapped` | scalars | standard | PASS | 729 | 95.01 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `31_default_scalar_type` | scalars | standard | PASS | 744 | 75.95 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `32_dedupe_fragments` | fragments | standard | PASS | 5645 | 43.46 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2716 bytes) + tsc --noEmit --strict OK |
| `33_extract_ts_tsx` | extractor | standard | PASS | 728 | 82.91 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2936 bytes) + tsc --noEmit --strict OK |
| `34_extract_vue_sfc` | extractor | standard | PASS | 575 | 45.17 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2558 bytes) + tsc --noEmit --strict OK |
| `35_client_preset_docnode` | client-preset | client-preset | PASS | 1717 | 36.88 | PASS | exact byte-for-byte match (4 files, 15 symbols, 11105 bytes) + tsc --noEmit --strict project OK |
| `36_client_preset_string` | client-preset | client-preset | PASS | 620 | 71.22 | PASS | exact byte-for-byte match (4 files, 14 symbols, 8625 bytes) + tsc --noEmit --strict project OK |
| `37_near_operation_file` | near-operation-file | near-operation-file | PASS | 1822 | 88.74 | PASS | exact byte-for-byte match (3 files, 21 symbols, 2437 bytes) + tsc --noEmit --strict project OK |
| `38_introspection_json` | introspection | standard | PASS | 5219 | 55.81 | PASS | exact byte-for-byte match (2 files, 24 symbols, 3592 bytes) + tsc --noEmit --strict OK |
| `39_http_introspection_live` | introspection | standard | PASS | 3180 | 93.70 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2840 bytes) + tsc --noEmit --strict OK |
| `40_multifile_schema_extend` | schema | standard | PASS | 2284 | 51.06 | PASS | exact byte-for-byte match (2 files, 23 symbols, 3120 bytes) + tsc --noEmit --strict OK |
| `41_pre_resolve_types_false` | config | standard | PASS | 1473 | 98.83 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2271 bytes) + tsc --noEmit --strict OK |
| `42_only_operation_types` | config | standard | PASS | 1560 | 71.67 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1516 bytes) + tsc --noEmit --strict OK |
| `43_types_prefix_suffix` | naming | standard | PASS | 2036 | 106.45 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2841 bytes) + tsc --noEmit --strict OK |
| `44_naming_convention` | naming | standard | PASS | 688 | 31.82 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2199 bytes) + tsc --noEmit --strict OK |
| `45_add_banner_and_codegen_ts` | config | standard | PASS | 1720 | 36.27 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `46_federation_v2_subgraph` | federation | standard | PASS | 2316 | 44.13 | PASS | exact byte-for-byte match (2 files, 27 symbols, 3962 bytes) + tsc --noEmit --strict OK |
| `47_github_style_graph` | enterprise | standard | PASS | 3713 | 170.25 | PASS | exact byte-for-byte match (2 files, 73 symbols, 13590 bytes) + tsc --noEmit --strict OK |
| `48_ecommerce_storefront_graph` | enterprise | standard | PASS | 3557 | 230.80 | PASS | exact byte-for-byte match (2 files, 59 symbols, 11606 bytes) + tsc --noEmit --strict OK |
| `49_analytics_filters_graph` | enterprise | standard | PASS | 1852 | 92.08 | PASS | exact byte-for-byte match (2 files, 43 symbols, 10700 bytes) + tsc --noEmit --strict OK |
| `50_typed_document_node_ops` | typed-document-node | typed-document-node | PASS | 972 | 81.00 | PASS | exact byte-for-byte match (2 files, 26 symbols, 7680 bytes) + tsc --noEmit --strict project OK |
| `51_typed_document_node_directives` | typed-document-node | typed-document-node | PASS | 1044 | 49.66 | PASS | exact byte-for-byte match (2 files, 20 symbols, 7409 bytes) + tsc --noEmit --strict project OK |
| `52_typed_document_node_typename_pure` | typed-document-node | typed-document-node | PASS | 2017 | 33.08 | PASS | exact byte-for-byte match (2 files, 17 symbols, 5057 bytes) + tsc --noEmit --strict project OK |
| `53_typed_document_node_custom_vars` | typed-document-node | typed-document-node | PASS | 854 | 33.63 | PASS | exact byte-for-byte match (2 files, 20 symbols, 5267 bytes) + tsc --noEmit --strict project OK |
| `54_typed_document_node_string_mode` | typed-document-node | typed-document-node | PASS | 626 | 35.30 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2723 bytes) + tsc --noEmit --strict project OK |
| `55_typed_document_node_fragments` | typed-document-node | typed-document-node | PASS | 2432 | 87.74 | PASS | exact byte-for-byte match (2 files, 23 symbols, 11107 bytes) + tsc --noEmit --strict project OK |
| `56_vue_apollo_composables` | vue-apollo | vue-apollo | PASS | 2113 | 62.40 | PASS | exact byte-for-byte match (3 files, 55 symbols, 16168 bytes) + tsc --noEmit --strict project OK |
| `57_react_apollo_hooks` | react-apollo | react-apollo | PASS | 2713 | 97.45 | PASS | exact byte-for-byte match (3 files, 65 symbols, 14355 bytes) + tsc --noEmit --strict project OK |
| `58_incremental_cache_noop` | cache | standard | PASS | 540 | 85.18 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1845 bytes) + tsc --noEmit --strict OK |
| `59_custom_directives_and_descriptions` | directives | standard | PASS | 1922 | 67.34 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3996 bytes) + tsc --noEmit --strict OK |
| `60_stress_2000_types_enterprise` | stress | standard | PASS | 238158 | 4223.60 | PASS | exact byte-for-byte match (2 files, 4415 symbols, 868324 bytes) + tsc --noEmit --strict OK |
| `61_resolvers_basic_crud` | resolvers | resolvers | PASS | 650 | 30.20 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8483 bytes) + tsc --noEmit --strict project OK |
| `62_resolvers_context_type` | resolvers | resolvers | PASS | 1606 | 25.26 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5953 bytes) + tsc --noEmit --strict project OK |
| `63_resolvers_mappers_models` | resolvers | resolvers | PASS | 527 | 40.77 | PASS | exact byte-for-byte match (1 files, 31 symbols, 6891 bytes) + tsc --noEmit --strict project OK |
| `64_resolvers_unions_interfaces` | resolvers | resolvers | PASS | 1786 | 51.42 | PASS | exact byte-for-byte match (1 files, 42 symbols, 9560 bytes) + tsc --noEmit --strict project OK |
| `65_resolvers_subscriptions` | resolvers | resolvers | PASS | 440 | 52.84 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6816 bytes) + tsc --noEmit --strict project OK |
| `66_resolvers_federation_reference` | resolvers | resolvers | PASS | 1743 | 65.91 | PASS | exact byte-for-byte match (1 files, 33 symbols, 8179 bytes) + tsc --noEmit --strict project OK |
| `67_fragment_matcher_possible_types` | fragment-matcher | fragment-matcher | PASS | 157 | 34.76 | PASS | exact byte-for-byte match (2 files, 2 symbols, 631 bytes) + tsc --noEmit --strict project OK |
| `68_enum_values_custom_map` | enums | standard | PASS | 1435 | 83.23 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1711 bytes) + tsc --noEmit --strict project OK |
| `69_scalar_external_imports` | scalars | standard | PASS | 1655 | 71.98 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2198 bytes) + tsc --noEmit --strict project OK |
| `70_omit_and_custom_op_suffix` | naming | standard | PASS | 585 | 45.75 | PASS | exact byte-for-byte match (2 files, 19 symbols, 1888 bytes) + tsc --noEmit --strict OK |
| `71_declaration_kind_interface` | config | standard | PASS | 544 | 54.13 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1751 bytes) + tsc --noEmit --strict OK |
| `72_custom_maybe_value` | config | standard | PASS | 546 | 98.73 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2049 bytes) + tsc --noEmit --strict OK |
| `73_export_fragment_spread_subtypes` | fragments | standard | PASS | 654 | 51.91 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1693 bytes) + tsc --noEmit --strict project OK |
| `74_fullstack_schema_ops_and_resolvers` | fullstack | fullstack | PASS | 2236 | 111.52 | PASS | exact byte-for-byte match (4 files, 52 symbols, 13020 bytes) + tsc --noEmit --strict project OK |
| `75_stress_resolvers_500_types` | stress | resolvers | PASS | 59792 | 705.26 | PASS | exact byte-for-byte match (1 files, 1164 symbols, 362669 bytes) + tsc --noEmit --strict project OK |
| `76_dedupe_operation_suffix` | naming | standard | PASS | 2440 | 24.41 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1660 bytes) + tsc --noEmit --strict OK |
| `77_introspection_queries` | regression | standard | PASS | 1206 | 85.42 | PASS | exact byte-for-byte match (2 files, 26 symbols, 14145 bytes) + tsc --noEmit --strict OK |
| `78_client_preset_plain_graphql` | regression | client-preset | PASS | 481 | 54.08 | PASS | exact byte-for-byte match (4 files, 12 symbols, 8301 bytes) + tsc --noEmit --strict project OK |
| `79_vue_sfc_script_order_and_regex` | regression | client-preset | PASS | 1574 | 39.34 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8275 bytes) + tsc --noEmit --strict project OK |
| `80_template_interpolations_pluck` | regression | client-preset | PASS | 1753 | 41.45 | PASS | exact byte-for-byte match (4 files, 14 symbols, 9945 bytes) + tsc --noEmit --strict project OK |
| `81_include_skip_conditional_fields` | regression | standard | PASS | 664 | 39.60 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1787 bytes) + tsc --noEmit --strict OK |
| `82_interface_implements_interface` | regression | standard | PASS | 2056 | 41.62 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2670 bytes) + tsc --noEmit --strict OK |
| `83_block_strings_and_unicode_escapes` | regression | typed-document-node | PASS | 470 | 30.17 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2641 bytes) + tsc --noEmit --strict project OK |
| `84_deep_nesting_dos_guard` | regression | standard | PASS | 296 | 50.54 | - | rejected cleanly as expected: operations.graphql: Syntax Error (1:531): Document nesting exceeds the maximum depth of 128. |
| `85_skip_typename_for_root` | config | standard | PASS | 1748 | 25.44 | PASS | exact byte-for-byte match (2 files, 18 symbols, 1854 bytes) + tsc --noEmit --strict OK |
| `86_strict_scalars_unmapped_error` | scalars | standard | PASS | 326 | 23.11 | - | rejected cleanly as expected: invalid configuration: Unknown scalar type UnmappedMoney. Please override it using the "scalars" configuration field! |
| `87_array_input_coercion_false` | config | standard | PASS | 411 | 40.52 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1868 bytes) + tsc --noEmit --strict OK |
| `88_future_proof_enums_and_unions` | config | standard | PASS | 584 | 30.59 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1795 bytes) + tsc --noEmit --strict OK |
| `89_future_proof_enums_as_types_immutable` | config | standard | PASS | 522 | 32.94 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1920 bytes) + tsc --noEmit --strict OK |
| `90_stress_200_types` | stress | standard | PASS | 29797 | 355.12 | PASS | exact byte-for-byte match (2 files, 474 symbols, 89095 bytes) + tsc --noEmit --strict OK |
| `91_stress_1000_types` | stress | standard | PASS | 142065 | 1808.01 | PASS | exact byte-for-byte match (2 files, 2270 symbols, 447028 bytes) + tsc --noEmit --strict OK |
| `92_stress_500_vue_ts_files` | stress | standard | PASS | 109017 | 6407.85 | PASS | exact byte-for-byte match (2 files, 1023 symbols, 155533 bytes) + tsc --noEmit --strict OK |
| `93_use_implementing_types` | interfaces | standard | PASS | 1814 | 152.86 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1803 bytes) + tsc --noEmit --strict OK |
| `94_inline_fragment_types_combine` | fragments | standard | PASS | 636 | 96.89 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1946 bytes) + tsc --noEmit --strict OK |
| `95_inline_fragment_types_mask` | fragments | standard | PASS | 1766 | 79.20 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1576 bytes) + tsc --noEmit --strict OK |
| `96_merge_fragment_types_small_and_large` | fragments | standard | PASS | 753 | 64.76 | PASS | exact byte-for-byte match (2 files, 19 symbols, 2777 bytes) + tsc --noEmit --strict OK |
| `97_avoid_optionals_full_granular` | config | standard | PASS | 459 | 109.16 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1657 bytes) + tsc --noEmit --strict OK |
| `98_naming_convention_granular_underscore` | naming | standard | PASS | 447 | 85.51 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `99_naming_convention_transform_underscore_true` | naming | standard | PASS | 520 | 47.01 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1362 bytes) + tsc --noEmit --strict OK |
| `100_schema_ast_basic_and_deprecated` | schema-ast | schema-ast | PASS | 202 | 20.98 | - | exact byte-for-byte match (1 files, 5 symbols, 750 bytes) |
| `101_schema_ast_include_directives` | schema-ast | schema-ast | PASS | 143 | 24.34 | - | exact byte-for-byte match (1 files, 2 symbols, 573 bytes) |
| `102_schema_ast_introspection_and_federation` | schema-ast | schema-ast | PASS | 276 | 19.39 | - | exact byte-for-byte match (1 files, 10 symbols, 7257 bytes) |
| `103_enterprise_mega_schema_multiframework` | enterprise | standard | PASS | 10429 | 437.56 | PASS | exact byte-for-byte match (2 files, 296 symbols, 74268 bytes) + tsc --noEmit --strict OK |
| `104_only_operation_types_and_pre_resolve_false` | config | standard | PASS | 503 | 57.09 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `105_client_preset_no_fragment_masking` | presets | client-preset | PASS | 627 | 239.30 | PASS | exact byte-for-byte match (3 files, 11 symbols, 5006 bytes) + tsc --noEmit --strict project OK |
| `106_client_preset_custom_unmask_function` | presets | client-preset | PASS | 558 | 123.60 | PASS | exact byte-for-byte match (4 files, 12 symbols, 9155 bytes) + tsc --noEmit --strict project OK |
| `107_client_preset_persisted_documents_docnode` | presets | client-preset | PASS | 993 | 137.46 | PASS | exact byte-for-byte match (5 files, 18 symbols, 16266 bytes) + tsc --noEmit --strict project OK |
| `108_client_preset_persisted_documents_string_mode` | presets | client-preset | PASS | 585 | 110.57 | PASS | exact byte-for-byte match (5 files, 12 symbols, 7899 bytes) + tsc --noEmit --strict project OK |
| `109_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 565 | 109.60 | PASS | exact byte-for-byte match (5 files, 8 symbols, 7169 bytes) + tsc --noEmit --strict project OK |
| `110_client_preset_persisted_sha1_and_defer` | presets | client-preset | PASS | 833 | 290.98 | PASS | exact byte-for-byte match (5 files, 11 symbols, 9627 bytes) + tsc --noEmit --strict project OK |
| `111_client_preset_vue_tsx_string_mode_enums` | presets | client-preset | PASS | 533 | 113.12 | PASS | exact byte-for-byte match (4 files, 12 symbols, 7834 bytes) + tsc --noEmit --strict project OK |
| `112_near_op_folder_and_custom_extension` | presets | near-operation-file | PASS | 763 | 144.62 | PASS | exact byte-for-byte match (3 files, 25 symbols, 2787 bytes) + tsc --noEmit --strict project OK |
| `113_near_op_cross_dir_fragment_imports_combine` | presets | near-operation-file | PASS | 878 | 272.66 | PASS | exact byte-for-byte match (3 files, 27 symbols, 3044 bytes) + tsc --noEmit --strict project OK |
| `114_near_op_cross_dir_fragment_imports_mask` | presets | near-operation-file | PASS | 661 | 108.11 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2738 bytes) + tsc --noEmit --strict project OK |
| `115_near_op_vue_ts_tsx_colocated` | presets | near-operation-file | PASS | 767 | 182.39 | PASS | exact byte-for-byte match (4 files, 28 symbols, 3349 bytes) + tsc --noEmit --strict project OK |
| `116_near_op_nested_base_types_path` | presets | near-operation-file | PASS | 636 | 132.18 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2629 bytes) + tsc --noEmit --strict project OK |
| `117_federation_v2_subgraph_typescript_and_ops` | federation | standard | PASS | 809 | 77.81 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2157 bytes) + tsc --noEmit --strict OK |
| `118_federation_v2_subgraph_resolvers_link` | federation | resolvers | PASS | 791 | 55.37 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10395 bytes) + tsc --noEmit --strict project OK |
| `119_federation_v2_entities_service_fullstack` | federation | fullstack | PASS | 1296 | 184.46 | PASS | exact byte-for-byte match (4 files, 63 symbols, 15969 bytes) + tsc --noEmit --strict project OK |
| `120_federation_v2_interface_key_and_non_resolvable` | federation | resolvers | PASS | 704 | 88.93 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10819 bytes) + tsc --noEmit --strict project OK |
| `121_validator_cyclic_fragment_spread_error` | validation | standard | PASS | 319 | 104.98 | - | rejected cleanly as expected: GraphQL document validation failed: 8:3: error [NoFragmentCycles]: Cannot spread fragment "FragA" within itself via "FragB". (see also: 3:3) |
| `122_validator_invalid_variable_and_unknown_field_error` | validation | standard | PASS | 243 | 66.98 | - | rejected cleanly as expected: GraphQL document validation failed: 1:29: error [VariablesAreInputTypes]: Variable "$userObj" cannot be non-input type "User!". |
| `123_resolvers_mappers_default_alias_generics` | resolvers | resolvers | PASS | 720 | 59.05 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10413 bytes) + tsc --noEmit --strict project OK |
| `124_resolvers_mappers_interface_union_enum` | resolvers | resolvers | PASS | 746 | 50.44 | PASS | exact byte-for-byte match (1 files, 49 symbols, 11031 bytes) + tsc --noEmit --strict project OK |
| `125_resolvers_default_mapper_placeholder` | resolvers | resolvers | PASS | 865 | 50.71 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11653 bytes) + tsc --noEmit --strict project OK |
| `126_resolvers_default_mapper_external_module` | resolvers | resolvers | PASS | 938 | 48.30 | PASS | exact byte-for-byte match (1 files, 50 symbols, 12045 bytes) + tsc --noEmit --strict project OK |
| `127_resolvers_root_value_and_default_context` | resolvers | resolvers | PASS | 353 | 38.35 | PASS | exact byte-for-byte match (1 files, 30 symbols, 5710 bytes) + tsc --noEmit --strict project OK |
| `128_resolvers_custom_resolver_fn_and_callable` | resolvers | resolvers | PASS | 862 | 109.52 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11461 bytes) + tsc --noEmit --strict project OK |
| `129_resolvers_custom_resolver_fn_inline_and_wrapper` | resolvers | resolvers | PASS | 1236 | 32.68 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5515 bytes) + tsc --noEmit --strict project OK |
| `130_resolvers_avoid_optionals_bool_and_granular` | resolvers | resolvers | PASS | 812 | 50.09 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11296 bytes) + tsc --noEmit --strict project OK |
| `131_resolvers_federation_mappers_callable_avoid_opt` | federation | resolvers | PASS | 716 | 69.39 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10582 bytes) + tsc --noEmit --strict project OK |
| `132_numeric_enums_and_enum_values` | config | standard | PASS | 487 | 93.80 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1622 bytes) + tsc --noEmit --strict OK |
| `133_const_enums_and_immutable_types_combo` | config | standard | PASS | 584 | 98.02 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2443 bytes) + tsc --noEmit --strict OK |
| `134_declaration_kind_object_granular` | config | standard | PASS | 526 | 96.27 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2142 bytes) + tsc --noEmit --strict OK |
| `135_declaration_kind_interface_with_operations` | config | standard | PASS | 486 | 60.86 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2009 bytes) + tsc --noEmit --strict OK |
| `136_export_subtypes_omit_result_dedupe_combo` | config | standard | PASS | 773 | 102.73 | PASS | exact byte-for-byte match (2 files, 25 symbols, 2567 bytes) + tsc --noEmit --strict OK |
| `137_jsdoc_escaping_multiline_and_deprecated` | schema | standard | PASS | 640 | 67.63 | PASS | exact byte-for-byte match (2 files, 15 symbols, 3495 bytes) + tsc --noEmit --strict OK |
| `138_recursive_inputs_mutually_nested_union_interface_directives` | operations | standard | PASS | 1513 | 66.59 | PASS | exact byte-for-byte match (2 files, 37 symbols, 5358 bytes) + tsc --noEmit --strict OK |
| `139_extract_vue3_script_setup_generics` | extraction | standard | PASS | 471 | 95.60 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1395 bytes) + tsc --noEmit --strict OK |
| `140_extract_ts_tsx_generics_casts_nested_templates` | extraction | standard | PASS | 598 | 122.34 | PASS | exact byte-for-byte match (2 files, 22 symbols, 2109 bytes) + tsc --noEmit --strict OK |
| `141_client_preset_vue3_generics_and_tsx_casts` | presets | client-preset | PASS | 635 | 81.76 | PASS | exact byte-for-byte match (4 files, 14 symbols, 10439 bytes) + tsc --noEmit --strict project OK |
| `142_fullstack_mappers_numeric_enums_vue_generics` | fullstack | fullstack | PASS | 913 | 200.25 | PASS | exact byte-for-byte match (4 files, 48 symbols, 11321 bytes) + tsc --noEmit --strict project OK |
| `143_introspection_default_and_directives` | introspection | introspection | PASS | 979 | 136.19 | - | exact byte-for-byte match (1 files, 0 symbols, 56998 bytes) |
| `144_introspection_full_options_specified_by_schema_desc` | introspection | introspection | PASS | 987 | 63.47 | - | exact byte-for-byte match (1 files, 0 symbols, 58014 bytes) |
| `145_introspection_minified_no_descriptions` | introspection | introspection | PASS | 850 | 57.49 | - | exact byte-for-byte match (1 files, 0 symbols, 22435 bytes) |
| `146_introspection_federation_remove_spec` | federation | introspection | PASS | 746 | 67.07 | - | exact byte-for-byte match (1 files, 0 symbols, 44322 bytes) |
| `147_introspection_bidirectional_roundtrip` | introspection | introspection-roundtrip | PASS | 2334 | 100.17 | PASS | exact byte-for-byte match (3 files, 26 symbols, 54542 bytes) + tsc --noEmit --strict OK |
| `148_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 907 | 91.03 | PASS | exact byte-for-byte match (5 files, 16 symbols, 12441 bytes) + tsc --noEmit --strict project OK |
| `149_client_preset_persisted_sha1_string_mode` | presets | client-preset | PASS | 498 | 67.20 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7643 bytes) + tsc --noEmit --strict project OK |
| `150_inline_fragment_types_mask_standalone` | operations | standard | PASS | 645 | 44.99 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2378 bytes) + tsc --noEmit --strict OK |
| `151_merge_fragment_types_overlapping_unions_interfaces` | operations | standard | PASS | 642 | 49.57 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2164 bytes) + tsc --noEmit --strict OK |
| `152_flatten_generated_types_operations_and_tdn` | operations | typed-document-node | PASS | 906 | 93.07 | PASS | exact byte-for-byte match (2 files, 15 symbols, 4025 bytes) + tsc --noEmit --strict project OK |
| `153_flatten_generated_types_include_fragments` | operations | standard | PASS | 634 | 51.74 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1812 bytes) + tsc --noEmit --strict OK |
| `154_fragment_matcher_v3_explicit_typing_es2015` | fragment-matcher | fragment-matcher | PASS | 143 | 31.43 | PASS | exact byte-for-byte match (3 files, 2 symbols, 941 bytes) + tsc --noEmit --strict project OK |
| `155_fragment_matcher_v3_commonjs_module` | fragment-matcher | fragment-matcher | PASS | 123 | 14.00 | - | exact byte-for-byte match (2 files, 0 symbols, 286 bytes) |
| `156_add_plugin_prepend_content_append_multi_pipeline` | plugins | typed-document-node | PASS | 398 | 31.83 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1980 bytes) + tsc --noEmit --strict project OK |
| `157_multi_target_four_simultaneous_outputs` | fullstack | multi-target | PASS | 1717 | 83.62 | PASS | exact byte-for-byte match (8 files, 54 symbols, 61807 bytes) + tsc --noEmit --strict project OK |
| `158_ecosystem_github_v4_relay_client_preset` | ecosystem | client-preset | PASS | 2429 | 160.87 | PASS | exact byte-for-byte match (5 files, 24 symbols, 24426 bytes) + tsc --noEmit --strict project OK |
| `159_ecosystem_shopify_storefront_multi_target` | ecosystem | multi-target | PASS | 5913 | 183.48 | PASS | exact byte-for-byte match (8 files, 137 symbols, 149025 bytes) + tsc --noEmit --strict project OK |
| `160_ecosystem_hasura_aggregates_bool_exp_subscriptions` | ecosystem | typed-document-node | PASS | 2123 | 148.97 | PASS | exact byte-for-byte match (2 files, 63 symbols, 20813 bytes) + tsc --noEmit --strict project OK |
| `161_ecosystem_linear_issues_workflows_client_preset` | ecosystem | client-preset | PASS | 1706 | 117.37 | PASS | exact byte-for-byte match (5 files, 22 symbols, 18311 bytes) + tsc --noEmit --strict project OK |
| `162_ecosystem_apollo_federation_v2_multi_subgraph_resolvers` | federation | fullstack | PASS | 2157 | 149.27 | PASS | exact byte-for-byte match (4 files, 56 symbols, 19481 bytes) + tsc --noEmit --strict project OK |
| `163_ecosystem_github_v4_near_operation_file` | ecosystem | near-operation-file | PASS | 2309 | 151.70 | PASS | exact byte-for-byte match (6 files, 80 symbols, 13343 bytes) + tsc --noEmit --strict project OK |
| `164_ecosystem_shopify_storefront_introspection_roundtrip` | ecosystem | introspection-roundtrip | PASS | 7483 | 89.03 | PASS | exact byte-for-byte match (3 files, 52 symbols, 108401 bytes) + tsc --noEmit --strict OK |
| `165_oneof_input_unions_standard` | oneOf | standard | PASS | 3791 | 42.65 | PASS | exact byte-for-byte match (2 files, 20 symbols, 3698 bytes) + tsc --noEmit --strict OK |
| `166_oneof_immutable_avoid_optionals_prefix_suffix` | oneOf | standard | PASS | 603 | 30.74 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2417 bytes) + tsc --noEmit --strict OK |
| `167_oneof_fullstack_resolvers_and_tdn` | oneOf | fullstack | PASS | 851 | 59.00 | PASS | exact byte-for-byte match (4 files, 46 symbols, 10219 bytes) + tsc --noEmit --strict project OK |
| `168_oneof_introspection_roundtrip` | oneOf | introspection-roundtrip | PASS | 1472 | 111.02 | PASS | exact byte-for-byte match (3 files, 12 symbols, 41305 bytes) + tsc --noEmit --strict OK |
| `169_custom_root_extend_schema_fullstack` | schema | fullstack | PASS | 4046 | 95.88 | PASS | exact byte-for-byte match (4 files, 50 symbols, 12981 bytes) + tsc --noEmit --strict project OK |
| `170_custom_root_extend_schema_multi_target` | schema | multi-target | PASS | 1648 | 86.81 | PASS | exact byte-for-byte match (7 files, 47 symbols, 54330 bytes) + tsc --noEmit --strict project OK |
| `171_document_mode_external_import_path` | typed-document-node | typed-document-node | PASS | 496 | 55.53 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1406 bytes) + tsc --noEmit --strict project OK |
| `172_document_mode_external_near_operation_file` | near-operation-file | near-operation-file | PASS | 637 | 71.74 | PASS | exact byte-for-byte match (4 files, 20 symbols, 2243 bytes) + tsc --noEmit --strict project OK |
| `173_extract_all_fields_to_types_standard` | operations | standard | PASS | 693 | 44.68 | PASS | exact byte-for-byte match (2 files, 26 symbols, 2852 bytes) + tsc --noEmit --strict OK |
| `174_extract_all_fields_prefix_suffix_interface_override` | operations | standard | PASS | 447 | 57.76 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2052 bytes) + tsc --noEmit --strict OK |
| `175_extract_all_fields_compact_and_print_newlines` | operations | standard | PASS | 579 | 39.91 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2509 bytes) + tsc --noEmit --strict OK |
| `176_print_fields_on_new_lines_unions_immutable` | operations | standard | PASS | 488 | 60.31 | PASS | exact byte-for-byte match (2 files, 13 symbols, 2171 bytes) + tsc --noEmit --strict OK |
| `177_no_export_multi_plugin_pipeline` | config | fullstack | PASS | 810 | 45.06 | PASS | exact byte-for-byte match (4 files, 43 symbols, 9872 bytes) + tsc --noEmit --strict project OK |
| `178_near_operation_file_prefix_suffix_and_resolvers` | near-operation-file | near-operation-file | PASS | 1414 | 82.29 | PASS | exact byte-for-byte match (5 files, 59 symbols, 15186 bytes) + tsc --noEmit --strict project OK |
| `179_diamond_multi_interface_covariance_fullstack` | interfaces | fullstack | PASS | 1900 | 113.67 | PASS | exact byte-for-byte match (4 files, 56 symbols, 20071 bytes) + tsc --noEmit --strict project OK |
| `180_diamond_interfaces_extract_fields_and_newlines` | interfaces | standard | PASS | 767 | 71.14 | PASS | exact byte-for-byte match (2 files, 25 symbols, 3141 bytes) + tsc --noEmit --strict OK |
| `181_combined_oneof_custom_roots_diamond_multi_target` | ecosystem | multi-target | PASS | 2264 | 132.39 | PASS | exact byte-for-byte match (7 files, 63 symbols, 71007 bytes) + tsc --noEmit --strict project OK |
| `182_advanced_near_op_vue_ts_resolvers_oneof_newlines` | near-operation-file | near-operation-file | PASS | 1215 | 119.91 | PASS | exact byte-for-byte match (5 files, 57 symbols, 13478 bytes) + tsc --noEmit --strict project OK |
| `183_enums_as_const_standard` | enums | standard | PASS | 552 | 59.23 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2140 bytes) + tsc --noEmit --strict OK |
| `184_allow_enum_string_types_standard` | enums | standard | PASS | 457 | 62.93 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1832 bytes) + tsc --noEmit --strict OK |
| `185_allow_enum_string_types_future_proof` | enums | standard | PASS | 441 | 93.88 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1990 bytes) + tsc --noEmit --strict OK |
| `186_only_enums_standard` | enums | standard | PASS | 388 | 117.14 | PASS | exact byte-for-byte match (2 files, 7 symbols, 646 bytes) + tsc --noEmit --strict OK |
| `187_only_enums_as_const_and_prefix` | enums | standard | PASS | 316 | 27.68 | PASS | exact byte-for-byte match (2 files, 8 symbols, 995 bytes) + tsc --noEmit --strict OK |
| `188_add_underscore_to_args_type_standard` | config | standard | PASS | 453 | 57.94 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2168 bytes) + tsc --noEmit --strict OK |
| `189_add_underscore_to_args_type_resolvers` | resolvers | resolvers | PASS | 371 | 23.24 | PASS | exact byte-for-byte match (1 files, 33 symbols, 6487 bytes) + tsc --noEmit --strict project OK |
| `190_wrap_field_definitions_custom` | config | standard | PASS | 427 | 49.21 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2004 bytes) + tsc --noEmit --strict OK |
| `191_wrap_entire_field_definitions_custom` | config | standard | PASS | 396 | 42.52 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1770 bytes) + tsc --noEmit --strict OK |
| `192_wrap_field_and_entire_matrix` | config | standard | PASS | 430 | 43.12 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1993 bytes) + tsc --noEmit --strict OK |
| `193_skip_documents_validation_bool` | validation | standard | PASS | 391 | 28.65 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1431 bytes) + tsc --noEmit --strict OK |
| `194_skip_documents_validation_ignore_rules` | validation | standard | PASS | 369 | 37.65 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1289 bytes) + tsc --noEmit --strict OK |
| `195_defer_and_stream_typed_document_node` | incremental | typed-document-node | PASS | 750 | 50.16 | PASS | exact byte-for-byte match (2 files, 18 symbols, 6637 bytes) + tsc --noEmit --strict project OK |
| `196_defer_stream_client_preset_masking` | incremental | client-preset | PASS | 660 | 62.74 | PASS | exact byte-for-byte match (4 files, 13 symbols, 13955 bytes) + tsc --noEmit --strict project OK |
| `197_defer_stream_client_preset_string_persisted` | incremental | client-preset | PASS | 512 | 59.17 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7950 bytes) + tsc --noEmit --strict project OK |
| `198_resolvers_advanced_matrix_full` | resolvers | resolvers | PASS | 702 | 31.48 | PASS | exact byte-for-byte match (1 files, 47 symbols, 10505 bytes) + tsc --noEmit --strict project OK |
| `199_resolvers_matrix_federation` | resolvers | resolvers | PASS | 662 | 42.53 | PASS | exact byte-for-byte match (1 files, 34 symbols, 8583 bytes) + tsc --noEmit --strict project OK |
| `200_near_op_vue_tsx_defer_stream_matrix` | near-operation-file | near-operation-file | PASS | 1150 | 124.94 | PASS | exact byte-for-byte match (4 files, 53 symbols, 13215 bytes) + tsc --noEmit --strict project OK |
| `201_enum_type_native_with_string_values_client_preset` | enums | client-preset | PASS | 434 | 74.14 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8253 bytes) + tsc --noEmit --strict project OK |
| `202_pass10_multi_target_option_matrix_showcase` | ecosystem | multi-target | PASS | 1536 | 58.57 | PASS | exact byte-for-byte match (8 files, 53 symbols, 63872 bytes) + tsc --noEmit --strict project OK |
| `203_generic_sdk_default_gql_tag` | generic-sdk | generic-sdk | PASS | 663 | 31.28 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3146 bytes) + tsc --noEmit --strict project OK |
| `204_generic_sdk_raw_request` | generic-sdk | generic-sdk | PASS | 386 | 38.94 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2278 bytes) + tsc --noEmit --strict project OK |
| `205_generic_sdk_plain_string_mode` | generic-sdk | generic-sdk | PASS | 350 | 29.11 | PASS | exact byte-for-byte match (1 files, 12 symbols, 1889 bytes) + tsc --noEmit --strict project OK |
| `206_generic_sdk_string_remapped_to_plain_string` | generic-sdk | generic-sdk | PASS | 404 | 38.88 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1246 bytes) + tsc --noEmit --strict project OK |
| `207_generic_sdk_document_node_ast` | generic-sdk | generic-sdk | PASS | 332 | 52.27 | PASS | exact byte-for-byte match (1 files, 9 symbols, 2561 bytes) + tsc --noEmit --strict project OK |
| `208_generic_sdk_subscriptions_and_live_query` | generic-sdk | generic-sdk | PASS | 385 | 48.07 | PASS | exact byte-for-byte match (1 files, 12 symbols, 2065 bytes) + tsc --noEmit --strict project OK |
| `209_generic_sdk_custom_observable_rxjs` | generic-sdk | generic-sdk | PASS | 348 | 41.86 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1861 bytes) + tsc --noEmit --strict project OK |
| `210_generic_sdk_external_mode_and_namespace` | generic-sdk | generic-sdk | PASS | 2784 | 22.07 | PASS | exact byte-for-byte match (1 files, 6 symbols, 998 bytes) + tsc --noEmit --strict project OK |
| `211_generic_sdk_custom_gql_import_and_suffixes` | generic-sdk | generic-sdk | PASS | 672 | 41.15 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1645 bytes) + tsc --noEmit --strict project OK |
| `212_generic_sdk_inline_referenced_fragments` | generic-sdk | generic-sdk | PASS | 485 | 41.89 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2008 bytes) + tsc --noEmit --strict project OK |
| `213_scalars_split_input_output_standard` | scalars | standard | PASS | 560 | 35.04 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2431 bytes) + tsc --noEmit --strict OK |
| `214_scalars_split_input_output_client_preset` | scalars | client-preset | PASS | 581 | 34.83 | PASS | exact byte-for-byte match (4 files, 15 symbols, 10769 bytes) + tsc --noEmit --strict project OK |
| `215_scalars_split_input_output_resolvers` | scalars | resolvers | PASS | 384 | 35.86 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6735 bytes) + tsc --noEmit --strict project OK |
| `216_scalars_split_input_output_generic_sdk` | scalars | generic-sdk | PASS | 443 | 23.73 | PASS | exact byte-for-byte match (1 files, 7 symbols, 1197 bytes) + tsc --noEmit --strict project OK |
| `217_subscriptions_variables_fragments_client_preset` | subscriptions | client-preset | PASS | 1361 | 54.61 | PASS | exact byte-for-byte match (4 files, 17 symbols, 13147 bytes) + tsc --noEmit --strict project OK |
| `218_subscriptions_variables_fragments_near_op` | subscriptions | near-operation-file | PASS | 1478 | 95.46 | PASS | exact byte-for-byte match (4 files, 26 symbols, 7042 bytes) + tsc --noEmit --strict project OK |
| `219_subscriptions_variables_fragments_resolvers` | subscriptions | resolvers | PASS | 501 | 24.62 | PASS | exact byte-for-byte match (1 files, 34 symbols, 7168 bytes) + tsc --noEmit --strict project OK |
| `220_federation_v2_multi_subgraph_users_orders` | federation | resolvers | PASS | 658 | 28.57 | PASS | exact byte-for-byte match (1 files, 36 symbols, 9015 bytes) + tsc --noEmit --strict project OK |
| `221_federation_v2_interface_object_and_entities` | federation | resolvers | PASS | 2035 | 52.38 | PASS | exact byte-for-byte match (1 files, 31 symbols, 8053 bytes) + tsc --noEmit --strict project OK |
| `222_federation_v2_subgraph_schema_ast_and_introspection` | federation | multi-target | PASS | 3997 | 118.91 | PASS | exact byte-for-byte match (9 files, 55 symbols, 64583 bytes) + tsc --noEmit --strict project OK |
| `223_monorepo_full_stack_all_plugins_ecommerce` | ecosystem | multi-target | PASS | 5226 | 163.10 | PASS | exact byte-for-byte match (10 files, 82 symbols, 74530 bytes) + tsc --noEmit --strict project OK |
| `224_monorepo_saas_analytics_persisted_sdk_federation` | ecosystem | multi-target | PASS | 3360 | 170.37 | PASS | exact byte-for-byte match (11 files, 60 symbols, 64153 bytes) + tsc --noEmit --strict project OK |
| `225_monorepo_realtime_chat_subscriptions_all_targets` | ecosystem | multi-target | PASS | 3024 | 210.12 | PASS | exact byte-for-byte match (10 files, 94 symbols, 84028 bytes) + tsc --noEmit --strict project OK |
| `226_pass11_grand_monorepo_sdk_federation_showcase` | ecosystem | multi-target | PASS | 6045 | 326.19 | PASS | exact byte-for-byte match (11 files, 101 symbols, 90248 bytes) + tsc --noEmit --strict project OK |
| `227_graphql_request_basic_crud` | graphql-request | graphql-request | PASS | 732 | 62.21 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4615 bytes) + tsc --noEmit --strict project OK |
| `228_graphql_request_raw_request_default` | graphql-request | graphql-request | PASS | 2182 | 35.29 | PASS | exact byte-for-byte match (1 files, 26 symbols, 5035 bytes) + tsc --noEmit --strict project OK |
| `229_graphql_request_raw_request_plain_string` | graphql-request | graphql-request | PASS | 717 | 38.53 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4829 bytes) + tsc --noEmit --strict project OK |
| `230_graphql_request_document_node_mode` | graphql-request | graphql-request | PASS | 558 | 24.47 | PASS | exact byte-for-byte match (1 files, 14 symbols, 4497 bytes) + tsc --noEmit --strict project OK |
| `231_graphql_request_docnode_import_fragments` | graphql-request | graphql-request | PASS | 857 | 30.72 | PASS | exact byte-for-byte match (1 files, 26 symbols, 9881 bytes) + tsc --noEmit --strict project OK |
| `232_graphql_request_string_remapped_and_subscriptions` | graphql-request | graphql-request | PASS | 5697 | 41.90 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4685 bytes) + tsc --noEmit --strict project OK |
| `233_graphql_request_external_mode_and_namespace` | graphql-request | graphql-request | PASS | 384 | 47.61 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1517 bytes) + tsc --noEmit --strict project OK |
| `234_graphql_request_custom_gql_import_and_naming` | graphql-request | graphql-request | PASS | 1859 | 41.69 | PASS | exact byte-for-byte match (1 files, 18 symbols, 4436 bytes) + tsc --noEmit --strict project OK |
| `235_graphql_request_inline_referenced_fragments` | graphql-request | graphql-request | PASS | 725 | 27.77 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3000 bytes) + tsc --noEmit --strict project OK |
| `236_tdn_use_type_imports_dedupe_combine` | typed-document-node | typed-document-node | PASS | 948 | 36.04 | PASS | exact byte-for-byte match (2 files, 31 symbols, 11816 bytes) + tsc --noEmit --strict project OK |
| `237_tdn_inline_fragment_types_mask` | typed-document-node | typed-document-node | PASS | 3696 | 29.23 | PASS | exact byte-for-byte match (2 files, 31 symbols, 12458 bytes) + tsc --noEmit --strict project OK |
| `238_tdn_inline_fragment_types_inline_immutable` | typed-document-node | typed-document-node | PASS | 1027 | 59.88 | PASS | exact byte-for-byte match (2 files, 31 symbols, 12903 bytes) + tsc --noEmit --strict project OK |
| `239_tdn_graphql_tag_mode_parity` | typed-document-node | typed-document-node | PASS | 982 | 60.64 | PASS | exact byte-for-byte match (2 files, 31 symbols, 5138 bytes) + tsc --noEmit --strict project OK |
| `240_tdn_plain_string_mode_parity` | typed-document-node | typed-document-node | PASS | 929 | 119.06 | PASS | exact byte-for-byte match (2 files, 31 symbols, 5029 bytes) + tsc --noEmit --strict project OK |
| `241_tdn_near_operation_file_dedupe_combine` | typed-document-node | near-operation-file | PASS | 1010 | 65.24 | PASS | exact byte-for-byte match (4 files, 29 symbols, 9561 bytes) + tsc --noEmit --strict project OK |
| `242_tdn_near_operation_file_mask_string_mode` | typed-document-node | near-operation-file | PASS | 838 | 79.24 | PASS | exact byte-for-byte match (4 files, 27 symbols, 6294 bytes) + tsc --noEmit --strict project OK |
| `243_relay_cursor_connections_client_preset` | relay | client-preset | PASS | 759 | 69.21 | PASS | exact byte-for-byte match (4 files, 13 symbols, 15543 bytes) + tsc --noEmit --strict project OK |
| `244_relay_cursor_connections_graphql_request` | relay | graphql-request | PASS | 607 | 47.42 | PASS | exact byte-for-byte match (1 files, 14 symbols, 3051 bytes) + tsc --noEmit --strict project OK |
| `245_relay_cursor_connections_near_op` | relay | near-operation-file | PASS | 1131 | 92.03 | PASS | exact byte-for-byte match (5 files, 33 symbols, 10240 bytes) + tsc --noEmit --strict project OK |
| `246_federation_v2_key_shareable_override_inaccessible` | federation | resolvers | PASS | 698 | 67.90 | PASS | exact byte-for-byte match (1 files, 37 symbols, 9914 bytes) + tsc --noEmit --strict project OK |
| `247_federation_v2_multi_target_with_graphql_request` | federation | multi-target | PASS | 2306 | 208.21 | PASS | exact byte-for-byte match (10 files, 71 symbols, 71435 bytes) + tsc --noEmit --strict project OK |
| `248_oneof_polymorphic_mutations_client_preset` | oneof | client-preset | PASS | 767 | 78.63 | PASS | exact byte-for-byte match (5 files, 18 symbols, 13365 bytes) + tsc --noEmit --strict project OK |
| `249_oneof_polymorphic_mutations_graphql_request` | oneof | graphql-request | PASS | 577 | 58.94 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3532 bytes) + tsc --noEmit --strict project OK |
| `250_oneof_polymorphic_mutations_resolvers` | oneof | resolvers | PASS | 536 | 32.83 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8935 bytes) + tsc --noEmit --strict project OK |
| `251_monorepo_fintech_ledger_all_targets` | ecosystem | multi-target | PASS | 9077 | 289.17 | PASS | exact byte-for-byte match (12 files, 103 symbols, 82076 bytes) + tsc --noEmit --strict project OK |
| `252_monorepo_healthcare_ehr_relay_federation` | ecosystem | multi-target | PASS | 8045 | 276.91 | PASS | exact byte-for-byte match (10 files, 74 symbols, 74660 bytes) + tsc --noEmit --strict project OK |
| `253_monorepo_media_streaming_tdn_and_sdk` | ecosystem | multi-target | PASS | 9586 | 163.53 | PASS | exact byte-for-byte match (12 files, 116 symbols, 81702 bytes) + tsc --noEmit --strict project OK |
| `254_pass12_grand_monorepo_graphql_request_relay_federation_oneof` | ecosystem | multi-target | PASS | 6415 | 129.84 | PASS | exact byte-for-byte match (12 files, 124 symbols, 102327 bytes) + tsc --noEmit --strict project OK |
| `255_named_operations_object_basic` | named-operations-object | named-operations-object | PASS | 326 | 27.07 | PASS | exact byte-for-byte match (1 files, 1 symbols, 252 bytes) + tsc --noEmit --strict project OK |
| `256_named_operations_object_use_consts_and_identifier` | named-operations-object | named-operations-object | PASS | 324 | 30.58 | PASS | exact byte-for-byte match (1 files, 1 symbols, 315 bytes) + tsc --noEmit --strict project OK |
| `257_named_operations_object_vue_tsx_extraction` | named-operations-object | named-operations-object | PASS | 323 | 55.47 | PASS | exact byte-for-byte match (1 files, 1 symbols, 279 bytes) + tsc --noEmit --strict project OK |
| `258_named_operations_object_combined_with_operations_and_tdn` | named-operations-object | named-operations-object | PASS | 602 | 63.84 | PASS | exact byte-for-byte match (1 files, 19 symbols, 4673 bytes) + tsc --noEmit --strict project OK |
| `259_named_operations_object_combined_with_graphql_request` | named-operations-object | named-operations-object | PASS | 476 | 45.98 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3314 bytes) + tsc --noEmit --strict project OK |
| `260_named_operations_object_dedupe_without_throw` | named-operations-object | named-operations-object | PASS | 210 | 39.75 | PASS | exact byte-for-byte match (1 files, 1 symbols, 128 bytes) + tsc --noEmit --strict project OK |
| `261_named_operations_object_throw_on_duplicate_error` | named-operations-object | named-operations-object | PASS | 233 | 41.20 | - | rejected cleanly as expected: GraphQL document validation failed: Duplicated operation name(s): DuplicatePing |
| `262_near_op_import_all_fragments_from_package` | near-operation-file | near-operation-file | PASS | 511 | 94.59 | PASS | exact byte-for-byte match (4 files, 14 symbols, 1885 bytes) + tsc --noEmit --strict project OK |
| `263_near_op_import_all_fragments_from_relative_esm` | near-operation-file | near-operation-file | PASS | 528 | 119.35 | PASS | exact byte-for-byte match (4 files, 14 symbols, 1906 bytes) + tsc --noEmit --strict project OK |
| `264_near_op_base_types_path_tilde_package` | near-operation-file | near-operation-file | PASS | 561 | 122.45 | PASS | exact byte-for-byte match (3 files, 12 symbols, 1554 bytes) + tsc --noEmit --strict project OK |
| `265_near_op_with_graphql_request_cross_dir_fragments` | near-operation-file | near-operation-file | PASS | 751 | 70.72 | PASS | exact byte-for-byte match (4 files, 34 symbols, 5598 bytes) + tsc --noEmit --strict project OK |
| `266_near_op_with_generic_sdk_cross_dir_fragments` | near-operation-file | near-operation-file | PASS | 558 | 57.64 | PASS | exact byte-for-byte match (3 files, 18 symbols, 2867 bytes) + tsc --noEmit --strict project OK |
| `267_near_op_with_tdn_graphql_tag_transitive_fragments` | near-operation-file | near-operation-file | PASS | 768 | 167.64 | PASS | exact byte-for-byte match (5 files, 22 symbols, 4082 bytes) + tsc --noEmit --strict project OK |
| `268_near_op_with_named_operations_object_colocated` | near-operation-file | near-operation-file | PASS | 638 | 88.85 | PASS | exact byte-for-byte match (4 files, 21 symbols, 2372 bytes) + tsc --noEmit --strict project OK |
| `269_near_op_file_name_merge_multi_dir` | near-operation-file | near-operation-file | PASS | 562 | 138.61 | PASS | exact byte-for-byte match (3 files, 15 symbols, 1773 bytes) + tsc --noEmit --strict project OK |
| `270_near_op_file_per_operation_colocated` | near-operation-file | near-operation-file | PASS | 641 | 107.20 | PASS | exact byte-for-byte match (4 files, 18 symbols, 2229 bytes) + tsc --noEmit --strict project OK |
| `271_near_op_typename_only_and_polymorphic_fragments` | near-operation-file | near-operation-file | PASS | 712 | 78.02 | PASS | exact byte-for-byte match (4 files, 22 symbols, 2488 bytes) + tsc --noEmit --strict project OK |
| `272_near_op_large_monorepo_5_domains_vue_tsx_graphql` | near-operation-file | near-operation-file | PASS | 1855 | 157.38 | PASS | exact byte-for-byte match (9 files, 64 symbols, 19107 bytes) + tsc --noEmit --strict project OK |
| `273_federation_v2_custom_directives_oneof_named_ops_multi_target` | federation | multi-target | PASS | 2037 | 110.75 | PASS | exact byte-for-byte match (12 files, 70 symbols, 65111 bytes) + tsc --noEmit --strict project OK |
| `274_federation_v2_near_op_oneof_graphql_request` | federation | near-operation-file | PASS | 958 | 175.06 | PASS | exact byte-for-byte match (3 files, 55 symbols, 10802 bytes) + tsc --noEmit --strict project OK |
| `275_defer_stream_oneof_named_ops_client_preset` | incremental-delivery | multi-target | PASS | 1892 | 94.74 | PASS | exact byte-for-byte match (12 files, 60 symbols, 60077 bytes) + tsc --noEmit --strict project OK |
| `276_relay_connections_custom_directives_multi_target` | relay | multi-target | PASS | 6104 | 134.30 | PASS | exact byte-for-byte match (12 files, 87 symbols, 74438 bytes) + tsc --noEmit --strict project OK |
| `277_near_op_graphql_request_raw_request_extensions_plain_string` | near-operation-file | near-operation-file | PASS | 627 | 88.96 | PASS | exact byte-for-byte match (4 files, 29 symbols, 4645 bytes) + tsc --noEmit --strict project OK |
| `278_monorepo_logistics_near_op_tdn_named_ops` | ecosystem | near-operation-file | PASS | 4031 | 70.63 | PASS | exact byte-for-byte match (7 files, 49 symbols, 15855 bytes) + tsc --noEmit --strict project OK |
| `279_monorepo_saas_billing_federation_oneof_all_plugins` | ecosystem | multi-target | PASS | 9991 | 232.14 | PASS | exact byte-for-byte match (13 files, 124 symbols, 93146 bytes) + tsc --noEmit --strict project OK |
| `280_pass13_grand_monorepo_named_ops_near_op_federation_oneof_all_targets` | ecosystem | multi-target | PASS | 13255 | 372.09 | PASS | exact byte-for-byte match (13 files, 137 symbols, 103899 bytes) + tsc --noEmit --strict project OK |
| `281_apollo_helpers_basic_policies` | apollo-client-helpers | apollo-client-helpers | PASS | 322 | 11.77 | PASS | exact byte-for-byte match (1 files, 14 symbols, 2620 bytes) + tsc --noEmit --strict project OK |
| `282_apollo_helpers_require_key_fields` | apollo-client-helpers | apollo-client-helpers | PASS | 2447 | 10.33 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1536 bytes) + tsc --noEmit --strict project OK |
| `283_apollo_helpers_require_policies_for_all_types` | apollo-client-helpers | apollo-client-helpers | PASS | 235 | 14.40 | PASS | exact byte-for-byte match (1 files, 14 symbols, 2570 bytes) + tsc --noEmit --strict project OK |
| `284_apollo_helpers_require_all_and_key_fields_relay` | apollo-client-helpers | apollo-client-helpers | PASS | 220 | 11.56 | PASS | exact byte-for-byte match (1 files, 14 symbols, 2964 bytes) + tsc --noEmit --strict project OK |
| `285_apollo_helpers_federation_v2_entities` | apollo-client-helpers | apollo-client-helpers | PASS | 4694 | 21.12 | PASS | exact byte-for-byte match (1 files, 10 symbols, 2023 bytes) + tsc --noEmit --strict project OK |
| `286_apollo_helpers_combined_with_typescript_and_fragment_matcher` | apollo-client-helpers | apollo-client-helpers | PASS | 363 | 20.85 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3338 bytes) + tsc --noEmit --strict project OK |
| `287_apollo_helpers_natural_sort_and_interface_hierarchy` | apollo-client-helpers | apollo-client-helpers | PASS | 277 | 14.25 | PASS | exact byte-for-byte match (1 files, 14 symbols, 3040 bytes) + tsc --noEmit --strict project OK |
| `288_apollo_helpers_combined_with_operations_and_tdn` | apollo-client-helpers | apollo-client-helpers | PASS | 2874 | 54.42 | PASS | exact byte-for-byte match (1 files, 26 symbols, 5881 bytes) + tsc --noEmit --strict project OK |
| `289_document_nodes_basic_gql_tag` | document-nodes | document-nodes | PASS | 395 | 24.69 | PASS | exact byte-for-byte match (1 files, 5 symbols, 745 bytes) + tsc --noEmit --strict project OK |
| `290_document_nodes_name_prefix_suffix_and_fragments` | document-nodes | document-nodes | PASS | 238 | 50.46 | PASS | exact byte-for-byte match (1 files, 3 symbols, 427 bytes) + tsc --noEmit --strict project OK |
| `291_document_nodes_custom_gql_import_pure_comment` | document-nodes | document-nodes | PASS | 277 | 41.96 | PASS | exact byte-for-byte match (1 files, 2 symbols, 318 bytes) + tsc --noEmit --strict project OK |
| `292_document_nodes_inline_referenced_fragments` | document-nodes | document-nodes | PASS | 283 | 30.96 | PASS | exact byte-for-byte match (1 files, 4 symbols, 621 bytes) + tsc --noEmit --strict project OK |
| `293_document_nodes_document_node_ast_mode` | document-nodes | document-nodes | PASS | 294 | 41.87 | PASS | exact byte-for-byte match (1 files, 2 symbols, 1942 bytes) + tsc --noEmit --strict project OK |
| `294_document_nodes_import_fragments_ast_mode` | document-nodes | document-nodes | PASS | 329 | 37.90 | PASS | exact byte-for-byte match (1 files, 3 symbols, 3008 bytes) + tsc --noEmit --strict project OK |
| `295_document_nodes_plain_string_and_no_export` | document-nodes | document-nodes | PASS | 255 | 49.59 | PASS | exact byte-for-byte match (1 files, 2 symbols, 314 bytes) + tsc --noEmit --strict project OK |
| `296_document_nodes_vue_tsx_extraction_and_combined` | document-nodes | document-nodes | PASS | 3607 | 108.93 | PASS | exact byte-for-byte match (1 files, 17 symbols, 2001 bytes) + tsc --noEmit --strict project OK |
| `297_document_nodes_near_op_colocated_fragments` | document-nodes | near-operation-file | PASS | 657 | 116.60 | PASS | exact byte-for-byte match (4 files, 20 symbols, 2813 bytes) + tsc --noEmit --strict project OK |
| `298_near_op_apollo_helpers_base_and_document_nodes` | near-operation-file | near-operation-file | PASS | 797 | 95.65 | PASS | exact byte-for-byte match (4 files, 32 symbols, 4548 bytes) + tsc --noEmit --strict project OK |
| `299_near_op_graphql_request_named_ops_import_all_fragments_esm` | near-operation-file | near-operation-file | PASS | 626 | 64.86 | PASS | exact byte-for-byte match (3 files, 29 symbols, 4749 bytes) + tsc --noEmit --strict project OK |
| `300_relay_connections_apollo_helpers_document_nodes_multi_target` | relay | multi-target | PASS | 2924 | 223.27 | PASS | exact byte-for-byte match (15 files, 102 symbols, 77202 bytes) + tsc --noEmit --strict project OK |
| `301_federation_v2_multi_subgraph_commerce_apollo_helpers` | federation | multi-target | PASS | 9308 | 223.17 | PASS | exact byte-for-byte match (13 files, 87 symbols, 75302 bytes) + tsc --noEmit --strict project OK |
| `302_federation_v2_oneof_defer_stream_all_plugins` | incremental-delivery | multi-target | PASS | 10025 | 159.55 | PASS | exact byte-for-byte match (15 files, 87 symbols, 68931 bytes) + tsc --noEmit --strict project OK |
| `303_resolvers_directive_field_context_mappers_federation` | resolvers | resolvers | PASS | 609 | 26.25 | PASS | exact byte-for-byte match (1 files, 43 symbols, 9363 bytes) + tsc --noEmit --strict project OK |
| `304_client_preset_string_mode_persisted_masking_custom_gql_tag` | client-preset | client-preset | PASS | 659 | 64.59 | PASS | exact byte-for-byte match (5 files, 14 symbols, 8935 bytes) + tsc --noEmit --strict project OK |
| `305_graphql_request_custom_directives_oneof_avoid_optionals` | graphql-request | graphql-request | PASS | 604 | 37.36 | PASS | exact byte-for-byte match (1 files, 17 symbols, 5792 bytes) + tsc --noEmit --strict project OK |
| `306_generic_sdk_rxjs_observable_subscriptions_plain_string` | generic-sdk | generic-sdk | PASS | 541 | 31.99 | PASS | exact byte-for-byte match (1 files, 15 symbols, 2869 bytes) + tsc --noEmit --strict project OK |
| `307_monorepo_fintech_clearing_near_op_6_domains` | ecosystem | near-operation-file | PASS | 8909 | 251.94 | PASS | exact byte-for-byte match (7 files, 68 symbols, 17988 bytes) + tsc --noEmit --strict project OK |
| `308_monorepo_iot_telemetry_federation_subscriptions_all_plugins` | ecosystem | multi-target | PASS | 7899 | 287.92 | PASS | exact byte-for-byte match (14 files, 124 symbols, 85849 bytes) + tsc --noEmit --strict project OK |
| `309_monorepo_cloud_iam_rbac_relay_apollo_helpers_all_plugins` | ecosystem | multi-target | PASS | 4026 | 189.30 | PASS | exact byte-for-byte match (14 files, 132 symbols, 91963 bytes) + tsc --noEmit --strict project OK |
| `310_pass14_grand_monorepo_all_plugins_apollo_helpers_doc_nodes_federation` | ecosystem | multi-target | PASS | 8822 | 474.04 | PASS | exact byte-for-byte match (15 files, 165 symbols, 109928 bytes) + tsc --noEmit --strict project OK |
| `311_composed_ecommerce_client_preset_persisted_masking` | federation | client-preset | PASS | 1444 | 256.86 | PASS | exact byte-for-byte match (5 files, 19 symbols, 16641 bytes) + tsc --noEmit --strict project OK |
| `312_composed_ecommerce_resolvers_mappers_context` | resolvers | resolvers | PASS | 1066 | 43.65 | PASS | exact byte-for-byte match (1 files, 55 symbols, 15274 bytes) + tsc --noEmit --strict project OK |
| `313_composed_ecommerce_apollo_client_helpers_strict` | apollo-client-helpers | apollo-client-helpers | PASS | 408 | 32.48 | PASS | exact byte-for-byte match (1 files, 20 symbols, 5386 bytes) + tsc --noEmit --strict project OK |
| `314_composed_ecommerce_graphql_request_raw_extensions` | graphql-request | graphql-request | PASS | 912 | 104.92 | PASS | exact byte-for-byte match (1 files, 15 symbols, 3329 bytes) + tsc --noEmit --strict project OK |
| `315_composed_ecommerce_document_nodes_gql_prefix_suffix` | document-nodes | document-nodes | PASS | 336 | 117.72 | PASS | exact byte-for-byte match (1 files, 2 symbols, 431 bytes) + tsc --noEmit --strict project OK |
| `316_composed_ecommerce_named_operations_object_consts` | named-operations-object | named-operations-object | PASS | 777 | 51.83 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1132 bytes) + tsc --noEmit --strict project OK |
| `317_composed_ecommerce_near_op_5_domains_apollo_helpers` | near-operation-file | near-operation-file | PASS | 2728 | 146.52 | PASS | exact byte-for-byte match (6 files, 70 symbols, 18093 bytes) + tsc --noEmit --strict project OK |
| `318_composed_healthcare_ehr_multi_target_all_plugins` | ecosystem | multi-target | PASS | 11065 | 213.67 | PASS | exact byte-for-byte match (15 files, 126 symbols, 95592 bytes) + tsc --noEmit --strict project OK |
| `319_composed_healthcare_near_op_document_nodes_file_per_op` | near-operation-file | near-operation-file | PASS | 2887 | 83.95 | PASS | exact byte-for-byte match (3 files, 36 symbols, 4809 bytes) + tsc --noEmit --strict project OK |
| `320_composed_travel_airline_client_preset_string_mode_apq` | client-preset | client-preset | PASS | 3379 | 70.00 | PASS | exact byte-for-byte match (5 files, 14 symbols, 10871 bytes) + tsc --noEmit --strict project OK |
| `321_composed_travel_airline_multi_target_all_plugins` | ecosystem | multi-target | PASS | 6517 | 187.83 | PASS | exact byte-for-byte match (15 files, 107 symbols, 86976 bytes) + tsc --noEmit --strict project OK |
| `322_composed_saas_billing_apollo_helpers_combined_ops` | apollo-client-helpers | apollo-client-helpers | PASS | 4793 | 45.98 | PASS | exact byte-for-byte match (1 files, 16 symbols, 3417 bytes) + tsc --noEmit --strict project OK |
| `323_composed_saas_billing_graphql_request_document_node` | graphql-request | graphql-request | PASS | 655 | 72.05 | PASS | exact byte-for-byte match (1 files, 17 symbols, 5658 bytes) + tsc --noEmit --strict project OK |
| `324_composed_saas_billing_near_op_4_domains_graphql_request` | near-operation-file | near-operation-file | PASS | 1036 | 162.59 | PASS | exact byte-for-byte match (5 files, 58 symbols, 9347 bytes) + tsc --noEmit --strict project OK |
| `325_composed_logistics_freight_multi_target_all_plugins` | ecosystem | multi-target | PASS | 12213 | 160.05 | PASS | exact byte-for-byte match (15 files, 105 symbols, 84607 bytes) + tsc --noEmit --strict project OK |
| `326_composed_logistics_freight_document_nodes_plain_string` | document-nodes | document-nodes | PASS | 368 | 61.70 | PASS | exact byte-for-byte match (1 files, 3 symbols, 611 bytes) + tsc --noEmit --strict project OK |
| `327_composed_banking_treasury_resolvers_directive_context` | resolvers | resolvers | PASS | 5396 | 54.57 | PASS | exact byte-for-byte match (1 files, 46 symbols, 11018 bytes) + tsc --noEmit --strict project OK |
| `328_composed_banking_treasury_near_op_file_name_merge` | near-operation-file | near-operation-file | PASS | 4006 | 101.60 | PASS | exact byte-for-byte match (6 files, 61 symbols, 9962 bytes) + tsc --noEmit --strict project OK |
| `329_composed_banking_treasury_multi_target_all_plugins` | ecosystem | multi-target | PASS | 6597 | 197.14 | PASS | exact byte-for-byte match (15 files, 111 symbols, 88819 bytes) + tsc --noEmit --strict project OK |
| `330_composed_streaming_media_interface_object_multi_target` | federation | multi-target | PASS | 8743 | 237.31 | PASS | exact byte-for-byte match (15 files, 108 symbols, 89647 bytes) + tsc --noEmit --strict project OK |
| `331_composed_streaming_media_client_preset_vue_tsx_masking` | client-preset | client-preset | PASS | 1911 | 110.75 | PASS | exact byte-for-byte match (5 files, 16 symbols, 14042 bytes) + tsc --noEmit --strict project OK |
| `332_composed_devops_cicd_named_operations_and_doc_nodes` | document-nodes | document-nodes | PASS | 764 | 52.29 | PASS | exact byte-for-byte match (1 files, 13 symbols, 5027 bytes) + tsc --noEmit --strict project OK |
| `333_composed_devops_cicd_near_op_6_domains_all_helpers` | near-operation-file | near-operation-file | PASS | 4570 | 259.72 | PASS | exact byte-for-byte match (7 files, 66 symbols, 17000 bytes) + tsc --noEmit --strict project OK |
| `334_pass15_grand_composed_supergraph_all_plugins_showcase` | ecosystem | multi-target | PASS | 13959 | 459.35 | PASS | exact byte-for-byte match (15 files, 159 symbols, 113441 bytes) + tsc --noEmit --strict project OK |
| `335_cost_budgeted_commerce_client_preset` | client-preset | client-preset | PASS | 1285 | 160.19 | PASS | exact byte-for-byte match (5 files, 16 symbols, 17843 bytes) + tsc --noEmit --strict project OK |
| `336_cost_budgeted_commerce_resolvers_mappers` | resolvers | resolvers | PASS | 7466 | 64.53 | PASS | exact byte-for-byte match (1 files, 67 symbols, 17332 bytes) + tsc --noEmit --strict project OK |
| `337_cost_budgeted_commerce_apollo_helpers_strict` | apollo-client-helpers | apollo-client-helpers | PASS | 468 | 28.23 | PASS | exact byte-for-byte match (1 files, 24 symbols, 5504 bytes) + tsc --noEmit --strict project OK |
| `338_cost_budgeted_commerce_graphql_request_raw` | graphql-request | graphql-request | PASS | 762 | 95.52 | PASS | exact byte-for-byte match (1 files, 16 symbols, 3532 bytes) + tsc --noEmit --strict project OK |
| `339_cost_budgeted_commerce_near_op_5_domains` | near-operation-file | near-operation-file | PASS | 2891 | 102.15 | PASS | exact byte-for-byte match (6 files, 83 symbols, 20945 bytes) + tsc --noEmit --strict project OK |
| `340_cost_budgeted_commerce_multi_target_all_plugins` | ecosystem | multi-target | PASS | 9213 | 458.53 | PASS | exact byte-for-byte match (15 files, 175 symbols, 128275 bytes) + tsc --noEmit --strict project OK |
| `341_phased_migration_v2_deprecated_client_preset` | client-preset | client-preset | PASS | 4907 | 128.26 | PASS | exact byte-for-byte match (5 files, 16 symbols, 9697 bytes) + tsc --noEmit --strict project OK |
| `342_phased_migration_v2_near_op_file_per_op` | near-operation-file | near-operation-file | PASS | 5308 | 116.48 | PASS | exact byte-for-byte match (3 files, 39 symbols, 5748 bytes) + tsc --noEmit --strict project OK |
| `343_phased_migration_v2_generic_sdk_observable` | generic-sdk | generic-sdk | PASS | 2110 | 72.95 | PASS | exact byte-for-byte match (1 files, 16 symbols, 3367 bytes) + tsc --noEmit --strict project OK |
| `344_phased_migration_v2_document_nodes_and_named_ops` | document-nodes | document-nodes | PASS | 4478 | 56.70 | PASS | exact byte-for-byte match (1 files, 14 symbols, 4751 bytes) + tsc --noEmit --strict project OK |
| `345_phased_migration_v2_introspection_specified_by` | introspection | introspection | PASS | 4058 | 27.78 | - | exact byte-for-byte match (1 files, 0 symbols, 56946 bytes) |
| `346_phased_migration_v2_multi_target_all_plugins` | ecosystem | multi-target | PASS | 8999 | 281.81 | PASS | exact byte-for-byte match (15 files, 137 symbols, 100383 bytes) + tsc --noEmit --strict project OK |
| `347_ai_ml_inference_federation_v2_multi_target` | ecosystem | multi-target | PASS | 19969 | 238.66 | PASS | exact byte-for-byte match (15 files, 160 symbols, 114714 bytes) + tsc --noEmit --strict project OK |
| `348_ai_ml_inference_near_op_6_domains_import_all_frags` | near-operation-file | near-operation-file | PASS | 1537 | 145.72 | PASS | exact byte-for-byte match (7 files, 79 symbols, 18787 bytes) + tsc --noEmit --strict project OK |
| `349_energy_smart_grid_federation_resolvers_directives` | resolvers | resolvers | PASS | 948 | 44.16 | PASS | exact byte-for-byte match (1 files, 60 symbols, 14542 bytes) + tsc --noEmit --strict project OK |
| `350_energy_smart_grid_multi_target_all_plugins` | ecosystem | multi-target | PASS | 18366 | 138.74 | PASS | exact byte-for-byte match (15 files, 159 symbols, 112401 bytes) + tsc --noEmit --strict project OK |
| `351_insurance_claims_oneof_relay_apollo_helpers_combined` | apollo-client-helpers | apollo-client-helpers | PASS | 5749 | 27.26 | PASS | exact byte-for-byte match (1 files, 30 symbols, 6575 bytes) + tsc --noEmit --strict project OK |
| `352_insurance_claims_multi_target_all_plugins` | ecosystem | multi-target | PASS | 11902 | 291.30 | PASS | exact byte-for-byte match (15 files, 156 symbols, 115824 bytes) + tsc --noEmit --strict project OK |
| `353_graphql_request_docnode_import_frags_oneof_scalars` | graphql-request | graphql-request | PASS | 860 | 126.99 | PASS | exact byte-for-byte match (1 files, 20 symbols, 7746 bytes) + tsc --noEmit --strict project OK |
| `354_generic_sdk_plain_string_enums_as_const_immutable` | generic-sdk | generic-sdk | PASS | 690 | 173.90 | PASS | exact byte-for-byte match (1 files, 12 symbols, 2922 bytes) + tsc --noEmit --strict project OK |
| `355_document_nodes_custom_gql_inline_frags_vue_tsx` | document-nodes | document-nodes | PASS | 422 | 104.00 | PASS | exact byte-for-byte match (1 files, 3 symbols, 650 bytes) + tsc --noEmit --strict project OK |
| `356_named_operations_custom_id_consts_all_root_kinds` | named-operations-object | named-operations-object | PASS | 581 | 149.53 | PASS | exact byte-for-byte match (1 files, 12 symbols, 1486 bytes) + tsc --noEmit --strict project OK |
| `357_client_preset_custom_gql_tag_defer_stream_masking` | client-preset | client-preset | PASS | 1509 | 126.73 | PASS | exact byte-for-byte match (5 files, 16 symbols, 15710 bytes) + tsc --noEmit --strict project OK |
| `358_near_op_file_name_merge_graphql_request_6_domains` | near-operation-file | near-operation-file | PASS | 1502 | 127.33 | PASS | exact byte-for-byte match (7 files, 97 symbols, 17418 bytes) + tsc --noEmit --strict project OK |
| `359_robotics_fleet_telemetry_multi_target_all_plugins` | ecosystem | multi-target | PASS | 9022 | 242.74 | PASS | exact byte-for-byte match (15 files, 149 symbols, 105332 bytes) + tsc --noEmit --strict project OK |
| `360_supply_chain_customs_erp_custom_roots_multi_target` | ecosystem | multi-target | PASS | 5093 | 439.30 | PASS | exact byte-for-byte match (15 files, 140 symbols, 103522 bytes) + tsc --noEmit --strict project OK |
| `361_genomics_clinical_trials_diamond_ifaces_multi_target` | ecosystem | multi-target | PASS | 4897 | 217.15 | PASS | exact byte-for-byte match (15 files, 148 symbols, 107830 bytes) + tsc --noEmit --strict project OK |
| `362_capital_markets_trading_desk_multi_target_all_plugins` | ecosystem | multi-target | PASS | 4021 | 330.34 | PASS | exact byte-for-byte match (15 files, 137 symbols, 102823 bytes) + tsc --noEmit --strict project OK |
| `363_cloud_observability_tracing_near_op_6_domains` | near-operation-file | near-operation-file | PASS | 1362 | 132.49 | PASS | exact byte-for-byte match (7 files, 69 symbols, 16001 bytes) + tsc --noEmit --strict project OK |
| `364_pass16_grand_enterprise_cost_migrate_federation_showcase` | ecosystem | multi-target | PASS | 4962 | 399.30 | PASS | exact byte-for-byte match (15 files, 168 symbols, 122646 bytes) + tsc --noEmit --strict project OK |

## Benchmarks (In-Process Steady-State)

| Fixture | Generated Output | `@graphql-codegen/cli` (ms) | `graphql-codegen-rs` (ms) | Speedup |
|---|---|---:|---:|---:|
| `90_stress_200_types` | 51 KB `types.ts` + 35 KB `operations.ts` | 292.96 | 13.65 | **21.5x** |
| `91_stress_1000_types` | 284 KB `types.ts` + 152 KB `operations.ts` | 852.72 | 99.72 | **8.6x** |
| `92_stress_500_vue_ts_files` | 2 KB `types.ts` + 149 KB `operations.ts` | 2662.75 | 55.21 | **48.2x** |
| `60_stress_2000_types_enterprise` | 581 KB `types.ts` + 266 KB `operations.ts` | 2311.60 | 143.30 | **16.1x** |
| `75_stress_resolvers_500_types` | 354 KB `resolvers.ts` | 623.71 | 33.26 | **18.8x** |

**Incremental `--watch` Dependency Graph (500 `.vue`/`.ts`/`.graphql` files, 1-file edit):** `0.126 ms` median (`0.110 ms` min, `1` / `500` output regenerated)

**1,000-File Monorepo (`327` `.tsx` + `327` `.vue` + `346` `.graphql`, `1001` outputs, `540 KB`):** Cold in-process `169.80 ms` (`123.96 ms` min) vs upstream `11223.67 ms` (**66.1x faster**) | CLI cold on-disk: `953.91 ms`, warm `--cache`: `846.66 ms` | Warm `--watch` leaf edit (`1`/`1000`): `0.113 ms` | Shared fragment fan-out (`11`/`1000`): `0.944 ms`
