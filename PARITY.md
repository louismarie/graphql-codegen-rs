# Parity Scoreboard — graphql-codegen-rs

Upstream target: `@graphql-codegen/cli (TypeScript/Node.js)`

Oracle packages: `@graphql-codegen/add@8.0.0`, `@graphql-codegen/cli@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `typescript@7.0.2`

**Live Oracle + Recorded Corpus Score:** `142/142` (100.0%) — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-resolvers`, `fragment-matcher`, `schema-ast`, `typed-document-node`, `add`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, Federation v2, plus `typescript-vue-apollo` & `typescript-react-apollo` strict `tsc` verification

**TypeScript Strict Verification (`tsc --noEmit --strict`):** `307/307` generated & consumer files passed

| Case | Category | Mode | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |
|---|---|---|---|---:|---:|---|---|
| `01_shop_scalars` | scalars | standard | PASS | 719 | 30.23 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1745 bytes) + tsc --noEmit --strict OK |
| `02_audit_scalar_mappings` | scalars | standard | PASS | 377 | 22.34 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1940 bytes) + tsc --noEmit --strict OK |
| `03_fulfillment_enums` | enums | standard | PASS | 351 | 32.97 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1755 bytes) + tsc --noEmit --strict OK |
| `04_support_enum_types` | enums | standard | PASS | 334 | 20.97 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1361 bytes) + tsc --noEmit --strict OK |
| `05_survey_list_nullability` | nullability | standard | PASS | 297 | 22.49 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1683 bytes) + tsc --noEmit --strict OK |
| `06_shipping_input_defaults` | inputs | standard | PASS | 370 | 19.57 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2055 bytes) + tsc --noEmit --strict OK |
| `07_crm_recursive_filters` | inputs | standard | PASS | 393 | 19.51 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1872 bytes) + tsc --noEmit --strict OK |
| `08_library_interface_inheritance` | interfaces | standard | PASS | 537 | 20.88 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2501 bytes) + tsc --noEmit --strict OK |
| `09_marketplace_union` | unions | standard | PASS | 331 | 15.29 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `10_admin_schema_directives` | directives | standard | PASS | 360 | 23.34 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2020 bytes) + tsc --noEmit --strict OK |
| `11_blog_nested_fragments` | fragments | standard | PASS | 421 | 20.88 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1895 bytes) + tsc --noEmit --strict OK |
| `12_media_conditional_selections` | directives | standard | PASS | 409 | 18.78 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1634 bytes) + tsc --noEmit --strict OK |
| `13_relay_catalog` | relay | standard | PASS | 613 | 18.37 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2249 bytes) + tsc --noEmit --strict OK |
| `14_warehouse_custom_roots` | schema | standard | PASS | 458 | 36.18 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2015 bytes) + tsc --noEmit --strict OK |
| `15_storefront_query_extension` | operations | standard | PASS | 356 | 26.86 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1355 bytes) + tsc --noEmit --strict OK |
| `16_order_edge_names` | naming | standard | PASS | 327 | 21.81 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1408 bytes) + tsc --noEmit --strict OK |
| `17_chat_subscription` | operations | standard | PASS | 523 | 26.86 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2462 bytes) + tsc --noEmit --strict OK |
| `18_route_nested_variables` | variables | standard | PASS | 350 | 21.30 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1647 bytes) + tsc --noEmit --strict OK |
| `19_billing_schema_only` | schema | standard | PASS | 281 | 7.96 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1239 bytes) + tsc --noEmit --strict OK |
| `20_newsroom_fragment_query` | fragments | standard | PASS | 509 | 22.63 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2113 bytes) + tsc --noEmit --strict OK |
| `21_calendar_mapped_events` | scalars | standard | PASS | 403 | 12.25 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1719 bytes) + tsc --noEmit --strict OK |
| `22_inventory_mutation_batches` | operations | standard | PASS | 450 | 16.48 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2139 bytes) + tsc --noEmit --strict OK |
| `23_avoid_optionals_bool` | config | standard | PASS | 516 | 15.07 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3104 bytes) + tsc --noEmit --strict OK |
| `24_avoid_optionals_granular` | config | standard | PASS | 569 | 25.49 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3111 bytes) + tsc --noEmit --strict OK |
| `25_immutable_types` | config | standard | PASS | 580 | 14.76 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3561 bytes) + tsc --noEmit --strict OK |
| `26_use_type_imports` | config | standard | PASS | 578 | 16.24 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3121 bytes) + tsc --noEmit --strict OK |
| `27_skip_and_non_optional_typename` | config | standard | PASS | 582 | 13.01 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3155 bytes) + tsc --noEmit --strict OK |
| `28_const_enums` | enums | standard | PASS | 560 | 12.11 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3128 bytes) + tsc --noEmit --strict OK |
| `29_enums_as_const` | enums | standard | PASS | 533 | 10.96 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3162 bytes) + tsc --noEmit --strict OK |
| `30_strict_scalars_mapped` | scalars | standard | PASS | 578 | 11.91 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `31_default_scalar_type` | scalars | standard | PASS | 587 | 9.54 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `32_dedupe_fragments` | fragments | standard | PASS | 514 | 17.36 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2716 bytes) + tsc --noEmit --strict OK |
| `33_extract_ts_tsx` | extractor | standard | PASS | 590 | 16.27 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2936 bytes) + tsc --noEmit --strict OK |
| `34_extract_vue_sfc` | extractor | standard | PASS | 516 | 15.97 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2558 bytes) + tsc --noEmit --strict OK |
| `35_client_preset_docnode` | client-preset | client-preset | PASS | 547 | 13.25 | PASS | exact byte-for-byte match (4 files, 15 symbols, 11105 bytes) + tsc --noEmit --strict project OK |
| `36_client_preset_string` | client-preset | client-preset | PASS | 498 | 12.53 | PASS | exact byte-for-byte match (4 files, 14 symbols, 8625 bytes) + tsc --noEmit --strict project OK |
| `37_near_operation_file` | near-operation-file | near-operation-file | PASS | 525 | 23.49 | PASS | exact byte-for-byte match (3 files, 21 symbols, 2437 bytes) + tsc --noEmit --strict project OK |
| `38_introspection_json` | introspection | standard | PASS | 934 | 16.91 | PASS | exact byte-for-byte match (2 files, 24 symbols, 3592 bytes) + tsc --noEmit --strict OK |
| `39_http_introspection_live` | introspection | standard | PASS | 2053 | 20.73 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2840 bytes) + tsc --noEmit --strict OK |
| `40_multifile_schema_extend` | schema | standard | PASS | 669 | 22.58 | PASS | exact byte-for-byte match (2 files, 23 symbols, 3120 bytes) + tsc --noEmit --strict OK |
| `41_pre_resolve_types_false` | config | standard | PASS | 529 | 13.13 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2271 bytes) + tsc --noEmit --strict OK |
| `42_only_operation_types` | config | standard | PASS | 428 | 11.61 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1516 bytes) + tsc --noEmit --strict OK |
| `43_types_prefix_suffix` | naming | standard | PASS | 587 | 12.84 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2841 bytes) + tsc --noEmit --strict OK |
| `44_naming_convention` | naming | standard | PASS | 471 | 16.03 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2199 bytes) + tsc --noEmit --strict OK |
| `45_add_banner_and_codegen_ts` | config | standard | PASS | 364 | 12.77 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `46_federation_v2_subgraph` | federation | standard | PASS | 796 | 21.71 | PASS | exact byte-for-byte match (2 files, 27 symbols, 3962 bytes) + tsc --noEmit --strict OK |
| `47_github_style_graph` | enterprise | standard | PASS | 2196 | 32.17 | PASS | exact byte-for-byte match (2 files, 73 symbols, 13590 bytes) + tsc --noEmit --strict OK |
| `48_ecommerce_storefront_graph` | enterprise | standard | PASS | 1928 | 31.63 | PASS | exact byte-for-byte match (2 files, 59 symbols, 11606 bytes) + tsc --noEmit --strict OK |
| `49_analytics_filters_graph` | enterprise | standard | PASS | 4747 | 21.68 | PASS | exact byte-for-byte match (2 files, 43 symbols, 10700 bytes) + tsc --noEmit --strict OK |
| `50_typed_document_node_ops` | typed-document-node | typed-document-node | PASS | 749 | 25.42 | PASS | exact byte-for-byte match (2 files, 26 symbols, 7680 bytes) + tsc --noEmit --strict project OK |
| `51_typed_document_node_directives` | typed-document-node | typed-document-node | PASS | 691 | 14.07 | PASS | exact byte-for-byte match (2 files, 20 symbols, 7409 bytes) + tsc --noEmit --strict project OK |
| `52_typed_document_node_typename_pure` | typed-document-node | typed-document-node | PASS | 539 | 18.26 | PASS | exact byte-for-byte match (2 files, 17 symbols, 5057 bytes) + tsc --noEmit --strict project OK |
| `53_typed_document_node_custom_vars` | typed-document-node | typed-document-node | PASS | 548 | 17.96 | PASS | exact byte-for-byte match (2 files, 20 symbols, 5267 bytes) + tsc --noEmit --strict project OK |
| `54_typed_document_node_string_mode` | typed-document-node | typed-document-node | PASS | 482 | 14.59 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2723 bytes) + tsc --noEmit --strict project OK |
| `55_typed_document_node_fragments` | typed-document-node | typed-document-node | PASS | 793 | 18.47 | PASS | exact byte-for-byte match (2 files, 23 symbols, 11107 bytes) + tsc --noEmit --strict project OK |
| `56_vue_apollo_composables` | vue-apollo | vue-apollo | PASS | 1111 | 15.71 | PASS | exact byte-for-byte match (3 files, 55 symbols, 16168 bytes) + tsc --noEmit --strict project OK |
| `57_react_apollo_hooks` | react-apollo | react-apollo | PASS | 1166 | 11.25 | PASS | exact byte-for-byte match (3 files, 65 symbols, 14355 bytes) + tsc --noEmit --strict project OK |
| `58_incremental_cache_noop` | cache | standard | PASS | 452 | 12.67 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1845 bytes) + tsc --noEmit --strict OK |
| `59_custom_directives_and_descriptions` | directives | standard | PASS | 555 | 18.94 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3996 bytes) + tsc --noEmit --strict OK |
| `60_stress_2000_types_enterprise` | stress | standard | PASS | 122681 | 1292.75 | PASS | exact byte-for-byte match (2 files, 4415 symbols, 868324 bytes) + tsc --noEmit --strict OK |
| `61_resolvers_basic_crud` | resolvers | resolvers | PASS | 610 | 20.45 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8483 bytes) + tsc --noEmit --strict project OK |
| `62_resolvers_context_type` | resolvers | resolvers | PASS | 314 | 13.87 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5953 bytes) + tsc --noEmit --strict project OK |
| `63_resolvers_mappers_models` | resolvers | resolvers | PASS | 363 | 12.82 | PASS | exact byte-for-byte match (1 files, 31 symbols, 6891 bytes) + tsc --noEmit --strict project OK |
| `64_resolvers_unions_interfaces` | resolvers | resolvers | PASS | 527 | 14.22 | PASS | exact byte-for-byte match (1 files, 42 symbols, 9560 bytes) + tsc --noEmit --strict project OK |
| `65_resolvers_subscriptions` | resolvers | resolvers | PASS | 369 | 10.49 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6816 bytes) + tsc --noEmit --strict project OK |
| `66_resolvers_federation_reference` | resolvers | resolvers | PASS | 437 | 17.62 | PASS | exact byte-for-byte match (1 files, 33 symbols, 8179 bytes) + tsc --noEmit --strict project OK |
| `67_fragment_matcher_possible_types` | fragment-matcher | fragment-matcher | PASS | 121 | 7.76 | PASS | exact byte-for-byte match (2 files, 2 symbols, 631 bytes) + tsc --noEmit --strict project OK |
| `68_enum_values_custom_map` | enums | standard | PASS | 467 | 16.56 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1711 bytes) + tsc --noEmit --strict project OK |
| `69_scalar_external_imports` | scalars | standard | PASS | 490 | 15.92 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2198 bytes) + tsc --noEmit --strict project OK |
| `70_omit_and_custom_op_suffix` | naming | standard | PASS | 457 | 14.82 | PASS | exact byte-for-byte match (2 files, 19 symbols, 1888 bytes) + tsc --noEmit --strict OK |
| `71_declaration_kind_interface` | config | standard | PASS | 403 | 16.49 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1751 bytes) + tsc --noEmit --strict OK |
| `72_custom_maybe_value` | config | standard | PASS | 442 | 18.94 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2049 bytes) + tsc --noEmit --strict OK |
| `73_export_fragment_spread_subtypes` | fragments | standard | PASS | 405 | 13.60 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1693 bytes) + tsc --noEmit --strict project OK |
| `74_fullstack_schema_ops_and_resolvers` | fullstack | fullstack | PASS | 970 | 23.22 | PASS | exact byte-for-byte match (4 files, 52 symbols, 13020 bytes) + tsc --noEmit --strict project OK |
| `75_stress_resolvers_500_types` | stress | resolvers | PASS | 29856 | 225.60 | PASS | exact byte-for-byte match (1 files, 1164 symbols, 362669 bytes) + tsc --noEmit --strict project OK |
| `76_dedupe_operation_suffix` | naming | standard | PASS | 517 | 17.40 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1660 bytes) + tsc --noEmit --strict OK |
| `77_introspection_queries` | regression | standard | PASS | 954 | 18.01 | PASS | exact byte-for-byte match (2 files, 26 symbols, 14145 bytes) + tsc --noEmit --strict OK |
| `78_client_preset_plain_graphql` | regression | client-preset | PASS | 420 | 15.12 | PASS | exact byte-for-byte match (4 files, 12 symbols, 8301 bytes) + tsc --noEmit --strict project OK |
| `79_vue_sfc_script_order_and_regex` | regression | client-preset | PASS | 413 | 16.84 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8275 bytes) + tsc --noEmit --strict project OK |
| `80_template_interpolations_pluck` | regression | client-preset | PASS | 510 | 15.12 | PASS | exact byte-for-byte match (4 files, 14 symbols, 9945 bytes) + tsc --noEmit --strict project OK |
| `81_include_skip_conditional_fields` | regression | standard | PASS | 574 | 15.37 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1787 bytes) + tsc --noEmit --strict OK |
| `82_interface_implements_interface` | regression | standard | PASS | 665 | 18.96 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2670 bytes) + tsc --noEmit --strict OK |
| `83_block_strings_and_unicode_escapes` | regression | typed-document-node | PASS | 396 | 17.23 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2641 bytes) + tsc --noEmit --strict project OK |
| `84_deep_nesting_dos_guard` | regression | standard | PASS | 308 | 18.30 | - | rejected cleanly as expected: operations.graphql: Syntax Error (1:531): Document nesting exceeds the maximum depth of 128. |
| `85_skip_typename_for_root` | config | standard | PASS | 570 | 16.23 | PASS | exact byte-for-byte match (2 files, 18 symbols, 1854 bytes) + tsc --noEmit --strict OK |
| `86_strict_scalars_unmapped_error` | scalars | standard | PASS | 222 | 13.60 | - | rejected cleanly as expected: invalid configuration: Unknown scalar type UnmappedMoney. Please override it using the "scalars" configuration field! |
| `87_array_input_coercion_false` | config | standard | PASS | 492 | 29.42 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1868 bytes) + tsc --noEmit --strict OK |
| `88_future_proof_enums_and_unions` | config | standard | PASS | 471 | 25.92 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1795 bytes) + tsc --noEmit --strict OK |
| `89_future_proof_enums_as_types_immutable` | config | standard | PASS | 430 | 21.63 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1920 bytes) + tsc --noEmit --strict OK |
| `90_stress_200_types` | stress | standard | PASS | 11124 | 145.68 | PASS | exact byte-for-byte match (2 files, 474 symbols, 89095 bytes) + tsc --noEmit --strict OK |
| `91_stress_1000_types` | stress | standard | PASS | 49000 | 596.18 | PASS | exact byte-for-byte match (2 files, 2270 symbols, 447028 bytes) + tsc --noEmit --strict OK |
| `92_stress_500_vue_ts_files` | stress | standard | PASS | 38132 | 2023.09 | PASS | exact byte-for-byte match (2 files, 1023 symbols, 155533 bytes) + tsc --noEmit --strict OK |
| `93_use_implementing_types` | interfaces | standard | PASS | 443 | 14.29 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1803 bytes) + tsc --noEmit --strict OK |
| `94_inline_fragment_types_combine` | fragments | standard | PASS | 461 | 12.17 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1946 bytes) + tsc --noEmit --strict OK |
| `95_inline_fragment_types_mask` | fragments | standard | PASS | 365 | 15.38 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1576 bytes) + tsc --noEmit --strict OK |
| `96_merge_fragment_types_small_and_large` | fragments | standard | PASS | 601 | 14.97 | PASS | exact byte-for-byte match (2 files, 19 symbols, 2777 bytes) + tsc --noEmit --strict OK |
| `97_avoid_optionals_full_granular` | config | standard | PASS | 363 | 24.71 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1657 bytes) + tsc --noEmit --strict OK |
| `98_naming_convention_granular_underscore` | naming | standard | PASS | 289 | 11.85 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `99_naming_convention_transform_underscore_true` | naming | standard | PASS | 323 | 11.68 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1362 bytes) + tsc --noEmit --strict OK |
| `100_schema_ast_basic_and_deprecated` | schema-ast | schema-ast | PASS | 197 | 10.09 | - | exact byte-for-byte match (1 files, 5 symbols, 750 bytes) |
| `101_schema_ast_include_directives` | schema-ast | schema-ast | PASS | 126 | 10.34 | - | exact byte-for-byte match (1 files, 2 symbols, 573 bytes) |
| `102_schema_ast_introspection_and_federation` | schema-ast | schema-ast | PASS | 246 | 9.81 | - | exact byte-for-byte match (1 files, 10 symbols, 7257 bytes) |
| `103_enterprise_mega_schema_multiframework` | enterprise | standard | PASS | 8511 | 156.84 | PASS | exact byte-for-byte match (2 files, 296 symbols, 74268 bytes) + tsc --noEmit --strict OK |
| `104_only_operation_types_and_pre_resolve_false` | config | standard | PASS | 1010 | 19.04 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `105_client_preset_no_fragment_masking` | presets | client-preset | PASS | 631 | 36.99 | PASS | exact byte-for-byte match (3 files, 11 symbols, 5006 bytes) + tsc --noEmit --strict project OK |
| `106_client_preset_custom_unmask_function` | presets | client-preset | PASS | 636 | 28.10 | PASS | exact byte-for-byte match (4 files, 12 symbols, 9155 bytes) + tsc --noEmit --strict project OK |
| `107_client_preset_persisted_documents_docnode` | presets | client-preset | PASS | 1207 | 23.27 | PASS | exact byte-for-byte match (5 files, 18 symbols, 16266 bytes) + tsc --noEmit --strict project OK |
| `108_client_preset_persisted_documents_string_mode` | presets | client-preset | PASS | 822 | 18.86 | PASS | exact byte-for-byte match (5 files, 12 symbols, 7899 bytes) + tsc --noEmit --strict project OK |
| `109_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 911 | 27.68 | PASS | exact byte-for-byte match (5 files, 8 symbols, 7169 bytes) + tsc --noEmit --strict project OK |
| `110_client_preset_persisted_sha1_and_defer` | presets | client-preset | PASS | 988 | 30.41 | PASS | exact byte-for-byte match (5 files, 11 symbols, 9627 bytes) + tsc --noEmit --strict project OK |
| `111_client_preset_vue_tsx_string_mode_enums` | presets | client-preset | PASS | 682 | 29.97 | PASS | exact byte-for-byte match (4 files, 12 symbols, 7834 bytes) + tsc --noEmit --strict project OK |
| `112_near_op_folder_and_custom_extension` | presets | near-operation-file | PASS | 1269 | 36.40 | PASS | exact byte-for-byte match (3 files, 25 symbols, 2787 bytes) + tsc --noEmit --strict project OK |
| `113_near_op_cross_dir_fragment_imports_combine` | presets | near-operation-file | PASS | 1440 | 27.88 | PASS | exact byte-for-byte match (3 files, 27 symbols, 3044 bytes) + tsc --noEmit --strict project OK |
| `114_near_op_cross_dir_fragment_imports_mask` | presets | near-operation-file | PASS | 1155 | 28.71 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2738 bytes) + tsc --noEmit --strict project OK |
| `115_near_op_vue_ts_tsx_colocated` | presets | near-operation-file | PASS | 1496 | 35.12 | PASS | exact byte-for-byte match (4 files, 28 symbols, 3349 bytes) + tsc --noEmit --strict project OK |
| `116_near_op_nested_base_types_path` | presets | near-operation-file | PASS | 1097 | 21.92 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2629 bytes) + tsc --noEmit --strict project OK |
| `117_federation_v2_subgraph_typescript_and_ops` | federation | standard | PASS | 1167 | 18.55 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2157 bytes) + tsc --noEmit --strict OK |
| `118_federation_v2_subgraph_resolvers_link` | federation | resolvers | PASS | 1442 | 15.61 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10395 bytes) + tsc --noEmit --strict project OK |
| `119_federation_v2_entities_service_fullstack` | federation | fullstack | PASS | 2281 | 23.62 | PASS | exact byte-for-byte match (4 files, 63 symbols, 15969 bytes) + tsc --noEmit --strict project OK |
| `120_federation_v2_interface_key_and_non_resolvable` | federation | resolvers | PASS | 1312 | 33.05 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10819 bytes) + tsc --noEmit --strict project OK |
| `121_validator_cyclic_fragment_spread_error` | validation | standard | PASS | 536 | 11.39 | - | rejected cleanly as expected: GraphQL document validation failed: 8:3: error [NoFragmentCycles]: Cannot spread fragment "FragA" within itself via "FragB". (see also: 3:3) |
| `122_validator_invalid_variable_and_unknown_field_error` | validation | standard | PASS | 468 | 13.87 | - | rejected cleanly as expected: GraphQL document validation failed: 1:29: error [VariablesAreInputTypes]: Variable "$userObj" cannot be non-input type "User!". |
| `123_resolvers_mappers_default_alias_generics` | resolvers | resolvers | PASS | 1178 | 19.33 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10413 bytes) + tsc --noEmit --strict project OK |
| `124_resolvers_mappers_interface_union_enum` | resolvers | resolvers | PASS | 953 | 10.64 | PASS | exact byte-for-byte match (1 files, 49 symbols, 11031 bytes) + tsc --noEmit --strict project OK |
| `125_resolvers_default_mapper_placeholder` | resolvers | resolvers | PASS | 1564 | 13.58 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11653 bytes) + tsc --noEmit --strict project OK |
| `126_resolvers_default_mapper_external_module` | resolvers | resolvers | PASS | 1572 | 13.89 | PASS | exact byte-for-byte match (1 files, 50 symbols, 12045 bytes) + tsc --noEmit --strict project OK |
| `127_resolvers_root_value_and_default_context` | resolvers | resolvers | PASS | 652 | 10.91 | PASS | exact byte-for-byte match (1 files, 30 symbols, 5710 bytes) + tsc --noEmit --strict project OK |
| `128_resolvers_custom_resolver_fn_and_callable` | resolvers | resolvers | PASS | 1549 | 14.16 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11461 bytes) + tsc --noEmit --strict project OK |
| `129_resolvers_custom_resolver_fn_inline_and_wrapper` | resolvers | resolvers | PASS | 539 | 10.54 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5515 bytes) + tsc --noEmit --strict project OK |
| `130_resolvers_avoid_optionals_bool_and_granular` | resolvers | resolvers | PASS | 1538 | 14.48 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11296 bytes) + tsc --noEmit --strict project OK |
| `131_resolvers_federation_mappers_callable_avoid_opt` | federation | resolvers | PASS | 1342 | 14.70 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10582 bytes) + tsc --noEmit --strict project OK |
| `132_numeric_enums_and_enum_values` | config | standard | PASS | 837 | 18.61 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1622 bytes) + tsc --noEmit --strict OK |
| `133_const_enums_and_immutable_types_combo` | config | standard | PASS | 937 | 19.27 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2443 bytes) + tsc --noEmit --strict OK |
| `134_declaration_kind_object_granular` | config | standard | PASS | 866 | 21.02 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2142 bytes) + tsc --noEmit --strict OK |
| `135_declaration_kind_interface_with_operations` | config | standard | PASS | 838 | 20.08 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2009 bytes) + tsc --noEmit --strict OK |
| `136_export_subtypes_omit_result_dedupe_combo` | config | standard | PASS | 1493 | 14.52 | PASS | exact byte-for-byte match (2 files, 25 symbols, 2567 bytes) + tsc --noEmit --strict OK |
| `137_jsdoc_escaping_multiline_and_deprecated` | schema | standard | PASS | 1268 | 25.98 | PASS | exact byte-for-byte match (2 files, 15 symbols, 3495 bytes) + tsc --noEmit --strict OK |
| `138_recursive_inputs_mutually_nested_union_interface_directives` | operations | standard | PASS | 3474 | 23.39 | PASS | exact byte-for-byte match (2 files, 37 symbols, 5358 bytes) + tsc --noEmit --strict OK |
| `139_extract_vue3_script_setup_generics` | extraction | standard | PASS | 885 | 18.29 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1395 bytes) + tsc --noEmit --strict OK |
| `140_extract_ts_tsx_generics_casts_nested_templates` | extraction | standard | PASS | 1153 | 29.30 | PASS | exact byte-for-byte match (2 files, 22 symbols, 2109 bytes) + tsc --noEmit --strict OK |
| `141_client_preset_vue3_generics_and_tsx_casts` | presets | client-preset | PASS | 1027 | 22.85 | PASS | exact byte-for-byte match (4 files, 14 symbols, 10439 bytes) + tsc --noEmit --strict project OK |
| `142_fullstack_mappers_numeric_enums_vue_generics` | fullstack | fullstack | PASS | 1971 | 48.57 | PASS | exact byte-for-byte match (4 files, 48 symbols, 11321 bytes) + tsc --noEmit --strict project OK |

## Benchmarks (In-Process Steady-State)

| Fixture | Generated Output | `@graphql-codegen/cli` (ms) | `graphql-codegen-rs` (ms) | Speedup |
|---|---|---:|---:|---:|
| `90_stress_200_types` | 51 KB `types.ts` + 35 KB `operations.ts` | 219.27 | 13.57 | **16.2x** |
| `91_stress_1000_types` | 284 KB `types.ts` + 152 KB `operations.ts` | 689.47 | 62.29 | **11.1x** |
| `92_stress_500_vue_ts_files` | 2 KB `types.ts` + 149 KB `operations.ts` | 2447.36 | 35.14 | **69.6x** |
| `60_stress_2000_types_enterprise` | 581 KB `types.ts` + 266 KB `operations.ts` | 1229.92 | 112.78 | **10.9x** |
| `75_stress_resolvers_500_types` | 354 KB `resolvers.ts` | 261.50 | 25.20 | **10.4x** |

**Incremental `--watch` Dependency Graph (500 `.vue`/`.ts`/`.graphql` files, 1-file edit):** `0.098 ms` median (`0.080 ms` min, `1` / `500` output regenerated)
