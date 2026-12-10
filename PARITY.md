# Parity Scoreboard — graphql-codegen-rs

Upstream target: `@graphql-codegen/cli (TypeScript/Node.js)`

Oracle packages: `@graphql-codegen/add@8.0.0`, `@graphql-codegen/cli@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/introspection@7.0.0`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-generic-sdk@6.0.1`, `@graphql-codegen/typescript-graphql-request@8.0.2`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `graphql-request@7.4.0`, `typescript@7.0.2`

**Live Oracle + Recorded Corpus Score:** `254/254` (100.0%) — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-generic-sdk`, `typescript-graphql-request`, `typescript-resolvers`, `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `add`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, Federation v2, plus `typescript-vue-apollo` & `typescript-react-apollo` strict `tsc` verification

**TypeScript Strict Verification (`tsc --noEmit --strict`):** `631/631` generated & consumer files passed

| Case | Category | Mode | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |
|---|---|---|---|---:|---:|---|---|
| `01_shop_scalars` | scalars | standard | PASS | 5712 | 51.29 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1745 bytes) + tsc --noEmit --strict OK |
| `02_audit_scalar_mappings` | scalars | standard | PASS | 4708 | 34.84 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1940 bytes) + tsc --noEmit --strict OK |
| `03_fulfillment_enums` | enums | standard | PASS | 1614 | 36.25 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1755 bytes) + tsc --noEmit --strict OK |
| `04_support_enum_types` | enums | standard | PASS | 1198 | 33.53 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1361 bytes) + tsc --noEmit --strict OK |
| `05_survey_list_nullability` | nullability | standard | PASS | 3436 | 39.30 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1683 bytes) + tsc --noEmit --strict OK |
| `06_shipping_input_defaults` | inputs | standard | PASS | 1725 | 30.92 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2055 bytes) + tsc --noEmit --strict OK |
| `07_crm_recursive_filters` | inputs | standard | PASS | 1801 | 21.11 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1872 bytes) + tsc --noEmit --strict OK |
| `08_library_interface_inheritance` | interfaces | standard | PASS | 5105 | 24.79 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2501 bytes) + tsc --noEmit --strict OK |
| `09_marketplace_union` | unions | standard | PASS | 1814 | 13.68 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `10_admin_schema_directives` | directives | standard | PASS | 1587 | 22.73 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2020 bytes) + tsc --noEmit --strict OK |
| `11_blog_nested_fragments` | fragments | standard | PASS | 6274 | 27.14 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1895 bytes) + tsc --noEmit --strict OK |
| `12_media_conditional_selections` | directives | standard | PASS | 1804 | 31.41 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1634 bytes) + tsc --noEmit --strict OK |
| `13_relay_catalog` | relay | standard | PASS | 3923 | 26.53 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2249 bytes) + tsc --noEmit --strict OK |
| `14_warehouse_custom_roots` | schema | standard | PASS | 4068 | 25.03 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2015 bytes) + tsc --noEmit --strict OK |
| `15_storefront_query_extension` | operations | standard | PASS | 1364 | 29.61 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1355 bytes) + tsc --noEmit --strict OK |
| `16_order_edge_names` | naming | standard | PASS | 3443 | 12.96 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1408 bytes) + tsc --noEmit --strict OK |
| `17_chat_subscription` | operations | standard | PASS | 3146 | 34.12 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2462 bytes) + tsc --noEmit --strict OK |
| `18_route_nested_variables` | variables | standard | PASS | 5282 | 42.06 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1647 bytes) + tsc --noEmit --strict OK |
| `19_billing_schema_only` | schema | standard | PASS | 925 | 7.58 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1239 bytes) + tsc --noEmit --strict OK |
| `20_newsroom_fragment_query` | fragments | standard | PASS | 2523 | 26.62 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2113 bytes) + tsc --noEmit --strict OK |
| `21_calendar_mapped_events` | scalars | standard | PASS | 3509 | 55.08 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1719 bytes) + tsc --noEmit --strict OK |
| `22_inventory_mutation_batches` | operations | standard | PASS | 5903 | 18.56 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2139 bytes) + tsc --noEmit --strict OK |
| `23_avoid_optionals_bool` | config | standard | PASS | 12063 | 23.47 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3104 bytes) + tsc --noEmit --strict OK |
| `24_avoid_optionals_granular` | config | standard | PASS | 5633 | 22.64 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3111 bytes) + tsc --noEmit --strict OK |
| `25_immutable_types` | config | standard | PASS | 5419 | 26.18 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3561 bytes) + tsc --noEmit --strict OK |
| `26_use_type_imports` | config | standard | PASS | 5517 | 13.90 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3121 bytes) + tsc --noEmit --strict OK |
| `27_skip_and_non_optional_typename` | config | standard | PASS | 4983 | 23.32 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3155 bytes) + tsc --noEmit --strict OK |
| `28_const_enums` | enums | standard | PASS | 4752 | 16.85 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3128 bytes) + tsc --noEmit --strict OK |
| `29_enums_as_const` | enums | standard | PASS | 4474 | 30.57 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3162 bytes) + tsc --noEmit --strict OK |
| `30_strict_scalars_mapped` | scalars | standard | PASS | 3657 | 15.18 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `31_default_scalar_type` | scalars | standard | PASS | 6002 | 32.58 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `32_dedupe_fragments` | fragments | standard | PASS | 4702 | 34.09 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2716 bytes) + tsc --noEmit --strict OK |
| `33_extract_ts_tsx` | extractor | standard | PASS | 6740 | 44.34 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2936 bytes) + tsc --noEmit --strict OK |
| `34_extract_vue_sfc` | extractor | standard | PASS | 10325 | 27.65 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2558 bytes) + tsc --noEmit --strict OK |
| `35_client_preset_docnode` | client-preset | client-preset | PASS | 13904 | 27.12 | PASS | exact byte-for-byte match (4 files, 15 symbols, 11105 bytes) + tsc --noEmit --strict project OK |
| `36_client_preset_string` | client-preset | client-preset | PASS | 25335 | 18.33 | PASS | exact byte-for-byte match (4 files, 14 symbols, 8625 bytes) + tsc --noEmit --strict project OK |
| `37_near_operation_file` | near-operation-file | near-operation-file | PASS | 31617 | 32.90 | PASS | exact byte-for-byte match (3 files, 21 symbols, 2437 bytes) + tsc --noEmit --strict project OK |
| `38_introspection_json` | introspection | standard | PASS | 24179 | 35.56 | PASS | exact byte-for-byte match (2 files, 24 symbols, 3592 bytes) + tsc --noEmit --strict OK |
| `39_http_introspection_live` | introspection | standard | PASS | 38788 | 40.74 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2840 bytes) + tsc --noEmit --strict OK |
| `40_multifile_schema_extend` | schema | standard | PASS | 24442 | 51.72 | PASS | exact byte-for-byte match (2 files, 23 symbols, 3120 bytes) + tsc --noEmit --strict OK |
| `41_pre_resolve_types_false` | config | standard | PASS | 25270 | 20.18 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2271 bytes) + tsc --noEmit --strict OK |
| `42_only_operation_types` | config | standard | PASS | 7527 | 37.90 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1516 bytes) + tsc --noEmit --strict OK |
| `43_types_prefix_suffix` | naming | standard | PASS | 10696 | 28.94 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2841 bytes) + tsc --noEmit --strict OK |
| `44_naming_convention` | naming | standard | PASS | 8497 | 29.06 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2199 bytes) + tsc --noEmit --strict OK |
| `45_add_banner_and_codegen_ts` | config | standard | PASS | 1301 | 23.42 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `46_federation_v2_subgraph` | federation | standard | PASS | 19904 | 36.90 | PASS | exact byte-for-byte match (2 files, 27 symbols, 3962 bytes) + tsc --noEmit --strict OK |
| `47_github_style_graph` | enterprise | standard | PASS | 44607 | 52.11 | PASS | exact byte-for-byte match (2 files, 73 symbols, 13590 bytes) + tsc --noEmit --strict OK |
| `48_ecommerce_storefront_graph` | enterprise | standard | PASS | 35793 | 135.73 | PASS | exact byte-for-byte match (2 files, 59 symbols, 11606 bytes) + tsc --noEmit --strict OK |
| `49_analytics_filters_graph` | enterprise | standard | PASS | 27706 | 64.03 | PASS | exact byte-for-byte match (2 files, 43 symbols, 10700 bytes) + tsc --noEmit --strict OK |
| `50_typed_document_node_ops` | typed-document-node | typed-document-node | PASS | 15930 | 35.42 | PASS | exact byte-for-byte match (2 files, 26 symbols, 7680 bytes) + tsc --noEmit --strict project OK |
| `51_typed_document_node_directives` | typed-document-node | typed-document-node | PASS | 15306 | 148.73 | PASS | exact byte-for-byte match (2 files, 20 symbols, 7409 bytes) + tsc --noEmit --strict project OK |
| `52_typed_document_node_typename_pure` | typed-document-node | typed-document-node | PASS | 8122 | 115.84 | PASS | exact byte-for-byte match (2 files, 17 symbols, 5057 bytes) + tsc --noEmit --strict project OK |
| `53_typed_document_node_custom_vars` | typed-document-node | typed-document-node | PASS | 9039 | 125.50 | PASS | exact byte-for-byte match (2 files, 20 symbols, 5267 bytes) + tsc --noEmit --strict project OK |
| `54_typed_document_node_string_mode` | typed-document-node | typed-document-node | PASS | 6510 | 21.84 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2723 bytes) + tsc --noEmit --strict project OK |
| `55_typed_document_node_fragments` | typed-document-node | typed-document-node | PASS | 16536 | 39.93 | PASS | exact byte-for-byte match (2 files, 23 symbols, 11107 bytes) + tsc --noEmit --strict project OK |
| `56_vue_apollo_composables` | vue-apollo | vue-apollo | PASS | 27665 | 51.87 | PASS | exact byte-for-byte match (3 files, 55 symbols, 16168 bytes) + tsc --noEmit --strict project OK |
| `57_react_apollo_hooks` | react-apollo | react-apollo | PASS | 27923 | 31.88 | PASS | exact byte-for-byte match (3 files, 65 symbols, 14355 bytes) + tsc --noEmit --strict project OK |
| `58_incremental_cache_noop` | cache | standard | PASS | 6525 | 19.85 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1845 bytes) + tsc --noEmit --strict OK |
| `59_custom_directives_and_descriptions` | directives | standard | PASS | 3594 | 24.23 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3996 bytes) + tsc --noEmit --strict OK |
| `60_stress_2000_types_enterprise` | stress | standard | PASS | 1535693 | 1875.18 | PASS | exact byte-for-byte match (2 files, 4415 symbols, 868324 bytes) + tsc --noEmit --strict OK |
| `61_resolvers_basic_crud` | resolvers | resolvers | PASS | 10404 | 14.14 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8483 bytes) + tsc --noEmit --strict project OK |
| `62_resolvers_context_type` | resolvers | resolvers | PASS | 4541 | 14.21 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5953 bytes) + tsc --noEmit --strict project OK |
| `63_resolvers_mappers_models` | resolvers | resolvers | PASS | 3009 | 39.92 | PASS | exact byte-for-byte match (1 files, 31 symbols, 6891 bytes) + tsc --noEmit --strict project OK |
| `64_resolvers_unions_interfaces` | resolvers | resolvers | PASS | 3457 | 18.57 | PASS | exact byte-for-byte match (1 files, 42 symbols, 9560 bytes) + tsc --noEmit --strict project OK |
| `65_resolvers_subscriptions` | resolvers | resolvers | PASS | 2672 | 13.44 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6816 bytes) + tsc --noEmit --strict project OK |
| `66_resolvers_federation_reference` | resolvers | resolvers | PASS | 4298 | 13.22 | PASS | exact byte-for-byte match (1 files, 33 symbols, 8179 bytes) + tsc --noEmit --strict project OK |
| `67_fragment_matcher_possible_types` | fragment-matcher | fragment-matcher | PASS | 543 | 6.44 | PASS | exact byte-for-byte match (2 files, 2 symbols, 631 bytes) + tsc --noEmit --strict project OK |
| `68_enum_values_custom_map` | enums | standard | PASS | 2911 | 14.36 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1711 bytes) + tsc --noEmit --strict project OK |
| `69_scalar_external_imports` | scalars | standard | PASS | 2559 | 17.06 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2198 bytes) + tsc --noEmit --strict project OK |
| `70_omit_and_custom_op_suffix` | naming | standard | PASS | 7226 | 18.17 | PASS | exact byte-for-byte match (2 files, 19 symbols, 1888 bytes) + tsc --noEmit --strict OK |
| `71_declaration_kind_interface` | config | standard | PASS | 3382 | 18.65 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1751 bytes) + tsc --noEmit --strict OK |
| `72_custom_maybe_value` | config | standard | PASS | 1651 | 16.82 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2049 bytes) + tsc --noEmit --strict OK |
| `73_export_fragment_spread_subtypes` | fragments | standard | PASS | 1873 | 24.01 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1693 bytes) + tsc --noEmit --strict project OK |
| `74_fullstack_schema_ops_and_resolvers` | fullstack | fullstack | PASS | 5796 | 67.22 | PASS | exact byte-for-byte match (4 files, 52 symbols, 13020 bytes) + tsc --noEmit --strict project OK |
| `75_stress_resolvers_500_types` | stress | resolvers | PASS | 200898 | 645.76 | PASS | exact byte-for-byte match (1 files, 1164 symbols, 362669 bytes) + tsc --noEmit --strict project OK |
| `76_dedupe_operation_suffix` | naming | standard | PASS | 1956 | 27.32 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1660 bytes) + tsc --noEmit --strict OK |
| `77_introspection_queries` | regression | standard | PASS | 4619 | 69.61 | PASS | exact byte-for-byte match (2 files, 26 symbols, 14145 bytes) + tsc --noEmit --strict OK |
| `78_client_preset_plain_graphql` | regression | client-preset | PASS | 1346 | 51.32 | PASS | exact byte-for-byte match (4 files, 12 symbols, 8301 bytes) + tsc --noEmit --strict project OK |
| `79_vue_sfc_script_order_and_regex` | regression | client-preset | PASS | 1403 | 38.86 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8275 bytes) + tsc --noEmit --strict project OK |
| `80_template_interpolations_pluck` | regression | client-preset | PASS | 1886 | 32.22 | PASS | exact byte-for-byte match (4 files, 14 symbols, 9945 bytes) + tsc --noEmit --strict project OK |
| `81_include_skip_conditional_fields` | regression | standard | PASS | 2239 | 32.12 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1787 bytes) + tsc --noEmit --strict OK |
| `82_interface_implements_interface` | regression | standard | PASS | 2712 | 33.61 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2670 bytes) + tsc --noEmit --strict OK |
| `83_block_strings_and_unicode_escapes` | regression | typed-document-node | PASS | 1634 | 20.71 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2641 bytes) + tsc --noEmit --strict project OK |
| `84_deep_nesting_dos_guard` | regression | standard | PASS | 1110 | 20.72 | - | rejected cleanly as expected: operations.graphql: Syntax Error (1:531): Document nesting exceeds the maximum depth of 128. |
| `85_skip_typename_for_root` | config | standard | PASS | 1841 | 25.45 | PASS | exact byte-for-byte match (2 files, 18 symbols, 1854 bytes) + tsc --noEmit --strict OK |
| `86_strict_scalars_unmapped_error` | scalars | standard | PASS | 411 | 25.63 | - | rejected cleanly as expected: invalid configuration: Unknown scalar type UnmappedMoney. Please override it using the "scalars" configuration field! |
| `87_array_input_coercion_false` | config | standard | PASS | 1105 | 26.14 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1868 bytes) + tsc --noEmit --strict OK |
| `88_future_proof_enums_and_unions` | config | standard | PASS | 1484 | 21.00 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1795 bytes) + tsc --noEmit --strict OK |
| `89_future_proof_enums_as_types_immutable` | config | standard | PASS | 1703 | 18.99 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1920 bytes) + tsc --noEmit --strict OK |
| `90_stress_200_types` | stress | standard | PASS | 116231 | 179.17 | PASS | exact byte-for-byte match (2 files, 474 symbols, 89095 bytes) + tsc --noEmit --strict OK |
| `91_stress_1000_types` | stress | standard | PASS | 380890 | 1152.70 | PASS | exact byte-for-byte match (2 files, 2270 symbols, 447028 bytes) + tsc --noEmit --strict OK |
| `92_stress_500_vue_ts_files` | stress | standard | PASS | 354961 | 4028.41 | PASS | exact byte-for-byte match (2 files, 1023 symbols, 155533 bytes) + tsc --noEmit --strict OK |
| `93_use_implementing_types` | interfaces | standard | PASS | 2194 | 60.43 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1803 bytes) + tsc --noEmit --strict OK |
| `94_inline_fragment_types_combine` | fragments | standard | PASS | 2001 | 24.39 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1946 bytes) + tsc --noEmit --strict OK |
| `95_inline_fragment_types_mask` | fragments | standard | PASS | 1460 | 19.18 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1576 bytes) + tsc --noEmit --strict OK |
| `96_merge_fragment_types_small_and_large` | fragments | standard | PASS | 3151 | 28.09 | PASS | exact byte-for-byte match (2 files, 19 symbols, 2777 bytes) + tsc --noEmit --strict OK |
| `97_avoid_optionals_full_granular` | config | standard | PASS | 1272 | 29.79 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1657 bytes) + tsc --noEmit --strict OK |
| `98_naming_convention_granular_underscore` | naming | standard | PASS | 4721 | 14.11 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `99_naming_convention_transform_underscore_true` | naming | standard | PASS | 3394 | 28.12 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1362 bytes) + tsc --noEmit --strict OK |
| `100_schema_ast_basic_and_deprecated` | schema-ast | schema-ast | PASS | 707 | 10.21 | - | exact byte-for-byte match (1 files, 5 symbols, 750 bytes) |
| `101_schema_ast_include_directives` | schema-ast | schema-ast | PASS | 558 | 7.39 | - | exact byte-for-byte match (1 files, 2 symbols, 573 bytes) |
| `102_schema_ast_introspection_and_federation` | schema-ast | schema-ast | PASS | 1035 | 8.30 | - | exact byte-for-byte match (1 files, 10 symbols, 7257 bytes) |
| `103_enterprise_mega_schema_multiframework` | enterprise | standard | PASS | 192288 | 282.57 | PASS | exact byte-for-byte match (2 files, 296 symbols, 74268 bytes) + tsc --noEmit --strict OK |
| `104_only_operation_types_and_pre_resolve_false` | config | standard | PASS | 2206 | 59.77 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `105_client_preset_no_fragment_masking` | presets | client-preset | PASS | 3940 | 86.85 | PASS | exact byte-for-byte match (3 files, 11 symbols, 5006 bytes) + tsc --noEmit --strict project OK |
| `106_client_preset_custom_unmask_function` | presets | client-preset | PASS | 2750 | 159.23 | PASS | exact byte-for-byte match (4 files, 12 symbols, 9155 bytes) + tsc --noEmit --strict project OK |
| `107_client_preset_persisted_documents_docnode` | presets | client-preset | PASS | 4962 | 45.29 | PASS | exact byte-for-byte match (5 files, 18 symbols, 16266 bytes) + tsc --noEmit --strict project OK |
| `108_client_preset_persisted_documents_string_mode` | presets | client-preset | PASS | 5795 | 142.35 | PASS | exact byte-for-byte match (5 files, 12 symbols, 7899 bytes) + tsc --noEmit --strict project OK |
| `109_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 2380 | 143.60 | PASS | exact byte-for-byte match (5 files, 8 symbols, 7169 bytes) + tsc --noEmit --strict project OK |
| `110_client_preset_persisted_sha1_and_defer` | presets | client-preset | PASS | 3204 | 34.94 | PASS | exact byte-for-byte match (5 files, 11 symbols, 9627 bytes) + tsc --noEmit --strict project OK |
| `111_client_preset_vue_tsx_string_mode_enums` | presets | client-preset | PASS | 2733 | 28.44 | PASS | exact byte-for-byte match (4 files, 12 symbols, 7834 bytes) + tsc --noEmit --strict project OK |
| `112_near_op_folder_and_custom_extension` | presets | near-operation-file | PASS | 2605 | 38.77 | PASS | exact byte-for-byte match (3 files, 25 symbols, 2787 bytes) + tsc --noEmit --strict project OK |
| `113_near_op_cross_dir_fragment_imports_combine` | presets | near-operation-file | PASS | 2910 | 54.90 | PASS | exact byte-for-byte match (3 files, 27 symbols, 3044 bytes) + tsc --noEmit --strict project OK |
| `114_near_op_cross_dir_fragment_imports_mask` | presets | near-operation-file | PASS | 2608 | 46.14 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2738 bytes) + tsc --noEmit --strict project OK |
| `115_near_op_vue_ts_tsx_colocated` | presets | near-operation-file | PASS | 5080 | 62.04 | PASS | exact byte-for-byte match (4 files, 28 symbols, 3349 bytes) + tsc --noEmit --strict project OK |
| `116_near_op_nested_base_types_path` | presets | near-operation-file | PASS | 2705 | 53.33 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2629 bytes) + tsc --noEmit --strict project OK |
| `117_federation_v2_subgraph_typescript_and_ops` | federation | standard | PASS | 2381 | 49.40 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2157 bytes) + tsc --noEmit --strict OK |
| `118_federation_v2_subgraph_resolvers_link` | federation | resolvers | PASS | 13951 | 32.86 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10395 bytes) + tsc --noEmit --strict project OK |
| `119_federation_v2_entities_service_fullstack` | federation | fullstack | PASS | 21320 | 74.67 | PASS | exact byte-for-byte match (4 files, 63 symbols, 15969 bytes) + tsc --noEmit --strict project OK |
| `120_federation_v2_interface_key_and_non_resolvable` | federation | resolvers | PASS | 8742 | 30.35 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10819 bytes) + tsc --noEmit --strict project OK |
| `121_validator_cyclic_fragment_spread_error` | validation | standard | PASS | 833 | 23.31 | - | rejected cleanly as expected: GraphQL document validation failed: 8:3: error [NoFragmentCycles]: Cannot spread fragment "FragA" within itself via "FragB". (see also: 3:3) |
| `122_validator_invalid_variable_and_unknown_field_error` | validation | standard | PASS | 567 | 20.15 | - | rejected cleanly as expected: GraphQL document validation failed: 1:29: error [VariablesAreInputTypes]: Variable "$userObj" cannot be non-input type "User!". |
| `123_resolvers_mappers_default_alias_generics` | resolvers | resolvers | PASS | 20945 | 31.29 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10413 bytes) + tsc --noEmit --strict project OK |
| `124_resolvers_mappers_interface_union_enum` | resolvers | resolvers | PASS | 38731 | 24.71 | PASS | exact byte-for-byte match (1 files, 49 symbols, 11031 bytes) + tsc --noEmit --strict project OK |
| `125_resolvers_default_mapper_placeholder` | resolvers | resolvers | PASS | 24903 | 24.01 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11653 bytes) + tsc --noEmit --strict project OK |
| `126_resolvers_default_mapper_external_module` | resolvers | resolvers | PASS | 39894 | 30.96 | PASS | exact byte-for-byte match (1 files, 50 symbols, 12045 bytes) + tsc --noEmit --strict project OK |
| `127_resolvers_root_value_and_default_context` | resolvers | resolvers | PASS | 36860 | 35.77 | PASS | exact byte-for-byte match (1 files, 30 symbols, 5710 bytes) + tsc --noEmit --strict project OK |
| `128_resolvers_custom_resolver_fn_and_callable` | resolvers | resolvers | PASS | 46363 | 24.55 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11461 bytes) + tsc --noEmit --strict project OK |
| `129_resolvers_custom_resolver_fn_inline_and_wrapper` | resolvers | resolvers | PASS | 28001 | 17.24 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5515 bytes) + tsc --noEmit --strict project OK |
| `130_resolvers_avoid_optionals_bool_and_granular` | resolvers | resolvers | PASS | 27139 | 34.70 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11296 bytes) + tsc --noEmit --strict project OK |
| `131_resolvers_federation_mappers_callable_avoid_opt` | federation | resolvers | PASS | 49532 | 29.93 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10582 bytes) + tsc --noEmit --strict project OK |
| `132_numeric_enums_and_enum_values` | config | standard | PASS | 24002 | 36.91 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1622 bytes) + tsc --noEmit --strict OK |
| `133_const_enums_and_immutable_types_combo` | config | standard | PASS | 39581 | 104.81 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2443 bytes) + tsc --noEmit --strict OK |
| `134_declaration_kind_object_granular` | config | standard | PASS | 12171 | 75.27 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2142 bytes) + tsc --noEmit --strict OK |
| `135_declaration_kind_interface_with_operations` | config | standard | PASS | 15086 | 98.03 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2009 bytes) + tsc --noEmit --strict OK |
| `136_export_subtypes_omit_result_dedupe_combo` | config | standard | PASS | 15004 | 157.57 | PASS | exact byte-for-byte match (2 files, 25 symbols, 2567 bytes) + tsc --noEmit --strict OK |
| `137_jsdoc_escaping_multiline_and_deprecated` | schema | standard | PASS | 6625 | 67.67 | PASS | exact byte-for-byte match (2 files, 15 symbols, 3495 bytes) + tsc --noEmit --strict OK |
| `138_recursive_inputs_mutually_nested_union_interface_directives` | operations | standard | PASS | 58751 | 92.63 | PASS | exact byte-for-byte match (2 files, 37 symbols, 5358 bytes) + tsc --noEmit --strict OK |
| `139_extract_vue3_script_setup_generics` | extraction | standard | PASS | 11035 | 30.56 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1395 bytes) + tsc --noEmit --strict OK |
| `140_extract_ts_tsx_generics_casts_nested_templates` | extraction | standard | PASS | 15588 | 32.33 | PASS | exact byte-for-byte match (2 files, 22 symbols, 2109 bytes) + tsc --noEmit --strict OK |
| `141_client_preset_vue3_generics_and_tsx_casts` | presets | client-preset | PASS | 3935 | 28.69 | PASS | exact byte-for-byte match (4 files, 14 symbols, 10439 bytes) + tsc --noEmit --strict project OK |
| `142_fullstack_mappers_numeric_enums_vue_generics` | fullstack | fullstack | PASS | 15835 | 48.03 | PASS | exact byte-for-byte match (4 files, 48 symbols, 11321 bytes) + tsc --noEmit --strict project OK |
| `143_introspection_default_and_directives` | introspection | introspection | PASS | 33561 | 18.80 | - | exact byte-for-byte match (1 files, 0 symbols, 56998 bytes) |
| `144_introspection_full_options_specified_by_schema_desc` | introspection | introspection | PASS | 19830 | 14.55 | - | exact byte-for-byte match (1 files, 0 symbols, 58014 bytes) |
| `145_introspection_minified_no_descriptions` | introspection | introspection | PASS | 10062 | 13.41 | - | exact byte-for-byte match (1 files, 0 symbols, 22435 bytes) |
| `146_introspection_federation_remove_spec` | federation | introspection | PASS | 10337 | 22.19 | - | exact byte-for-byte match (1 files, 0 symbols, 44322 bytes) |
| `147_introspection_bidirectional_roundtrip` | introspection | introspection-roundtrip | PASS | 29535 | 67.00 | PASS | exact byte-for-byte match (3 files, 26 symbols, 54542 bytes) + tsc --noEmit --strict OK |
| `148_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 7157 | 28.34 | PASS | exact byte-for-byte match (5 files, 16 symbols, 12441 bytes) + tsc --noEmit --strict project OK |
| `149_client_preset_persisted_sha1_string_mode` | presets | client-preset | PASS | 5641 | 13.77 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7643 bytes) + tsc --noEmit --strict project OK |
| `150_inline_fragment_types_mask_standalone` | operations | standard | PASS | 3787 | 24.86 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2378 bytes) + tsc --noEmit --strict OK |
| `151_merge_fragment_types_overlapping_unions_interfaces` | operations | standard | PASS | 2415 | 22.23 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2164 bytes) + tsc --noEmit --strict OK |
| `152_flatten_generated_types_operations_and_tdn` | operations | typed-document-node | PASS | 6207 | 34.64 | PASS | exact byte-for-byte match (2 files, 15 symbols, 4025 bytes) + tsc --noEmit --strict project OK |
| `153_flatten_generated_types_include_fragments` | operations | standard | PASS | 2777 | 26.78 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1812 bytes) + tsc --noEmit --strict OK |
| `154_fragment_matcher_v3_explicit_typing_es2015` | fragment-matcher | fragment-matcher | PASS | 491 | 8.19 | PASS | exact byte-for-byte match (3 files, 2 symbols, 941 bytes) + tsc --noEmit --strict project OK |
| `155_fragment_matcher_v3_commonjs_module` | fragment-matcher | fragment-matcher | PASS | 353 | 28.44 | - | exact byte-for-byte match (2 files, 0 symbols, 286 bytes) |
| `156_add_plugin_prepend_content_append_multi_pipeline` | plugins | typed-document-node | PASS | 1137 | 20.57 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1980 bytes) + tsc --noEmit --strict project OK |
| `157_multi_target_four_simultaneous_outputs` | fullstack | multi-target | PASS | 15932 | 47.89 | PASS | exact byte-for-byte match (8 files, 54 symbols, 61807 bytes) + tsc --noEmit --strict project OK |
| `158_ecosystem_github_v4_relay_client_preset` | ecosystem | client-preset | PASS | 11456 | 85.16 | PASS | exact byte-for-byte match (5 files, 24 symbols, 24426 bytes) + tsc --noEmit --strict project OK |
| `159_ecosystem_shopify_storefront_multi_target` | ecosystem | multi-target | PASS | 55924 | 219.20 | PASS | exact byte-for-byte match (8 files, 137 symbols, 149025 bytes) + tsc --noEmit --strict project OK |
| `160_ecosystem_hasura_aggregates_bool_exp_subscriptions` | ecosystem | typed-document-node | PASS | 7481 | 133.79 | PASS | exact byte-for-byte match (2 files, 63 symbols, 20813 bytes) + tsc --noEmit --strict project OK |
| `161_ecosystem_linear_issues_workflows_client_preset` | ecosystem | client-preset | PASS | 13281 | 187.85 | PASS | exact byte-for-byte match (5 files, 22 symbols, 18311 bytes) + tsc --noEmit --strict project OK |
| `162_ecosystem_apollo_federation_v2_multi_subgraph_resolvers` | federation | fullstack | PASS | 14893 | 92.15 | PASS | exact byte-for-byte match (4 files, 56 symbols, 19481 bytes) + tsc --noEmit --strict project OK |
| `163_ecosystem_github_v4_near_operation_file` | ecosystem | near-operation-file | PASS | 19455 | 66.66 | PASS | exact byte-for-byte match (6 files, 80 symbols, 13343 bytes) + tsc --noEmit --strict project OK |
| `164_ecosystem_shopify_storefront_introspection_roundtrip` | ecosystem | introspection-roundtrip | PASS | 34503 | 42.70 | PASS | exact byte-for-byte match (3 files, 52 symbols, 108401 bytes) + tsc --noEmit --strict OK |
| `165_oneof_input_unions_standard` | oneOf | standard | PASS | 2293 | 16.09 | PASS | exact byte-for-byte match (2 files, 20 symbols, 3698 bytes) + tsc --noEmit --strict OK |
| `166_oneof_immutable_avoid_optionals_prefix_suffix` | oneOf | standard | PASS | 1480 | 13.80 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2417 bytes) + tsc --noEmit --strict OK |
| `167_oneof_fullstack_resolvers_and_tdn` | oneOf | fullstack | PASS | 3033 | 18.76 | PASS | exact byte-for-byte match (4 files, 46 symbols, 10219 bytes) + tsc --noEmit --strict project OK |
| `168_oneof_introspection_roundtrip` | oneOf | introspection-roundtrip | PASS | 8830 | 30.18 | PASS | exact byte-for-byte match (3 files, 12 symbols, 41305 bytes) + tsc --noEmit --strict OK |
| `169_custom_root_extend_schema_fullstack` | schema | fullstack | PASS | 3749 | 21.11 | PASS | exact byte-for-byte match (4 files, 50 symbols, 12981 bytes) + tsc --noEmit --strict project OK |
| `170_custom_root_extend_schema_multi_target` | schema | multi-target | PASS | 8431 | 27.05 | PASS | exact byte-for-byte match (7 files, 47 symbols, 54330 bytes) + tsc --noEmit --strict project OK |
| `171_document_mode_external_import_path` | typed-document-node | typed-document-node | PASS | 1473 | 18.74 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1406 bytes) + tsc --noEmit --strict project OK |
| `172_document_mode_external_near_operation_file` | near-operation-file | near-operation-file | PASS | 2098 | 20.72 | PASS | exact byte-for-byte match (4 files, 20 symbols, 2243 bytes) + tsc --noEmit --strict project OK |
| `173_extract_all_fields_to_types_standard` | operations | standard | PASS | 2188 | 31.17 | PASS | exact byte-for-byte match (2 files, 26 symbols, 2852 bytes) + tsc --noEmit --strict OK |
| `174_extract_all_fields_prefix_suffix_interface_override` | operations | standard | PASS | 1477 | 20.60 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2052 bytes) + tsc --noEmit --strict OK |
| `175_extract_all_fields_compact_and_print_newlines` | operations | standard | PASS | 2164 | 30.90 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2509 bytes) + tsc --noEmit --strict OK |
| `176_print_fields_on_new_lines_unions_immutable` | operations | standard | PASS | 2735 | 23.24 | PASS | exact byte-for-byte match (2 files, 13 symbols, 2171 bytes) + tsc --noEmit --strict OK |
| `177_no_export_multi_plugin_pipeline` | config | fullstack | PASS | 6532 | 39.58 | PASS | exact byte-for-byte match (4 files, 43 symbols, 9872 bytes) + tsc --noEmit --strict project OK |
| `178_near_operation_file_prefix_suffix_and_resolvers` | near-operation-file | near-operation-file | PASS | 11759 | 44.98 | PASS | exact byte-for-byte match (5 files, 59 symbols, 15186 bytes) + tsc --noEmit --strict project OK |
| `179_diamond_multi_interface_covariance_fullstack` | interfaces | fullstack | PASS | 17909 | 63.15 | PASS | exact byte-for-byte match (4 files, 56 symbols, 20071 bytes) + tsc --noEmit --strict project OK |
| `180_diamond_interfaces_extract_fields_and_newlines` | interfaces | standard | PASS | 5529 | 23.19 | PASS | exact byte-for-byte match (2 files, 25 symbols, 3141 bytes) + tsc --noEmit --strict OK |
| `181_combined_oneof_custom_roots_diamond_multi_target` | ecosystem | multi-target | PASS | 24530 | 52.30 | PASS | exact byte-for-byte match (7 files, 63 symbols, 71007 bytes) + tsc --noEmit --strict project OK |
| `182_advanced_near_op_vue_ts_resolvers_oneof_newlines` | near-operation-file | near-operation-file | PASS | 8170 | 41.33 | PASS | exact byte-for-byte match (5 files, 57 symbols, 13478 bytes) + tsc --noEmit --strict project OK |
| `183_enums_as_const_standard` | enums | standard | PASS | 4811 | 39.78 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2140 bytes) + tsc --noEmit --strict OK |
| `184_allow_enum_string_types_standard` | enums | standard | PASS | 4597 | 41.06 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1832 bytes) + tsc --noEmit --strict OK |
| `185_allow_enum_string_types_future_proof` | enums | standard | PASS | 1362 | 40.42 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1990 bytes) + tsc --noEmit --strict OK |
| `186_only_enums_standard` | enums | standard | PASS | 3281 | 30.57 | PASS | exact byte-for-byte match (2 files, 7 symbols, 646 bytes) + tsc --noEmit --strict OK |
| `187_only_enums_as_const_and_prefix` | enums | standard | PASS | 2212 | 31.70 | PASS | exact byte-for-byte match (2 files, 8 symbols, 995 bytes) + tsc --noEmit --strict OK |
| `188_add_underscore_to_args_type_standard` | config | standard | PASS | 3967 | 41.56 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2168 bytes) + tsc --noEmit --strict OK |
| `189_add_underscore_to_args_type_resolvers` | resolvers | resolvers | PASS | 1412 | 18.85 | PASS | exact byte-for-byte match (1 files, 33 symbols, 6487 bytes) + tsc --noEmit --strict project OK |
| `190_wrap_field_definitions_custom` | config | standard | PASS | 1691 | 33.46 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2004 bytes) + tsc --noEmit --strict OK |
| `191_wrap_entire_field_definitions_custom` | config | standard | PASS | 1511 | 38.20 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1770 bytes) + tsc --noEmit --strict OK |
| `192_wrap_field_and_entire_matrix` | config | standard | PASS | 3763 | 77.63 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1993 bytes) + tsc --noEmit --strict OK |
| `193_skip_documents_validation_bool` | validation | standard | PASS | 1396 | 18.10 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1431 bytes) + tsc --noEmit --strict OK |
| `194_skip_documents_validation_ignore_rules` | validation | standard | PASS | 4817 | 15.44 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1289 bytes) + tsc --noEmit --strict OK |
| `195_defer_and_stream_typed_document_node` | incremental | typed-document-node | PASS | 2676 | 21.42 | PASS | exact byte-for-byte match (2 files, 18 symbols, 6637 bytes) + tsc --noEmit --strict project OK |
| `196_defer_stream_client_preset_masking` | incremental | client-preset | PASS | 2528 | 15.94 | PASS | exact byte-for-byte match (4 files, 13 symbols, 13955 bytes) + tsc --noEmit --strict project OK |
| `197_defer_stream_client_preset_string_persisted` | incremental | client-preset | PASS | 1922 | 18.58 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7950 bytes) + tsc --noEmit --strict project OK |
| `198_resolvers_advanced_matrix_full` | resolvers | resolvers | PASS | 2592 | 10.43 | PASS | exact byte-for-byte match (1 files, 47 symbols, 10505 bytes) + tsc --noEmit --strict project OK |
| `199_resolvers_matrix_federation` | resolvers | resolvers | PASS | 2115 | 13.89 | PASS | exact byte-for-byte match (1 files, 34 symbols, 8583 bytes) + tsc --noEmit --strict project OK |
| `200_near_op_vue_tsx_defer_stream_matrix` | near-operation-file | near-operation-file | PASS | 4432 | 74.39 | PASS | exact byte-for-byte match (4 files, 53 symbols, 13215 bytes) + tsc --noEmit --strict project OK |
| `201_enum_type_native_with_string_values_client_preset` | enums | client-preset | PASS | 1385 | 21.82 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8253 bytes) + tsc --noEmit --strict project OK |
| `202_pass10_multi_target_option_matrix_showcase` | ecosystem | multi-target | PASS | 11388 | 57.29 | PASS | exact byte-for-byte match (8 files, 53 symbols, 63872 bytes) + tsc --noEmit --strict project OK |
| `203_generic_sdk_default_gql_tag` | generic-sdk | generic-sdk | PASS | 2960 | 18.72 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3146 bytes) + tsc --noEmit --strict project OK |
| `204_generic_sdk_raw_request` | generic-sdk | generic-sdk | PASS | 1396 | 16.97 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2278 bytes) + tsc --noEmit --strict project OK |
| `205_generic_sdk_plain_string_mode` | generic-sdk | generic-sdk | PASS | 2179 | 9.66 | PASS | exact byte-for-byte match (1 files, 12 symbols, 1889 bytes) + tsc --noEmit --strict project OK |
| `206_generic_sdk_string_remapped_to_plain_string` | generic-sdk | generic-sdk | PASS | 1539 | 9.44 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1246 bytes) + tsc --noEmit --strict project OK |
| `207_generic_sdk_document_node_ast` | generic-sdk | generic-sdk | PASS | 1393 | 9.86 | PASS | exact byte-for-byte match (1 files, 9 symbols, 2561 bytes) + tsc --noEmit --strict project OK |
| `208_generic_sdk_subscriptions_and_live_query` | generic-sdk | generic-sdk | PASS | 1981 | 40.15 | PASS | exact byte-for-byte match (1 files, 12 symbols, 2065 bytes) + tsc --noEmit --strict project OK |
| `209_generic_sdk_custom_observable_rxjs` | generic-sdk | generic-sdk | PASS | 7121 | 18.72 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1861 bytes) + tsc --noEmit --strict project OK |
| `210_generic_sdk_external_mode_and_namespace` | generic-sdk | generic-sdk | PASS | 813 | 19.11 | PASS | exact byte-for-byte match (1 files, 6 symbols, 998 bytes) + tsc --noEmit --strict project OK |
| `211_generic_sdk_custom_gql_import_and_suffixes` | generic-sdk | generic-sdk | PASS | 1357 | 19.03 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1645 bytes) + tsc --noEmit --strict project OK |
| `212_generic_sdk_inline_referenced_fragments` | generic-sdk | generic-sdk | PASS | 2199 | 16.88 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2008 bytes) + tsc --noEmit --strict project OK |
| `213_scalars_split_input_output_standard` | scalars | standard | PASS | 2100 | 22.79 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2431 bytes) + tsc --noEmit --strict OK |
| `214_scalars_split_input_output_client_preset` | scalars | client-preset | PASS | 2034 | 40.23 | PASS | exact byte-for-byte match (4 files, 15 symbols, 10769 bytes) + tsc --noEmit --strict project OK |
| `215_scalars_split_input_output_resolvers` | scalars | resolvers | PASS | 3984 | 21.73 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6735 bytes) + tsc --noEmit --strict project OK |
| `216_scalars_split_input_output_generic_sdk` | scalars | generic-sdk | PASS | 1030 | 44.25 | PASS | exact byte-for-byte match (1 files, 7 symbols, 1197 bytes) + tsc --noEmit --strict project OK |
| `217_subscriptions_variables_fragments_client_preset` | subscriptions | client-preset | PASS | 6709 | 179.65 | PASS | exact byte-for-byte match (4 files, 17 symbols, 13147 bytes) + tsc --noEmit --strict project OK |
| `218_subscriptions_variables_fragments_near_op` | subscriptions | near-operation-file | PASS | 4619 | 162.38 | PASS | exact byte-for-byte match (4 files, 26 symbols, 7042 bytes) + tsc --noEmit --strict project OK |
| `219_subscriptions_variables_fragments_resolvers` | subscriptions | resolvers | PASS | 2868 | 76.49 | PASS | exact byte-for-byte match (1 files, 34 symbols, 7168 bytes) + tsc --noEmit --strict project OK |
| `220_federation_v2_multi_subgraph_users_orders` | federation | resolvers | PASS | 4334 | 46.30 | PASS | exact byte-for-byte match (1 files, 36 symbols, 9015 bytes) + tsc --noEmit --strict project OK |
| `221_federation_v2_interface_object_and_entities` | federation | resolvers | PASS | 5072 | 36.36 | PASS | exact byte-for-byte match (1 files, 31 symbols, 8053 bytes) + tsc --noEmit --strict project OK |
| `222_federation_v2_subgraph_schema_ast_and_introspection` | federation | multi-target | PASS | 15130 | 107.52 | PASS | exact byte-for-byte match (9 files, 55 symbols, 64583 bytes) + tsc --noEmit --strict project OK |
| `223_monorepo_full_stack_all_plugins_ecommerce` | ecosystem | multi-target | PASS | 22838 | 80.91 | PASS | exact byte-for-byte match (10 files, 82 symbols, 74530 bytes) + tsc --noEmit --strict project OK |
| `224_monorepo_saas_analytics_persisted_sdk_federation` | ecosystem | multi-target | PASS | 15889 | 88.53 | PASS | exact byte-for-byte match (11 files, 60 symbols, 64153 bytes) + tsc --noEmit --strict project OK |
| `225_monorepo_realtime_chat_subscriptions_all_targets` | ecosystem | multi-target | PASS | 25168 | 92.39 | PASS | exact byte-for-byte match (10 files, 94 symbols, 84028 bytes) + tsc --noEmit --strict project OK |
| `226_pass11_grand_monorepo_sdk_federation_showcase` | ecosystem | multi-target | PASS | 18655 | 244.80 | PASS | exact byte-for-byte match (11 files, 101 symbols, 90248 bytes) + tsc --noEmit --strict project OK |
| `227_graphql_request_basic_crud` | graphql-request | graphql-request | PASS | 3383 | 24.12 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4615 bytes) + tsc --noEmit --strict project OK |
| `228_graphql_request_raw_request_default` | graphql-request | graphql-request | PASS | 3247 | 20.37 | PASS | exact byte-for-byte match (1 files, 26 symbols, 5035 bytes) + tsc --noEmit --strict project OK |
| `229_graphql_request_raw_request_plain_string` | graphql-request | graphql-request | PASS | 2812 | 15.61 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4829 bytes) + tsc --noEmit --strict project OK |
| `230_graphql_request_document_node_mode` | graphql-request | graphql-request | PASS | 2409 | 18.12 | PASS | exact byte-for-byte match (1 files, 14 symbols, 4497 bytes) + tsc --noEmit --strict project OK |
| `231_graphql_request_docnode_import_fragments` | graphql-request | graphql-request | PASS | 3296 | 45.59 | PASS | exact byte-for-byte match (1 files, 26 symbols, 9881 bytes) + tsc --noEmit --strict project OK |
| `232_graphql_request_string_remapped_and_subscriptions` | graphql-request | graphql-request | PASS | 4490 | 18.65 | PASS | exact byte-for-byte match (1 files, 22 symbols, 4685 bytes) + tsc --noEmit --strict project OK |
| `233_graphql_request_external_mode_and_namespace` | graphql-request | graphql-request | PASS | 1059 | 14.49 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1517 bytes) + tsc --noEmit --strict project OK |
| `234_graphql_request_custom_gql_import_and_naming` | graphql-request | graphql-request | PASS | 3941 | 24.29 | PASS | exact byte-for-byte match (1 files, 18 symbols, 4436 bytes) + tsc --noEmit --strict project OK |
| `235_graphql_request_inline_referenced_fragments` | graphql-request | graphql-request | PASS | 2999 | 18.32 | PASS | exact byte-for-byte match (1 files, 21 symbols, 3000 bytes) + tsc --noEmit --strict project OK |
| `236_tdn_use_type_imports_dedupe_combine` | typed-document-node | typed-document-node | PASS | 7337 | 31.05 | PASS | exact byte-for-byte match (2 files, 31 symbols, 11816 bytes) + tsc --noEmit --strict project OK |
| `237_tdn_inline_fragment_types_mask` | typed-document-node | typed-document-node | PASS | 3864 | 33.42 | PASS | exact byte-for-byte match (2 files, 31 symbols, 12458 bytes) + tsc --noEmit --strict project OK |
| `238_tdn_inline_fragment_types_inline_immutable` | typed-document-node | typed-document-node | PASS | 6126 | 29.12 | PASS | exact byte-for-byte match (2 files, 31 symbols, 12903 bytes) + tsc --noEmit --strict project OK |
| `239_tdn_graphql_tag_mode_parity` | typed-document-node | typed-document-node | PASS | 5660 | 30.21 | PASS | exact byte-for-byte match (2 files, 31 symbols, 5138 bytes) + tsc --noEmit --strict project OK |
| `240_tdn_plain_string_mode_parity` | typed-document-node | typed-document-node | PASS | 6143 | 30.61 | PASS | exact byte-for-byte match (2 files, 31 symbols, 5029 bytes) + tsc --noEmit --strict project OK |
| `241_tdn_near_operation_file_dedupe_combine` | typed-document-node | near-operation-file | PASS | 4779 | 47.30 | PASS | exact byte-for-byte match (4 files, 29 symbols, 9561 bytes) + tsc --noEmit --strict project OK |
| `242_tdn_near_operation_file_mask_string_mode` | typed-document-node | near-operation-file | PASS | 4424 | 27.70 | PASS | exact byte-for-byte match (4 files, 27 symbols, 6294 bytes) + tsc --noEmit --strict project OK |
| `243_relay_cursor_connections_client_preset` | relay | client-preset | PASS | 5822 | 41.45 | PASS | exact byte-for-byte match (4 files, 13 symbols, 15543 bytes) + tsc --noEmit --strict project OK |
| `244_relay_cursor_connections_graphql_request` | relay | graphql-request | PASS | 3620 | 17.50 | PASS | exact byte-for-byte match (1 files, 14 symbols, 3051 bytes) + tsc --noEmit --strict project OK |
| `245_relay_cursor_connections_near_op` | relay | near-operation-file | PASS | 6831 | 50.18 | PASS | exact byte-for-byte match (5 files, 33 symbols, 10240 bytes) + tsc --noEmit --strict project OK |
| `246_federation_v2_key_shareable_override_inaccessible` | federation | resolvers | PASS | 2436 | 26.70 | PASS | exact byte-for-byte match (1 files, 37 symbols, 9914 bytes) + tsc --noEmit --strict project OK |
| `247_federation_v2_multi_target_with_graphql_request` | federation | multi-target | PASS | 20449 | 65.14 | PASS | exact byte-for-byte match (10 files, 71 symbols, 71435 bytes) + tsc --noEmit --strict project OK |
| `248_oneof_polymorphic_mutations_client_preset` | oneof | client-preset | PASS | 3158 | 40.89 | PASS | exact byte-for-byte match (5 files, 18 symbols, 13365 bytes) + tsc --noEmit --strict project OK |
| `249_oneof_polymorphic_mutations_graphql_request` | oneof | graphql-request | PASS | 1882 | 24.45 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3532 bytes) + tsc --noEmit --strict project OK |
| `250_oneof_polymorphic_mutations_resolvers` | oneof | resolvers | PASS | 2321 | 21.79 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8935 bytes) + tsc --noEmit --strict project OK |
| `251_monorepo_fintech_ledger_all_targets` | ecosystem | multi-target | PASS | 22347 | 313.11 | PASS | exact byte-for-byte match (12 files, 103 symbols, 82076 bytes) + tsc --noEmit --strict project OK |
| `252_monorepo_healthcare_ehr_relay_federation` | ecosystem | multi-target | PASS | 19539 | 344.17 | PASS | exact byte-for-byte match (10 files, 74 symbols, 74660 bytes) + tsc --noEmit --strict project OK |
| `253_monorepo_media_streaming_tdn_and_sdk` | ecosystem | multi-target | PASS | 29919 | 259.81 | PASS | exact byte-for-byte match (12 files, 116 symbols, 81702 bytes) + tsc --noEmit --strict project OK |
| `254_pass12_grand_monorepo_graphql_request_relay_federation_oneof` | ecosystem | multi-target | PASS | 31046 | 113.50 | PASS | exact byte-for-byte match (12 files, 124 symbols, 102327 bytes) + tsc --noEmit --strict project OK |

## Benchmarks (In-Process Steady-State)

| Fixture | Generated Output | `@graphql-codegen/cli` (ms) | `graphql-codegen-rs` (ms) | Speedup |
|---|---|---:|---:|---:|
| `90_stress_200_types` | 51 KB `types.ts` + 35 KB `operations.ts` | 320.85 | 14.35 | **22.4x** |
| `91_stress_1000_types` | 284 KB `types.ts` + 152 KB `operations.ts` | 655.74 | 60.13 | **10.9x** |
| `92_stress_500_vue_ts_files` | 2 KB `types.ts` + 149 KB `operations.ts` | 2345.49 | 37.59 | **62.4x** |
| `60_stress_2000_types_enterprise` | 581 KB `types.ts` + 266 KB `operations.ts` | 1660.80 | 131.53 | **12.6x** |
| `75_stress_resolvers_500_types` | 354 KB `resolvers.ts` | 428.46 | 26.44 | **16.2x** |

**Incremental `--watch` Dependency Graph (500 `.vue`/`.ts`/`.graphql` files, 1-file edit):** `0.089 ms` median (`0.085 ms` min, `1` / `500` output regenerated)
