# Parity Scoreboard — graphql-codegen-rs

Upstream target: `@graphql-codegen/cli (TypeScript/Node.js)`

Oracle packages: `@graphql-codegen/add@8.0.0`, `@graphql-codegen/cli@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/introspection@7.0.0`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-generic-sdk@6.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `typescript@7.0.2`

**Live Oracle + Recorded Corpus Score:** `226/226` (100.0%) — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-generic-sdk`, `typescript-resolvers`, `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `add`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, Federation v2, plus `typescript-vue-apollo` & `typescript-react-apollo` strict `tsc` verification

**TypeScript Strict Verification (`tsc --noEmit --strict`):** `537/537` generated & consumer files passed

| Case | Category | Mode | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |
|---|---|---|---|---:|---:|---|---|
| `01_shop_scalars` | scalars | standard | PASS | 815 | 14.63 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1745 bytes) + tsc --noEmit --strict OK |
| `02_audit_scalar_mappings` | scalars | standard | PASS | 348 | 13.34 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1940 bytes) + tsc --noEmit --strict OK |
| `03_fulfillment_enums` | enums | standard | PASS | 279 | 13.78 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1755 bytes) + tsc --noEmit --strict OK |
| `04_support_enum_types` | enums | standard | PASS | 224 | 11.54 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1361 bytes) + tsc --noEmit --strict OK |
| `05_survey_list_nullability` | nullability | standard | PASS | 294 | 12.59 | PASS | exact byte-for-byte match (2 files, 10 symbols, 1683 bytes) + tsc --noEmit --strict OK |
| `06_shipping_input_defaults` | inputs | standard | PASS | 252 | 10.96 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2055 bytes) + tsc --noEmit --strict OK |
| `07_crm_recursive_filters` | inputs | standard | PASS | 214 | 11.45 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1872 bytes) + tsc --noEmit --strict OK |
| `08_library_interface_inheritance` | interfaces | standard | PASS | 328 | 11.54 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2501 bytes) + tsc --noEmit --strict OK |
| `09_marketplace_union` | unions | standard | PASS | 199 | 7.99 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `10_admin_schema_directives` | directives | standard | PASS | 236 | 14.29 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2020 bytes) + tsc --noEmit --strict OK |
| `11_blog_nested_fragments` | fragments | standard | PASS | 384 | 15.34 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1895 bytes) + tsc --noEmit --strict OK |
| `12_media_conditional_selections` | directives | standard | PASS | 273 | 18.57 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1634 bytes) + tsc --noEmit --strict OK |
| `13_relay_catalog` | relay | standard | PASS | 281 | 15.67 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2249 bytes) + tsc --noEmit --strict OK |
| `14_warehouse_custom_roots` | schema | standard | PASS | 335 | 10.62 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2015 bytes) + tsc --noEmit --strict OK |
| `15_storefront_query_extension` | operations | standard | PASS | 187 | 10.88 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1355 bytes) + tsc --noEmit --strict OK |
| `16_order_edge_names` | naming | standard | PASS | 259 | 10.14 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1408 bytes) + tsc --noEmit --strict OK |
| `17_chat_subscription` | operations | standard | PASS | 552 | 13.88 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2462 bytes) + tsc --noEmit --strict OK |
| `18_route_nested_variables` | variables | standard | PASS | 328 | 15.77 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1647 bytes) + tsc --noEmit --strict OK |
| `19_billing_schema_only` | schema | standard | PASS | 172 | 7.04 | PASS | exact byte-for-byte match (2 files, 11 symbols, 1239 bytes) + tsc --noEmit --strict OK |
| `20_newsroom_fragment_query` | fragments | standard | PASS | 331 | 9.64 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2113 bytes) + tsc --noEmit --strict OK |
| `21_calendar_mapped_events` | scalars | standard | PASS | 214 | 13.99 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1719 bytes) + tsc --noEmit --strict OK |
| `22_inventory_mutation_batches` | operations | standard | PASS | 245 | 15.94 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2139 bytes) + tsc --noEmit --strict OK |
| `23_avoid_optionals_bool` | config | standard | PASS | 309 | 12.03 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3104 bytes) + tsc --noEmit --strict OK |
| `24_avoid_optionals_granular` | config | standard | PASS | 310 | 21.19 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3111 bytes) + tsc --noEmit --strict OK |
| `25_immutable_types` | config | standard | PASS | 309 | 16.82 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3561 bytes) + tsc --noEmit --strict OK |
| `26_use_type_imports` | config | standard | PASS | 308 | 15.05 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3121 bytes) + tsc --noEmit --strict OK |
| `27_skip_and_non_optional_typename` | config | standard | PASS | 351 | 14.15 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3155 bytes) + tsc --noEmit --strict OK |
| `28_const_enums` | enums | standard | PASS | 303 | 13.62 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3128 bytes) + tsc --noEmit --strict OK |
| `29_enums_as_const` | enums | standard | PASS | 381 | 16.14 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3162 bytes) + tsc --noEmit --strict OK |
| `30_strict_scalars_mapped` | scalars | standard | PASS | 301 | 12.04 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `31_default_scalar_type` | scalars | standard | PASS | 320 | 11.30 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3119 bytes) + tsc --noEmit --strict OK |
| `32_dedupe_fragments` | fragments | standard | PASS | 297 | 12.27 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2716 bytes) + tsc --noEmit --strict OK |
| `33_extract_ts_tsx` | extractor | standard | PASS | 313 | 11.49 | PASS | exact byte-for-byte match (2 files, 20 symbols, 2936 bytes) + tsc --noEmit --strict OK |
| `34_extract_vue_sfc` | extractor | standard | PASS | 262 | 10.59 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2558 bytes) + tsc --noEmit --strict OK |
| `35_client_preset_docnode` | client-preset | client-preset | PASS | 274 | 11.14 | PASS | exact byte-for-byte match (4 files, 15 symbols, 11105 bytes) + tsc --noEmit --strict project OK |
| `36_client_preset_string` | client-preset | client-preset | PASS | 244 | 7.68 | PASS | exact byte-for-byte match (4 files, 14 symbols, 8625 bytes) + tsc --noEmit --strict project OK |
| `37_near_operation_file` | near-operation-file | near-operation-file | PASS | 288 | 9.69 | PASS | exact byte-for-byte match (3 files, 21 symbols, 2437 bytes) + tsc --noEmit --strict project OK |
| `38_introspection_json` | introspection | standard | PASS | 493 | 9.70 | PASS | exact byte-for-byte match (2 files, 24 symbols, 3592 bytes) + tsc --noEmit --strict OK |
| `39_http_introspection_live` | introspection | standard | PASS | 1117 | 14.99 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2840 bytes) + tsc --noEmit --strict OK |
| `40_multifile_schema_extend` | schema | standard | PASS | 377 | 11.37 | PASS | exact byte-for-byte match (2 files, 23 symbols, 3120 bytes) + tsc --noEmit --strict OK |
| `41_pre_resolve_types_false` | config | standard | PASS | 320 | 10.02 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2271 bytes) + tsc --noEmit --strict OK |
| `42_only_operation_types` | config | standard | PASS | 231 | 9.97 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1516 bytes) + tsc --noEmit --strict OK |
| `43_types_prefix_suffix` | naming | standard | PASS | 429 | 8.61 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2841 bytes) + tsc --noEmit --strict OK |
| `44_naming_convention` | naming | standard | PASS | 256 | 8.02 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2199 bytes) + tsc --noEmit --strict OK |
| `45_add_banner_and_codegen_ts` | config | standard | PASS | 193 | 9.11 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `46_federation_v2_subgraph` | federation | standard | PASS | 439 | 13.65 | PASS | exact byte-for-byte match (2 files, 27 symbols, 3962 bytes) + tsc --noEmit --strict OK |
| `47_github_style_graph` | enterprise | standard | PASS | 1212 | 24.00 | PASS | exact byte-for-byte match (2 files, 73 symbols, 13590 bytes) + tsc --noEmit --strict OK |
| `48_ecommerce_storefront_graph` | enterprise | standard | PASS | 1110 | 31.34 | PASS | exact byte-for-byte match (2 files, 59 symbols, 11606 bytes) + tsc --noEmit --strict OK |
| `49_analytics_filters_graph` | enterprise | standard | PASS | 971 | 13.39 | PASS | exact byte-for-byte match (2 files, 43 symbols, 10700 bytes) + tsc --noEmit --strict OK |
| `50_typed_document_node_ops` | typed-document-node | typed-document-node | PASS | 418 | 11.09 | PASS | exact byte-for-byte match (2 files, 26 symbols, 7680 bytes) + tsc --noEmit --strict project OK |
| `51_typed_document_node_directives` | typed-document-node | typed-document-node | PASS | 644 | 9.40 | PASS | exact byte-for-byte match (2 files, 20 symbols, 7409 bytes) + tsc --noEmit --strict project OK |
| `52_typed_document_node_typename_pure` | typed-document-node | typed-document-node | PASS | 478 | 9.75 | PASS | exact byte-for-byte match (2 files, 17 symbols, 5057 bytes) + tsc --noEmit --strict project OK |
| `53_typed_document_node_custom_vars` | typed-document-node | typed-document-node | PASS | 455 | 9.14 | PASS | exact byte-for-byte match (2 files, 20 symbols, 5267 bytes) + tsc --noEmit --strict project OK |
| `54_typed_document_node_string_mode` | typed-document-node | typed-document-node | PASS | 276 | 9.34 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2723 bytes) + tsc --noEmit --strict project OK |
| `55_typed_document_node_fragments` | typed-document-node | typed-document-node | PASS | 582 | 18.28 | PASS | exact byte-for-byte match (2 files, 23 symbols, 11107 bytes) + tsc --noEmit --strict project OK |
| `56_vue_apollo_composables` | vue-apollo | vue-apollo | PASS | 642 | 9.63 | PASS | exact byte-for-byte match (3 files, 55 symbols, 16168 bytes) + tsc --noEmit --strict project OK |
| `57_react_apollo_hooks` | react-apollo | react-apollo | PASS | 630 | 11.82 | PASS | exact byte-for-byte match (3 files, 65 symbols, 14355 bytes) + tsc --noEmit --strict project OK |
| `58_incremental_cache_noop` | cache | standard | PASS | 234 | 7.64 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1845 bytes) + tsc --noEmit --strict OK |
| `59_custom_directives_and_descriptions` | directives | standard | PASS | 325 | 11.07 | PASS | exact byte-for-byte match (2 files, 17 symbols, 3996 bytes) + tsc --noEmit --strict OK |
| `60_stress_2000_types_enterprise` | stress | standard | PASS | 74761 | 913.24 | PASS | exact byte-for-byte match (2 files, 4415 symbols, 868324 bytes) + tsc --noEmit --strict OK |
| `61_resolvers_basic_crud` | resolvers | resolvers | PASS | 332 | 9.76 | PASS | exact byte-for-byte match (1 files, 40 symbols, 8483 bytes) + tsc --noEmit --strict project OK |
| `62_resolvers_context_type` | resolvers | resolvers | PASS | 159 | 5.26 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5953 bytes) + tsc --noEmit --strict project OK |
| `63_resolvers_mappers_models` | resolvers | resolvers | PASS | 201 | 5.49 | PASS | exact byte-for-byte match (1 files, 31 symbols, 6891 bytes) + tsc --noEmit --strict project OK |
| `64_resolvers_unions_interfaces` | resolvers | resolvers | PASS | 322 | 4.90 | PASS | exact byte-for-byte match (1 files, 42 symbols, 9560 bytes) + tsc --noEmit --strict project OK |
| `65_resolvers_subscriptions` | resolvers | resolvers | PASS | 192 | 6.82 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6816 bytes) + tsc --noEmit --strict project OK |
| `66_resolvers_federation_reference` | resolvers | resolvers | PASS | 243 | 6.87 | PASS | exact byte-for-byte match (1 files, 33 symbols, 8179 bytes) + tsc --noEmit --strict project OK |
| `67_fragment_matcher_possible_types` | fragment-matcher | fragment-matcher | PASS | 65 | 2.86 | PASS | exact byte-for-byte match (2 files, 2 symbols, 631 bytes) + tsc --noEmit --strict project OK |
| `68_enum_values_custom_map` | enums | standard | PASS | 259 | 8.59 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1711 bytes) + tsc --noEmit --strict project OK |
| `69_scalar_external_imports` | scalars | standard | PASS | 245 | 9.66 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2198 bytes) + tsc --noEmit --strict project OK |
| `70_omit_and_custom_op_suffix` | naming | standard | PASS | 271 | 10.08 | PASS | exact byte-for-byte match (2 files, 19 symbols, 1888 bytes) + tsc --noEmit --strict OK |
| `71_declaration_kind_interface` | config | standard | PASS | 202 | 6.76 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1751 bytes) + tsc --noEmit --strict OK |
| `72_custom_maybe_value` | config | standard | PASS | 228 | 11.23 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2049 bytes) + tsc --noEmit --strict OK |
| `73_export_fragment_spread_subtypes` | fragments | standard | PASS | 212 | 8.58 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1693 bytes) + tsc --noEmit --strict project OK |
| `74_fullstack_schema_ops_and_resolvers` | fullstack | fullstack | PASS | 521 | 10.95 | PASS | exact byte-for-byte match (4 files, 52 symbols, 13020 bytes) + tsc --noEmit --strict project OK |
| `75_stress_resolvers_500_types` | stress | resolvers | PASS | 13706 | 109.32 | PASS | exact byte-for-byte match (1 files, 1164 symbols, 362669 bytes) + tsc --noEmit --strict project OK |
| `76_dedupe_operation_suffix` | naming | standard | PASS | 299 | 6.85 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1660 bytes) + tsc --noEmit --strict OK |
| `77_introspection_queries` | regression | standard | PASS | 486 | 9.73 | PASS | exact byte-for-byte match (2 files, 26 symbols, 14145 bytes) + tsc --noEmit --strict OK |
| `78_client_preset_plain_graphql` | regression | client-preset | PASS | 221 | 9.42 | PASS | exact byte-for-byte match (4 files, 12 symbols, 8301 bytes) + tsc --noEmit --strict project OK |
| `79_vue_sfc_script_order_and_regex` | regression | client-preset | PASS | 201 | 9.60 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8275 bytes) + tsc --noEmit --strict project OK |
| `80_template_interpolations_pluck` | regression | client-preset | PASS | 239 | 10.42 | PASS | exact byte-for-byte match (4 files, 14 symbols, 9945 bytes) + tsc --noEmit --strict project OK |
| `81_include_skip_conditional_fields` | regression | standard | PASS | 289 | 8.07 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1787 bytes) + tsc --noEmit --strict OK |
| `82_interface_implements_interface` | regression | standard | PASS | 346 | 8.68 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2670 bytes) + tsc --noEmit --strict OK |
| `83_block_strings_and_unicode_escapes` | regression | typed-document-node | PASS | 196 | 7.49 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2641 bytes) + tsc --noEmit --strict project OK |
| `84_deep_nesting_dos_guard` | regression | standard | PASS | 139 | 7.75 | - | rejected cleanly as expected: operations.graphql: Syntax Error (1:531): Document nesting exceeds the maximum depth of 128. |
| `85_skip_typename_for_root` | config | standard | PASS | 244 | 8.04 | PASS | exact byte-for-byte match (2 files, 18 symbols, 1854 bytes) + tsc --noEmit --strict OK |
| `86_strict_scalars_unmapped_error` | scalars | standard | PASS | 114 | 7.57 | - | rejected cleanly as expected: invalid configuration: Unknown scalar type UnmappedMoney. Please override it using the "scalars" configuration field! |
| `87_array_input_coercion_false` | config | standard | PASS | 233 | 15.36 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1868 bytes) + tsc --noEmit --strict OK |
| `88_future_proof_enums_and_unions` | config | standard | PASS | 222 | 12.29 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1795 bytes) + tsc --noEmit --strict OK |
| `89_future_proof_enums_as_types_immutable` | config | standard | PASS | 219 | 10.64 | PASS | exact byte-for-byte match (2 files, 15 symbols, 1920 bytes) + tsc --noEmit --strict OK |
| `90_stress_200_types` | stress | standard | PASS | 7496 | 94.19 | PASS | exact byte-for-byte match (2 files, 474 symbols, 89095 bytes) + tsc --noEmit --strict OK |
| `91_stress_1000_types` | stress | standard | PASS | 48017 | 342.97 | PASS | exact byte-for-byte match (2 files, 2270 symbols, 447028 bytes) + tsc --noEmit --strict OK |
| `92_stress_500_vue_ts_files` | stress | standard | PASS | 30796 | 1050.84 | PASS | exact byte-for-byte match (2 files, 1023 symbols, 155533 bytes) + tsc --noEmit --strict OK |
| `93_use_implementing_types` | interfaces | standard | PASS | 407 | 9.60 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1803 bytes) + tsc --noEmit --strict OK |
| `94_inline_fragment_types_combine` | fragments | standard | PASS | 339 | 9.85 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1946 bytes) + tsc --noEmit --strict OK |
| `95_inline_fragment_types_mask` | fragments | standard | PASS | 290 | 8.58 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1576 bytes) + tsc --noEmit --strict OK |
| `96_merge_fragment_types_small_and_large` | fragments | standard | PASS | 504 | 9.99 | PASS | exact byte-for-byte match (2 files, 19 symbols, 2777 bytes) + tsc --noEmit --strict OK |
| `97_avoid_optionals_full_granular` | config | standard | PASS | 273 | 9.89 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1657 bytes) + tsc --noEmit --strict OK |
| `98_naming_convention_granular_underscore` | naming | standard | PASS | 247 | 7.21 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1353 bytes) + tsc --noEmit --strict OK |
| `99_naming_convention_transform_underscore_true` | naming | standard | PASS | 244 | 5.99 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1362 bytes) + tsc --noEmit --strict OK |
| `100_schema_ast_basic_and_deprecated` | schema-ast | schema-ast | PASS | 144 | 4.45 | - | exact byte-for-byte match (1 files, 5 symbols, 750 bytes) |
| `101_schema_ast_include_directives` | schema-ast | schema-ast | PASS | 102 | 3.45 | - | exact byte-for-byte match (1 files, 2 symbols, 573 bytes) |
| `102_schema_ast_introspection_and_federation` | schema-ast | schema-ast | PASS | 226 | 3.95 | - | exact byte-for-byte match (1 files, 10 symbols, 7257 bytes) |
| `103_enterprise_mega_schema_multiframework` | enterprise | standard | PASS | 7462 | 112.65 | PASS | exact byte-for-byte match (2 files, 296 symbols, 74268 bytes) + tsc --noEmit --strict OK |
| `104_only_operation_types_and_pre_resolve_false` | config | standard | PASS | 367 | 10.68 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1545 bytes) + tsc --noEmit --strict OK |
| `105_client_preset_no_fragment_masking` | presets | client-preset | PASS | 363 | 22.45 | PASS | exact byte-for-byte match (3 files, 11 symbols, 5006 bytes) + tsc --noEmit --strict project OK |
| `106_client_preset_custom_unmask_function` | presets | client-preset | PASS | 380 | 26.89 | PASS | exact byte-for-byte match (4 files, 12 symbols, 9155 bytes) + tsc --noEmit --strict project OK |
| `107_client_preset_persisted_documents_docnode` | presets | client-preset | PASS | 696 | 39.39 | PASS | exact byte-for-byte match (5 files, 18 symbols, 16266 bytes) + tsc --noEmit --strict project OK |
| `108_client_preset_persisted_documents_string_mode` | presets | client-preset | PASS | 444 | 28.38 | PASS | exact byte-for-byte match (5 files, 12 symbols, 7899 bytes) + tsc --noEmit --strict project OK |
| `109_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 368 | 15.92 | PASS | exact byte-for-byte match (5 files, 8 symbols, 7169 bytes) + tsc --noEmit --strict project OK |
| `110_client_preset_persisted_sha1_and_defer` | presets | client-preset | PASS | 414 | 19.06 | PASS | exact byte-for-byte match (5 files, 11 symbols, 9627 bytes) + tsc --noEmit --strict project OK |
| `111_client_preset_vue_tsx_string_mode_enums` | presets | client-preset | PASS | 416 | 18.16 | PASS | exact byte-for-byte match (4 files, 12 symbols, 7834 bytes) + tsc --noEmit --strict project OK |
| `112_near_op_folder_and_custom_extension` | presets | near-operation-file | PASS | 507 | 15.70 | PASS | exact byte-for-byte match (3 files, 25 symbols, 2787 bytes) + tsc --noEmit --strict project OK |
| `113_near_op_cross_dir_fragment_imports_combine` | presets | near-operation-file | PASS | 529 | 21.46 | PASS | exact byte-for-byte match (3 files, 27 symbols, 3044 bytes) + tsc --noEmit --strict project OK |
| `114_near_op_cross_dir_fragment_imports_mask` | presets | near-operation-file | PASS | 484 | 18.02 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2738 bytes) + tsc --noEmit --strict project OK |
| `115_near_op_vue_ts_tsx_colocated` | presets | near-operation-file | PASS | 615 | 21.27 | PASS | exact byte-for-byte match (4 files, 28 symbols, 3349 bytes) + tsc --noEmit --strict project OK |
| `116_near_op_nested_base_types_path` | presets | near-operation-file | PASS | 496 | 14.98 | PASS | exact byte-for-byte match (3 files, 23 symbols, 2629 bytes) + tsc --noEmit --strict project OK |
| `117_federation_v2_subgraph_typescript_and_ops` | federation | standard | PASS | 520 | 12.28 | PASS | exact byte-for-byte match (2 files, 12 symbols, 2157 bytes) + tsc --noEmit --strict OK |
| `118_federation_v2_subgraph_resolvers_link` | federation | resolvers | PASS | 598 | 12.14 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10395 bytes) + tsc --noEmit --strict project OK |
| `119_federation_v2_entities_service_fullstack` | federation | fullstack | PASS | 1003 | 28.52 | PASS | exact byte-for-byte match (4 files, 63 symbols, 15969 bytes) + tsc --noEmit --strict project OK |
| `120_federation_v2_interface_key_and_non_resolvable` | federation | resolvers | PASS | 549 | 15.29 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10819 bytes) + tsc --noEmit --strict project OK |
| `121_validator_cyclic_fragment_spread_error` | validation | standard | PASS | 235 | 10.40 | - | rejected cleanly as expected: GraphQL document validation failed: 8:3: error [NoFragmentCycles]: Cannot spread fragment "FragA" within itself via "FragB". (see also: 3:3) |
| `122_validator_invalid_variable_and_unknown_field_error` | validation | standard | PASS | 183 | 11.63 | - | rejected cleanly as expected: GraphQL document validation failed: 1:29: error [VariablesAreInputTypes]: Variable "$userObj" cannot be non-input type "User!". |
| `123_resolvers_mappers_default_alias_generics` | resolvers | resolvers | PASS | 557 | 12.07 | PASS | exact byte-for-byte match (1 files, 46 symbols, 10413 bytes) + tsc --noEmit --strict project OK |
| `124_resolvers_mappers_interface_union_enum` | resolvers | resolvers | PASS | 604 | 10.56 | PASS | exact byte-for-byte match (1 files, 49 symbols, 11031 bytes) + tsc --noEmit --strict project OK |
| `125_resolvers_default_mapper_placeholder` | resolvers | resolvers | PASS | 670 | 11.60 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11653 bytes) + tsc --noEmit --strict project OK |
| `126_resolvers_default_mapper_external_module` | resolvers | resolvers | PASS | 668 | 11.82 | PASS | exact byte-for-byte match (1 files, 50 symbols, 12045 bytes) + tsc --noEmit --strict project OK |
| `127_resolvers_root_value_and_default_context` | resolvers | resolvers | PASS | 253 | 10.22 | PASS | exact byte-for-byte match (1 files, 30 symbols, 5710 bytes) + tsc --noEmit --strict project OK |
| `128_resolvers_custom_resolver_fn_and_callable` | resolvers | resolvers | PASS | 629 | 15.20 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11461 bytes) + tsc --noEmit --strict project OK |
| `129_resolvers_custom_resolver_fn_inline_and_wrapper` | resolvers | resolvers | PASS | 228 | 10.31 | PASS | exact byte-for-byte match (1 files, 29 symbols, 5515 bytes) + tsc --noEmit --strict project OK |
| `130_resolvers_avoid_optionals_bool_and_granular` | resolvers | resolvers | PASS | 587 | 11.17 | PASS | exact byte-for-byte match (1 files, 48 symbols, 11296 bytes) + tsc --noEmit --strict project OK |
| `131_resolvers_federation_mappers_callable_avoid_opt` | federation | resolvers | PASS | 526 | 14.30 | PASS | exact byte-for-byte match (1 files, 38 symbols, 10582 bytes) + tsc --noEmit --strict project OK |
| `132_numeric_enums_and_enum_values` | config | standard | PASS | 326 | 11.14 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1622 bytes) + tsc --noEmit --strict OK |
| `133_const_enums_and_immutable_types_combo` | config | standard | PASS | 341 | 13.44 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2443 bytes) + tsc --noEmit --strict OK |
| `134_declaration_kind_object_granular` | config | standard | PASS | 312 | 16.97 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2142 bytes) + tsc --noEmit --strict OK |
| `135_declaration_kind_interface_with_operations` | config | standard | PASS | 295 | 10.84 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2009 bytes) + tsc --noEmit --strict OK |
| `136_export_subtypes_omit_result_dedupe_combo` | config | standard | PASS | 499 | 13.22 | PASS | exact byte-for-byte match (2 files, 25 symbols, 2567 bytes) + tsc --noEmit --strict OK |
| `137_jsdoc_escaping_multiline_and_deprecated` | schema | standard | PASS | 416 | 17.03 | PASS | exact byte-for-byte match (2 files, 15 symbols, 3495 bytes) + tsc --noEmit --strict OK |
| `138_recursive_inputs_mutually_nested_union_interface_directives` | operations | standard | PASS | 1128 | 16.46 | PASS | exact byte-for-byte match (2 files, 37 symbols, 5358 bytes) + tsc --noEmit --strict OK |
| `139_extract_vue3_script_setup_generics` | extraction | standard | PASS | 321 | 22.58 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1395 bytes) + tsc --noEmit --strict OK |
| `140_extract_ts_tsx_generics_casts_nested_templates` | extraction | standard | PASS | 455 | 21.86 | PASS | exact byte-for-byte match (2 files, 22 symbols, 2109 bytes) + tsc --noEmit --strict OK |
| `141_client_preset_vue3_generics_and_tsx_casts` | presets | client-preset | PASS | 380 | 17.53 | PASS | exact byte-for-byte match (4 files, 14 symbols, 10439 bytes) + tsc --noEmit --strict project OK |
| `142_fullstack_mappers_numeric_enums_vue_generics` | fullstack | fullstack | PASS | 689 | 33.39 | PASS | exact byte-for-byte match (4 files, 48 symbols, 11321 bytes) + tsc --noEmit --strict project OK |
| `143_introspection_default_and_directives` | introspection | introspection | PASS | 811 | 9.56 | - | exact byte-for-byte match (1 files, 0 symbols, 56998 bytes) |
| `144_introspection_full_options_specified_by_schema_desc` | introspection | introspection | PASS | 897 | 11.59 | - | exact byte-for-byte match (1 files, 0 symbols, 58014 bytes) |
| `145_introspection_minified_no_descriptions` | introspection | introspection | PASS | 498 | 9.59 | - | exact byte-for-byte match (1 files, 0 symbols, 22435 bytes) |
| `146_introspection_federation_remove_spec` | federation | introspection | PASS | 500 | 13.80 | - | exact byte-for-byte match (1 files, 0 symbols, 44322 bytes) |
| `147_introspection_bidirectional_roundtrip` | introspection | introspection-roundtrip | PASS | 1655 | 31.29 | PASS | exact byte-for-byte match (3 files, 26 symbols, 54542 bytes) + tsc --noEmit --strict OK |
| `148_client_preset_persisted_replace_with_hash` | presets | client-preset | PASS | 681 | 14.36 | PASS | exact byte-for-byte match (5 files, 16 symbols, 12441 bytes) + tsc --noEmit --strict project OK |
| `149_client_preset_persisted_sha1_string_mode` | presets | client-preset | PASS | 234 | 10.98 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7643 bytes) + tsc --noEmit --strict project OK |
| `150_inline_fragment_types_mask_standalone` | operations | standard | PASS | 487 | 9.38 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2378 bytes) + tsc --noEmit --strict OK |
| `151_merge_fragment_types_overlapping_unions_interfaces` | operations | standard | PASS | 472 | 13.61 | PASS | exact byte-for-byte match (2 files, 14 symbols, 2164 bytes) + tsc --noEmit --strict OK |
| `152_flatten_generated_types_operations_and_tdn` | operations | typed-document-node | PASS | 614 | 21.98 | PASS | exact byte-for-byte match (2 files, 15 symbols, 4025 bytes) + tsc --noEmit --strict project OK |
| `153_flatten_generated_types_include_fragments` | operations | standard | PASS | 500 | 16.82 | PASS | exact byte-for-byte match (2 files, 17 symbols, 1812 bytes) + tsc --noEmit --strict OK |
| `154_fragment_matcher_v3_explicit_typing_es2015` | fragment-matcher | fragment-matcher | PASS | 105 | 5.64 | PASS | exact byte-for-byte match (3 files, 2 symbols, 941 bytes) + tsc --noEmit --strict project OK |
| `155_fragment_matcher_v3_commonjs_module` | fragment-matcher | fragment-matcher | PASS | 75 | 3.42 | - | exact byte-for-byte match (2 files, 0 symbols, 286 bytes) |
| `156_add_plugin_prepend_content_append_multi_pipeline` | plugins | typed-document-node | PASS | 284 | 15.06 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1980 bytes) + tsc --noEmit --strict project OK |
| `157_multi_target_four_simultaneous_outputs` | fullstack | multi-target | PASS | 1342 | 27.77 | PASS | exact byte-for-byte match (8 files, 54 symbols, 61807 bytes) + tsc --noEmit --strict project OK |
| `158_ecosystem_github_v4_relay_client_preset` | ecosystem | client-preset | PASS | 1877 | 32.96 | PASS | exact byte-for-byte match (5 files, 24 symbols, 24426 bytes) + tsc --noEmit --strict project OK |
| `159_ecosystem_shopify_storefront_multi_target` | ecosystem | multi-target | PASS | 4293 | 43.44 | PASS | exact byte-for-byte match (8 files, 137 symbols, 149025 bytes) + tsc --noEmit --strict project OK |
| `160_ecosystem_hasura_aggregates_bool_exp_subscriptions` | ecosystem | typed-document-node | PASS | 1425 | 23.89 | PASS | exact byte-for-byte match (2 files, 63 symbols, 20813 bytes) + tsc --noEmit --strict project OK |
| `161_ecosystem_linear_issues_workflows_client_preset` | ecosystem | client-preset | PASS | 1400 | 34.75 | PASS | exact byte-for-byte match (5 files, 22 symbols, 18311 bytes) + tsc --noEmit --strict project OK |
| `162_ecosystem_apollo_federation_v2_multi_subgraph_resolvers` | federation | fullstack | PASS | 1553 | 43.23 | PASS | exact byte-for-byte match (4 files, 56 symbols, 19481 bytes) + tsc --noEmit --strict project OK |
| `163_ecosystem_github_v4_near_operation_file` | ecosystem | near-operation-file | PASS | 1851 | 44.80 | PASS | exact byte-for-byte match (6 files, 80 symbols, 13343 bytes) + tsc --noEmit --strict project OK |
| `164_ecosystem_shopify_storefront_introspection_roundtrip` | ecosystem | introspection-roundtrip | PASS | 3729 | 28.18 | PASS | exact byte-for-byte match (3 files, 52 symbols, 108401 bytes) + tsc --noEmit --strict OK |
| `165_oneof_input_unions_standard` | oneOf | standard | PASS | 581 | 12.20 | PASS | exact byte-for-byte match (2 files, 20 symbols, 3698 bytes) + tsc --noEmit --strict OK |
| `166_oneof_immutable_avoid_optionals_prefix_suffix` | oneOf | standard | PASS | 289 | 11.28 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2417 bytes) + tsc --noEmit --strict OK |
| `167_oneof_fullstack_resolvers_and_tdn` | oneOf | fullstack | PASS | 404 | 15.65 | PASS | exact byte-for-byte match (4 files, 46 symbols, 10219 bytes) + tsc --noEmit --strict project OK |
| `168_oneof_introspection_roundtrip` | oneOf | introspection-roundtrip | PASS | 1020 | 15.12 | PASS | exact byte-for-byte match (3 files, 12 symbols, 41305 bytes) + tsc --noEmit --strict OK |
| `169_custom_root_extend_schema_fullstack` | schema | fullstack | PASS | 929 | 16.88 | PASS | exact byte-for-byte match (4 files, 50 symbols, 12981 bytes) + tsc --noEmit --strict project OK |
| `170_custom_root_extend_schema_multi_target` | schema | multi-target | PASS | 1308 | 23.88 | PASS | exact byte-for-byte match (7 files, 47 symbols, 54330 bytes) + tsc --noEmit --strict project OK |
| `171_document_mode_external_import_path` | typed-document-node | typed-document-node | PASS | 345 | 12.72 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1406 bytes) + tsc --noEmit --strict project OK |
| `172_document_mode_external_near_operation_file` | near-operation-file | near-operation-file | PASS | 364 | 21.24 | PASS | exact byte-for-byte match (4 files, 20 symbols, 2243 bytes) + tsc --noEmit --strict project OK |
| `173_extract_all_fields_to_types_standard` | operations | standard | PASS | 421 | 12.49 | PASS | exact byte-for-byte match (2 files, 26 symbols, 2852 bytes) + tsc --noEmit --strict OK |
| `174_extract_all_fields_prefix_suffix_interface_override` | operations | standard | PASS | 199 | 15.24 | PASS | exact byte-for-byte match (2 files, 15 symbols, 2052 bytes) + tsc --noEmit --strict OK |
| `175_extract_all_fields_compact_and_print_newlines` | operations | standard | PASS | 260 | 13.13 | PASS | exact byte-for-byte match (2 files, 21 symbols, 2509 bytes) + tsc --noEmit --strict OK |
| `176_print_fields_on_new_lines_unions_immutable` | operations | standard | PASS | 287 | 12.28 | PASS | exact byte-for-byte match (2 files, 13 symbols, 2171 bytes) + tsc --noEmit --strict OK |
| `177_no_export_multi_plugin_pipeline` | config | fullstack | PASS | 464 | 16.74 | PASS | exact byte-for-byte match (4 files, 43 symbols, 9872 bytes) + tsc --noEmit --strict project OK |
| `178_near_operation_file_prefix_suffix_and_resolvers` | near-operation-file | near-operation-file | PASS | 684 | 29.01 | PASS | exact byte-for-byte match (5 files, 59 symbols, 15186 bytes) + tsc --noEmit --strict project OK |
| `179_diamond_multi_interface_covariance_fullstack` | interfaces | fullstack | PASS | 917 | 22.62 | PASS | exact byte-for-byte match (4 files, 56 symbols, 20071 bytes) + tsc --noEmit --strict project OK |
| `180_diamond_interfaces_extract_fields_and_newlines` | interfaces | standard | PASS | 315 | 16.41 | PASS | exact byte-for-byte match (2 files, 25 symbols, 3141 bytes) + tsc --noEmit --strict OK |
| `181_combined_oneof_custom_roots_diamond_multi_target` | ecosystem | multi-target | PASS | 951 | 30.56 | PASS | exact byte-for-byte match (7 files, 63 symbols, 71007 bytes) + tsc --noEmit --strict project OK |
| `182_advanced_near_op_vue_ts_resolvers_oneof_newlines` | near-operation-file | near-operation-file | PASS | 557 | 26.92 | PASS | exact byte-for-byte match (5 files, 57 symbols, 13478 bytes) + tsc --noEmit --strict project OK |
| `183_enums_as_const_standard` | enums | standard | PASS | 249 | 12.40 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2140 bytes) + tsc --noEmit --strict OK |
| `184_allow_enum_string_types_standard` | enums | standard | PASS | 219 | 22.23 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1832 bytes) + tsc --noEmit --strict OK |
| `185_allow_enum_string_types_future_proof` | enums | standard | PASS | 205 | 17.73 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1990 bytes) + tsc --noEmit --strict OK |
| `186_only_enums_standard` | enums | standard | PASS | 166 | 16.04 | PASS | exact byte-for-byte match (2 files, 7 symbols, 646 bytes) + tsc --noEmit --strict OK |
| `187_only_enums_as_const_and_prefix` | enums | standard | PASS | 175 | 14.80 | PASS | exact byte-for-byte match (2 files, 8 symbols, 995 bytes) + tsc --noEmit --strict OK |
| `188_add_underscore_to_args_type_standard` | config | standard | PASS | 230 | 14.92 | PASS | exact byte-for-byte match (2 files, 17 symbols, 2168 bytes) + tsc --noEmit --strict OK |
| `189_add_underscore_to_args_type_resolvers` | resolvers | resolvers | PASS | 197 | 8.52 | PASS | exact byte-for-byte match (1 files, 33 symbols, 6487 bytes) + tsc --noEmit --strict project OK |
| `190_wrap_field_definitions_custom` | config | standard | PASS | 228 | 12.53 | PASS | exact byte-for-byte match (2 files, 18 symbols, 2004 bytes) + tsc --noEmit --strict OK |
| `191_wrap_entire_field_definitions_custom` | config | standard | PASS | 195 | 12.39 | PASS | exact byte-for-byte match (2 files, 13 symbols, 1770 bytes) + tsc --noEmit --strict OK |
| `192_wrap_field_and_entire_matrix` | config | standard | PASS | 211 | 10.11 | PASS | exact byte-for-byte match (2 files, 16 symbols, 1993 bytes) + tsc --noEmit --strict OK |
| `193_skip_documents_validation_bool` | validation | standard | PASS | 192 | 9.12 | PASS | exact byte-for-byte match (2 files, 14 symbols, 1431 bytes) + tsc --noEmit --strict OK |
| `194_skip_documents_validation_ignore_rules` | validation | standard | PASS | 182 | 24.98 | PASS | exact byte-for-byte match (2 files, 12 symbols, 1289 bytes) + tsc --noEmit --strict OK |
| `195_defer_and_stream_typed_document_node` | incremental | typed-document-node | PASS | 458 | 33.86 | PASS | exact byte-for-byte match (2 files, 18 symbols, 6637 bytes) + tsc --noEmit --strict project OK |
| `196_defer_stream_client_preset_masking` | incremental | client-preset | PASS | 352 | 13.05 | PASS | exact byte-for-byte match (4 files, 13 symbols, 13955 bytes) + tsc --noEmit --strict project OK |
| `197_defer_stream_client_preset_string_persisted` | incremental | client-preset | PASS | 273 | 13.20 | PASS | exact byte-for-byte match (5 files, 10 symbols, 7950 bytes) + tsc --noEmit --strict project OK |
| `198_resolvers_advanced_matrix_full` | resolvers | resolvers | PASS | 358 | 9.22 | PASS | exact byte-for-byte match (1 files, 47 symbols, 10505 bytes) + tsc --noEmit --strict project OK |
| `199_resolvers_matrix_federation` | resolvers | resolvers | PASS | 315 | 24.79 | PASS | exact byte-for-byte match (1 files, 34 symbols, 8583 bytes) + tsc --noEmit --strict project OK |
| `200_near_op_vue_tsx_defer_stream_matrix` | near-operation-file | near-operation-file | PASS | 598 | 26.93 | PASS | exact byte-for-byte match (4 files, 53 symbols, 13215 bytes) + tsc --noEmit --strict project OK |
| `201_enum_type_native_with_string_values_client_preset` | enums | client-preset | PASS | 365 | 21.87 | PASS | exact byte-for-byte match (4 files, 11 symbols, 8253 bytes) + tsc --noEmit --strict project OK |
| `202_pass10_multi_target_option_matrix_showcase` | ecosystem | multi-target | PASS | 859 | 34.80 | PASS | exact byte-for-byte match (8 files, 53 symbols, 63872 bytes) + tsc --noEmit --strict project OK |
| `203_generic_sdk_default_gql_tag` | generic-sdk | generic-sdk | PASS | 377 | 11.87 | PASS | exact byte-for-byte match (1 files, 18 symbols, 3146 bytes) + tsc --noEmit --strict project OK |
| `204_generic_sdk_raw_request` | generic-sdk | generic-sdk | PASS | 225 | 11.77 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2278 bytes) + tsc --noEmit --strict project OK |
| `205_generic_sdk_plain_string_mode` | generic-sdk | generic-sdk | PASS | 205 | 5.62 | PASS | exact byte-for-byte match (1 files, 12 symbols, 1889 bytes) + tsc --noEmit --strict project OK |
| `206_generic_sdk_string_remapped_to_plain_string` | generic-sdk | generic-sdk | PASS | 229 | 6.33 | PASS | exact byte-for-byte match (1 files, 8 symbols, 1246 bytes) + tsc --noEmit --strict project OK |
| `207_generic_sdk_document_node_ast` | generic-sdk | generic-sdk | PASS | 287 | 5.68 | PASS | exact byte-for-byte match (1 files, 9 symbols, 2561 bytes) + tsc --noEmit --strict project OK |
| `208_generic_sdk_subscriptions_and_live_query` | generic-sdk | generic-sdk | PASS | 328 | 6.96 | PASS | exact byte-for-byte match (1 files, 12 symbols, 2065 bytes) + tsc --noEmit --strict project OK |
| `209_generic_sdk_custom_observable_rxjs` | generic-sdk | generic-sdk | PASS | 275 | 9.27 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1861 bytes) + tsc --noEmit --strict project OK |
| `210_generic_sdk_external_mode_and_namespace` | generic-sdk | generic-sdk | PASS | 210 | 6.97 | PASS | exact byte-for-byte match (1 files, 6 symbols, 998 bytes) + tsc --noEmit --strict project OK |
| `211_generic_sdk_custom_gql_import_and_suffixes` | generic-sdk | generic-sdk | PASS | 279 | 8.50 | PASS | exact byte-for-byte match (1 files, 10 symbols, 1645 bytes) + tsc --noEmit --strict project OK |
| `212_generic_sdk_inline_referenced_fragments` | generic-sdk | generic-sdk | PASS | 352 | 8.92 | PASS | exact byte-for-byte match (1 files, 13 symbols, 2008 bytes) + tsc --noEmit --strict project OK |
| `213_scalars_split_input_output_standard` | scalars | standard | PASS | 395 | 9.78 | PASS | exact byte-for-byte match (2 files, 16 symbols, 2431 bytes) + tsc --noEmit --strict OK |
| `214_scalars_split_input_output_client_preset` | scalars | client-preset | PASS | 426 | 12.07 | PASS | exact byte-for-byte match (4 files, 15 symbols, 10769 bytes) + tsc --noEmit --strict project OK |
| `215_scalars_split_input_output_resolvers` | scalars | resolvers | PASS | 322 | 7.68 | PASS | exact byte-for-byte match (1 files, 32 symbols, 6735 bytes) + tsc --noEmit --strict project OK |
| `216_scalars_split_input_output_generic_sdk` | scalars | generic-sdk | PASS | 245 | 7.91 | PASS | exact byte-for-byte match (1 files, 7 symbols, 1197 bytes) + tsc --noEmit --strict project OK |
| `217_subscriptions_variables_fragments_client_preset` | subscriptions | client-preset | PASS | 532 | 14.55 | PASS | exact byte-for-byte match (4 files, 17 symbols, 13147 bytes) + tsc --noEmit --strict project OK |
| `218_subscriptions_variables_fragments_near_op` | subscriptions | near-operation-file | PASS | 708 | 24.14 | PASS | exact byte-for-byte match (4 files, 26 symbols, 7042 bytes) + tsc --noEmit --strict project OK |
| `219_subscriptions_variables_fragments_resolvers` | subscriptions | resolvers | PASS | 370 | 7.60 | PASS | exact byte-for-byte match (1 files, 34 symbols, 7168 bytes) + tsc --noEmit --strict project OK |
| `220_federation_v2_multi_subgraph_users_orders` | federation | resolvers | PASS | 499 | 13.70 | PASS | exact byte-for-byte match (1 files, 36 symbols, 9015 bytes) + tsc --noEmit --strict project OK |
| `221_federation_v2_interface_object_and_entities` | federation | resolvers | PASS | 405 | 10.52 | PASS | exact byte-for-byte match (1 files, 31 symbols, 8053 bytes) + tsc --noEmit --strict project OK |
| `222_federation_v2_subgraph_schema_ast_and_introspection` | federation | multi-target | PASS | 1477 | 35.22 | PASS | exact byte-for-byte match (9 files, 55 symbols, 64583 bytes) + tsc --noEmit --strict project OK |
| `223_monorepo_full_stack_all_plugins_ecommerce` | ecosystem | multi-target | PASS | 1531 | 39.68 | PASS | exact byte-for-byte match (10 files, 82 symbols, 74530 bytes) + tsc --noEmit --strict project OK |
| `224_monorepo_saas_analytics_persisted_sdk_federation` | ecosystem | multi-target | PASS | 1172 | 38.34 | PASS | exact byte-for-byte match (11 files, 60 symbols, 64153 bytes) + tsc --noEmit --strict project OK |
| `225_monorepo_realtime_chat_subscriptions_all_targets` | ecosystem | multi-target | PASS | 1944 | 70.04 | PASS | exact byte-for-byte match (10 files, 94 symbols, 84028 bytes) + tsc --noEmit --strict project OK |
| `226_pass11_grand_monorepo_sdk_federation_showcase` | ecosystem | multi-target | PASS | 1863 | 83.61 | PASS | exact byte-for-byte match (11 files, 101 symbols, 90248 bytes) + tsc --noEmit --strict project OK |

## Benchmarks (In-Process Steady-State)

| Fixture | Generated Output | `@graphql-codegen/cli` (ms) | `graphql-codegen-rs` (ms) | Speedup |
|---|---|---:|---:|---:|
| `90_stress_200_types` | 51 KB `types.ts` + 35 KB `operations.ts` | 117.84 | 12.88 | **9.1x** |
| `91_stress_1000_types` | 284 KB `types.ts` + 152 KB `operations.ts` | 523.00 | 44.50 | **11.8x** |
| `92_stress_500_vue_ts_files` | 2 KB `types.ts` + 149 KB `operations.ts` | 1718.97 | 40.12 | **42.8x** |
| `60_stress_2000_types_enterprise` | 581 KB `types.ts` + 266 KB `operations.ts` | 900.83 | 83.01 | **10.9x** |
| `75_stress_resolvers_500_types` | 354 KB `resolvers.ts` | 252.31 | 15.12 | **16.7x** |

**Incremental `--watch` Dependency Graph (500 `.vue`/`.ts`/`.graphql` files, 1-file edit):** `0.081 ms` median (`0.078 ms` min, `1` / `500` output regenerated)
