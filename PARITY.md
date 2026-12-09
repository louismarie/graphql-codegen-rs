# Parity Scoreboard — graphql-codegen-rs

Upstream target: `@graphql-codegen/cli (TypeScript/Node.js)`

Oracle packages: `@graphql-codegen/cli@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `graphql@17.1.0`, `typescript@7.0.2`

**Live Oracle + Recorded Corpus Score:** `23/23` (100.0%) — byte-for-byte exact match on both `types.ts` (`typescript` plugin) and `operations.ts` (`typescript-operations` plugin)

**TypeScript Strict Verification (`tsc --noEmit --strict`):** `46/46` generated files passed

| Case | Category | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |
|---|---|---|---:|---:|---|---|
| `01_shop_scalars` | scalars | PASS | 219 | 29.44 | PASS | exact byte-for-byte match (10 symbols, 1159 + 586 bytes) + tsc --noEmit --strict OK |
| `02_audit_scalar_mappings` | scalars | PASS | 156 | 29.21 | PASS | exact byte-for-byte match (12 symbols, 1228 + 712 bytes) + tsc --noEmit --strict OK |
| `03_fulfillment_enums` | enums | PASS | 141 | 50.09 | PASS | exact byte-for-byte match (12 symbols, 1016 + 739 bytes) + tsc --noEmit --strict OK |
| `04_support_enum_types` | enums | PASS | 113 | 51.09 | PASS | exact byte-for-byte match (12 symbols, 777 + 584 bytes) + tsc --noEmit --strict OK |
| `05_survey_list_nullability` | nullability | PASS | 161 | 38.72 | PASS | exact byte-for-byte match (10 symbols, 1006 + 677 bytes) + tsc --noEmit --strict OK |
| `06_shipping_input_defaults` | inputs | PASS | 194 | 26.83 | PASS | exact byte-for-byte match (17 symbols, 1237 + 818 bytes) + tsc --noEmit --strict OK |
| `07_crm_recursive_filters` | inputs | PASS | 167 | 29.55 | PASS | exact byte-for-byte match (12 symbols, 1027 + 845 bytes) + tsc --noEmit --strict OK |
| `08_library_interface_inheritance` | interfaces | PASS | 259 | 53.23 | PASS | exact byte-for-byte match (20 symbols, 1576 + 925 bytes) + tsc --noEmit --strict OK |
| `09_marketplace_union` | unions | PASS | 140 | 126.21 | PASS | exact byte-for-byte match (12 symbols, 785 + 568 bytes) + tsc --noEmit --strict OK |
| `10_admin_schema_directives` | directives | PASS | 166 | 116.34 | PASS | exact byte-for-byte match (12 symbols, 1277 + 743 bytes) + tsc --noEmit --strict OK |
| `11_blog_nested_fragments` | fragments | PASS | 185 | 240.42 | PASS | exact byte-for-byte match (15 symbols, 1010 + 885 bytes) + tsc --noEmit --strict OK |
| `12_media_conditional_selections` | directives | PASS | 196 | 214.03 | PASS | exact byte-for-byte match (12 symbols, 935 + 699 bytes) + tsc --noEmit --strict OK |
| `13_relay_catalog` | relay | PASS | 247 | 42.18 | PASS | exact byte-for-byte match (16 symbols, 1433 + 816 bytes) + tsc --noEmit --strict OK |
| `14_warehouse_custom_roots` | schema | PASS | 209 | 80.29 | PASS | exact byte-for-byte match (18 symbols, 1267 + 748 bytes) + tsc --noEmit --strict OK |
| `15_storefront_query_extension` | operations | PASS | 121 | 36.63 | PASS | exact byte-for-byte match (11 symbols, 828 + 527 bytes) + tsc --noEmit --strict OK |
| `16_order_edge_names` | naming | PASS | 121 | 39.83 | PASS | exact byte-for-byte match (11 symbols, 890 + 518 bytes) + tsc --noEmit --strict OK |
| `17_chat_subscription` | operations | PASS | 262 | 20.73 | PASS | exact byte-for-byte match (20 symbols, 1219 + 1243 bytes) + tsc --noEmit --strict OK |
| `18_route_nested_variables` | variables | PASS | 125 | 13.76 | PASS | exact byte-for-byte match (11 symbols, 956 + 691 bytes) + tsc --noEmit --strict OK |
| `19_billing_schema_only` | schema | PASS | 94 | 11.99 | PASS | exact byte-for-byte match (11 symbols, 1085 + 154 bytes) + tsc --noEmit --strict OK |
| `20_newsroom_fragment_query` | fragments | PASS | 229 | 21.71 | PASS | exact byte-for-byte match (16 symbols, 987 + 1126 bytes) + tsc --noEmit --strict OK |
| `21_calendar_mapped_events` | scalars | PASS | 151 | 23.13 | PASS | exact byte-for-byte match (14 symbols, 1033 + 686 bytes) + tsc --noEmit --strict OK |
| `22_inventory_mutation_batches` | operations | PASS | 240 | 19.04 | PASS | exact byte-for-byte match (18 symbols, 1371 + 768 bytes) + tsc --noEmit --strict OK |
| `90_stress_200_types` | stress | PASS | 12517 | 146.68 | PASS | exact byte-for-byte match (474 symbols, 52973 + 36122 bytes) + tsc --noEmit --strict OK |

## Benchmark (`90_stress_200_types`)

Generated output size: `52973 bytes` (`types.ts`) + `36122 bytes` (`operations.ts`).

| Engine | Mode | Median (ms) | Speedup |
|---|---|---:|---:|
| `@graphql-codegen/cli` (Node.js) | in-process steady-state (5 runs) | 261.71 | 1.0x |
| `graphql-codegen-rs` (Rust release) | in-process steady-state (25 runs) | 20.53 | **12.7x** |
