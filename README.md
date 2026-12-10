# graphql-codegen-rs

> **Independent clean-room Rust reimplementation targeting compatibility with `@graphql-codegen/cli` (TypeScript/Node.js).**
> Not affiliated with or endorsed by the upstream project or trademark holders.

Drop-in Rust reimplementation of GraphQL Code Generator (`typescript`, `typescript-operations`, `typescript-generic-sdk` with `Requester<C[, E]>`/`getSdk` & `rawRequest: true` verified end-to-end against a live Node HTTP GraphQL server, `typescript-graphql-request` with `SdkFunctionWrapper`/`defaultWrapper`/`getSdk(client, withWrapper)`/`rawRequest`/`extensionsType`/`useTypeImports` verified end-to-end against a live Node HTTP server with `graphql-request`, `typescript-resolvers`, `named-operations-object` (`identifierName`, `useConsts`, `throwOnDuplicate`), `typescript-apollo-client-helpers` (`KeySpecifier`, `FieldPolicy`, `StrictTypedTypePolicies`, `TypedTypePolicies`, `requireKeyFields`, `requirePoliciesForAllTypes`, `useTypeImports`), `typescript-document-nodes` (`gql`-tagged `DocumentNode` constants, `namePrefix`/`nameSuffix`/`fragmentPrefix`/`fragmentSuffix`/`gqlImport`/`documentMode`/`pureMagicComment`/`noExport`/`inlineReferencedFragmentsInFragmentDocuments`), `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `typescript-vue-apollo`, `typescript-react-apollo`, `add`, `client-preset` including `persistedDocuments` & custom fragment masking, `near-operation-file` including `extension`, `folder`, `fileName`, `filePerOperation`, `baseTypesPath` (`~pkg` & relative), `importTypesNamespace`, `importAllFragmentsFrom`, multi-plugin pipelines, cross-directory fragment type & `*FragmentDoc` imports & co-located `.graphql`/`.ts`/`.tsx`/`.vue`, GraphQL 2025 `@oneOf` input unions, `@defer` & `@stream` incremental delivery directives, custom root `schema` / `extend schema`, Apollo Federation v2 multi-subgraph directives & `__resolveReference` / `_entities` / `_service`, static GraphQL query cost/complexity & `@listSize` budget analyzer `cost [--max-cost N] [--max-depth N] [--max-aliases N] [--json | --format sarif]` honoring `@cost(weight: ...)` and `@listSize(assumedSize, slicingArguments, sizedFields)` with worst-case union/interface branch selection and alias-bombing DoS protection, phased zero-downtime schema migration impact planner `migrate-plan <old> <new> --documents <glob> [--format text|markdown|json|sarif] [--fail-on-impact]` mapping every breaking/dangerous schema change to exact client operations (`operationName`, `file:line:col`, `fieldPath`) across an Expand -> Dual-Support -> Deprecate -> Contract plan, Apollo Federation v2 multi-subgraph composer & conflict validator `compose [--supergraph | --json | --format sarif]` merging `@key` entities / validating `@shareable` ownership, `@external`/`@requires`/`@provides`, `@override`, `@interfaceObject`, stripping `@inaccessible`, & detecting return-type/nullability conflicts, persisted-operations allowlist runtime gate `verify-query [--manifest | --query | --hash | --max-depth | --max-complexity | --json]` verifying canonicalized AST queries & SHA-256 hashes against APQ manifests with exact depth/complexity/alias budget enforcement, bidirectional Introspection JSON & live HTTP introspection, multi-file `extend` schema merging, `codegen.yml`/`codegen.ts`/`codegen.mjs`/`codegen.js`, `init` workspace config scaffolder, `doctor [--json]` workspace migration & production pitfall diagnostics (`codegen.ts`/`codegen.yml` + `tsconfig.json` `extends` JSONC analysis + duplicate operations/fragments + circular fragment imports + `verbatimModuleSyntax`/`isolatedModules`/`erasableSyntaxOnly` checks + unmapped scalars/`strictScalars` + unused output targets), `manifest` Apollo/Relay APQ persisted-query JSON emitter, canonical GraphQL AST formatter `fmt [--check]`, schema/operation hygiene auditor `audit [--json | --format sarif]` emitting OASIS SARIF 2.1.0 for GitHub Code Scanning / GitLab Security and detecting unused fragments, `@deprecated` usages with reasons & `file:line:col`, excessive selection depth & unmapped custom scalars, `validate` GraphQL spec validator with `file:line:col` spans, `diff` GraphQL Inspector-grade breaking-change detector with CI exit gate, `--json` & OASIS SARIF 2.1.0 `--format sarif`, `--check` CI drift mode, `--cache` SHA-256 incremental writes, `--profile`, `--errors-only`, `--silent`, `overwrite: false`, lifecycle `hooks` with `--no-hooks`, strict path confinement, incremental dependency-graph `--watch`, brace-glob `{graphql,ts,tsx,vue}` expansion, and parallel `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` document extraction) for full-stack TypeScript backend & frontend (Vue, React, Node.js) monorepos.
**Why:** Large TypeScript GraphQL monorepos spend seconds waiting on Node.js startup, schema parsing, SFC extraction, AST traversal, and code emission on every schema edit.

---

## Copy-Paste Prompt to Accelerate Development (Claude Code / Codex / Gemini CLI / Antigravity / Cursor)

Paste this prompt directly into your coding agent after cloning the repo to implement the next highest-impact feature and prove 100% parity automatically:

```text
Clone and work on https://github.com/louismarie/graphql-codegen-rs.

1. Read AGENTS.md, PARITY.md, and parity/manifest.json first.
2. Run `./scripts/verify-parity.sh` to see the current parity score, failing/unimplemented cases, and stability checks.
3. Pick the highest-priority unimplemented parity category from PARITY.md (or add real edge-case fixtures recorded from the upstream oracle: `node oracle/run-oracle.mjs record`).
4. Implement the missing behavior in pure, idiomatic Rust inside `crates/graphql_codegen-core` and wire it into `crates/graphql_codegen-cli`:
   - Zero `unsafe` code, zero `.unwrap()`/`.expect()` in library code, deterministic outputs.
   - Add unit tests, proptest fuzz/property tests, and differential parity cases proving exact behavioral equivalence.
5. Run `./scripts/verify-parity.sh` (which runs `cargo fmt --check`, `cargo clippy --workspace --all-targets -- -D warnings`, `cargo test --workspace`, the differential parity harness, and updates `PARITY.md`).
6. Do not mark the task done until every gate passes with zero regressions. Open a PR with the before/after PARITY.md diff and benchmark numbers (`./scripts/bench.sh`).
```

---

## Measured Parity & Performance

Verified against the live upstream oracle (`@graphql-codegen/cli@8.0.0`, `@graphql-codegen/add@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-apollo-client-helpers@5.0.0`, `@graphql-codegen/typescript-document-nodes@7.0.0`, `@graphql-codegen/typescript-generic-sdk@6.0.1`, `@graphql-codegen/typescript-graphql-request@8.0.2`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@graphql-codegen/named-operations-object@5.0.0`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/introspection@7.0.0`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `graphql-request@7.4.0`, `typescript@7.0.2`):

| Metric | Result |
|---|---|
| **Live-Oracle Parity** | **364/364 fixtures (100.0%)** — byte-for-byte exact match across `typescript`, `typescript-operations`, `typescript-apollo-client-helpers` (`KeySpecifier`, `FieldPolicy`, `StrictTypedTypePolicies`, `TypedTypePolicies`, `useTypeImports`, `requireKeyFields`, `requirePoliciesForAllTypes`, custom root types, natural-sort type ordering, Federation v2 entities, Relay connections, standalone & combined plugin pipelines), `typescript-document-nodes` (`gql`-tagged `DocumentNode` constants, `namePrefix`/`nameSuffix`/`fragmentPrefix`/`fragmentSuffix`, `namingConvention`, custom `gqlImport`, `pureMagicComment`, `noExport`, `inlineReferencedFragmentsInFragmentDocuments`, `documentMode: "graphQLTag" \| "documentNode" \| "documentNodeImportFragments" \| "plainString" \| "string" \| "external"`, `.vue`/`.tsx`/`.graphql` extraction, standalone, combined & `near-operation-file` pipelines), `named-operations-object` (`Query`/`Mutation`/`Subscription`/`Fragment` maps, custom `identifierName`, `useConsts: true` literal types, `throwOnDuplicate: true \| false`, anonymous-op skipping, `.vue`/`.tsx`/`.ts`/`.graphql` extraction, standalone & combined plugin pipelines), `near-operation-file-preset` (`extension`, `folder`, `fileName` directory merging, `filePerOperation`, relative & `~pkg` `baseTypesPath`, `importTypesNamespace`, `importAllFragmentsFrom`, `isUsingTypes` omission on `__typename`-only operations, cross-directory fragment type & `*FragmentDoc` imports with `typed-document-node`, `typescript-document-nodes`, `typescript-apollo-client-helpers`, `typescript-generic-sdk`, `typescript-graphql-request`, and `named-operations-object`, 6-domain monorepos), `typescript-generic-sdk` (`Requester<C[, E]>`, `getSdk(requester)`, `Sdk`, `rawRequest: true` `ExecutionResult<T, E>`, `documentMode: "graphQLTag" \| "documentNode" \| "documentNodeImportFragments" \| "plainString" \| "string" \| "external"`, `usingObservableFrom`, `@live` queries & subscriptions returning `AsyncIterable<T>`/`Observable<T>`, custom `gqlImport`, `inlineReferencedFragmentsInFragmentDocuments`, custom prefixes/suffixes, `noExport`, `pureMagicComment`, plus automated live Node HTTP runtime execution test), `typescript-graphql-request` (`SdkFunctionWrapper`, `defaultWrapper`, `getSdk(client, withWrapper)`, `Sdk`, `rawRequest: false \| true`, `extensionsType`, `useTypeImports`, all `documentMode`s including `string` -> `plainString` remapping & `print()` helpers, custom `gqlImport`, `inlineReferencedFragmentsInFragmentDocuments`, plus automated live Node HTTP runtime execution test against `GraphQLClient`), `typed-document-node` across all `documentMode`s (`documentNodeImportFragments`, `documentNode`, `graphQLTag`, `plainString`, `string`, `external`) combined with `useTypeImports`, `dedupeFragments`, and `inlineFragmentTypes: "combine" \| "mask" \| "inline"`, custom scalar input/output map splits (`{ input: string; output: Date }`, `{ input: number \| string; output: bigint }`, external scalar mappers), Relay cursor connections (`Node`, `PageInfo`, `Connection`/`Edge`), `@cost(weight: ...)` & `@listSize(assumedSize, slicingArguments, sizedFields)` cost-annotated enterprise schemas, phased zero-downtime `@deprecated` migration schemas, subscriptions with variables & fragments across `client-preset`/`near-operation-file`/`resolvers`/`generic-sdk`/`graphql-request`, `@oneOf` polymorphic mutations & input unions, `@defer` & `@stream` incremental delivery directives, `enumsAsConst`, `allowEnumStringTypes`, `onlyEnums`, `addUnderscoreToArgsType`, `wrapFieldDefinitions`/`fieldWrapperValue`, `wrapEntireFieldDefinitions`/`entireFieldWrapperValue`, `skipDocumentsValidation` bool & granular `ignoreRules`, `enumType`, `extractAllFieldsToTypes`, `extractAllFieldsToTypesCompact`, `printFieldsOnNewLines`, `noExport`, `constEnums`, `numericEnums`, `enumsAsTypes`, `immutableTypes`, `declarationKind` string & granular object form, `nonOptionalTypename`, `skipTypeNameForRoot`, `strictScalars`, `defaultScalarType`, `maybeValue`/`inputMaybeValue`, `arrayInputCoercion`, `futureProofEnums`, `futureProofUnions`, granular `avoidOptionals`, `exportFragmentSpreadSubTypes`, `omitOperationSuffix`, `operationResultSuffix`, `dedupeOperationSuffix`, `mergeFragmentTypes`, `flattenGeneratedTypes`, `flattenGeneratedTypesIncludeFragments`, granular `namingConvention`, `useImplementingTypes`, `onlyOperationTypes`, `preResolveTypes`, JSDoc `*/` escaping + multiline + `@deprecated`, multi-interface diamond inheritance with covariant field return narrowing & aliased overlapping fragment spreads, `typescript-resolvers` (CRUD, custom root `schema`/`extend schema`, `contextType`, `fieldContextTypes`, `directiveContextTypes`, `rootValueType`, `customResolverFn`, `mappers`, `mapperTypeSuffix`, `defaultMapper`, `useIndexSignature`, `optionalResolveType`, `optionalInfoArgument`, `allowParentTypeOverride`, `resolversNonOptionalTypename`, unions/interfaces `__resolveType`, subscriptions, Apollo Federation v2 multi-subgraph `@link`/`@key`/`@interfaceObject`/`@shareable`/`@external`/`@requires`/`@provides`/`@override`/`@inaccessible`/`@tag`/`__resolveReference`, plus 9 multi-subgraph supergraph architectures composed via `graphql-codegen-rs compose`), `introspection` + bidirectional `SDL -> introspection JSON -> reload -> TS` round-trip, `fragment-matcher`, `schema-ast`, `add`, public-ecosystem schemas (GitHub v4, Shopify Storefront, Hasura, Linear, 135-type enterprise mega-schema, E-Commerce/Healthcare/Travel/SaaS-Billing/Logistics/Banking/Streaming/DevOps/AI-ML/Smart-Grid/Insurance/Robotics/Customs-ERP/Genomics/Trading-Desk/Observability workspaces), live HTTP introspection, parallel `.ts`/`.tsx`/`.vue` extraction, `client-preset`, full-stack 15-target monorepo configs combining all plugins simultaneously, plus `typescript-vue-apollo` & `typescript-react-apollo` |
| **TypeScript Strict Check (`tsc --noEmit --strict --target es2022`)** | **1,213/1,213 generated & consumer `.ts` files passed** (0 errors across 214 standalone files + 243 preset/multi-target projects, including 30 newly added Pass 16 live-oracle fixtures covering `@cost`/`@listSize` cost-budgeted commerce, phased zero-downtime `@deprecated` v2 migrations, AI/ML Inference, Energy Smart Grid, Insurance Claims, Autonomous Robotics Fleet, Supply Chain & Customs ERP custom roots, Genomics diamond-interface inheritance, Capital Markets Trading Desk, Cloud Observability 6-domain monorepos, and the Pass 16 Grand Enterprise Showcase across `client-preset`, `typescript-resolvers`, `typescript-apollo-client-helpers`, `typescript-document-nodes`, `named-operations-object`, `near-operation-file-preset`, `typescript-graphql-request`, `typescript-generic-sdk`, `typed-document-node`, Relay cursor connections, `@oneOf`, `@defer`/`@stream`, Apollo Federation v2 supergraphs, Vue 3 `@vue/apollo-composable`, and React `@apollo/client`) |
| **Memory & Panic Safety** | `#![forbid(unsafe_code)]`, zero `.unwrap()`/`.expect()` in library code, bounded recursion depth (`MAX_DEPTH` DoS guard), bounded fragment-expansion & memoized diamond-DAG work budgets across `operations`, `optimize`, `typed_document_node`, `audit`, `compose`, `verify_query`, `cost`, and `migrate_plan`, non-recursive iterative template literal & generic-argument scanning, strict config/init/manifest/fmt/doctor/compose/verify-query/cost/migrate-plan path-confinement check against project root, safe hook opt-out (`--no-hooks`), deterministic output, **182/182 tests** (`PROPTEST_CASES=3000` adversarial DoS/parser/validator/config-matrix/SARIF/doctor/compose/verify-query/cost/migrate-plan fuzzing across deeply nested selections/types/values, cyclic & diamond-DAG fragment bombs, 120-member unions & 40-level interface chains, escaped block strings `\"\"\"`, malformed UTF-8/directives, static `@cost`/`@listSize(assumedSize, slicingArguments, sizedFields)` worst-case branch & alias-bombing analyzer + SARIF 2.1.0 invariants, phased Expand -> Dual-Support -> Deprecate -> Contract schema migration impact planner + Markdown/JSON/SARIF 2.1.0 invariants, Apollo Federation v2 `compose` permutation order-independence & conflict validation, persisted-operations `verify-query` AST canonicalization & budget enforcement, `typescript-apollo-client-helpers` & `typescript-document-nodes` determinism & extension validation, workspace `doctor [--json]` CLI, `named-operations-object` determinism & duplicate rejection, OASIS SARIF 2.1.0 across `audit`, `diff`, `compose`, `cost`, and `migrate-plan`, `typescript-graphql-request` + live `GraphQLClient` HTTP runtime execution, `typescript-generic-sdk` + live Node HTTP runtime execution, canonical GraphQL `fmt` idempotence, APQ persisted-query manifest determinism, `skipDocumentsValidation`, schema breaking-change `diff`, `@oneOf`, `introspection`, `flattenGeneratedTypes`, spec validator, incremental watch graph, `schema-ast`, `typescript-resolvers`, `fragment-matcher`, `typed-document-node`, Vue/React Apollo plugins, SHA-256 cache, `.ts`/`.tsx`/`.vue` extractor, brace-glob expansion, `init` & `manifest` CLI workflows, and end-to-end `npm/` CLI wrapper execution) |

### Stress Benchmarks (200-Type Commerce, 500-Type Backend Resolvers, 1,000-Type ERP, 500-File Vue/TS, 1,000-File `.tsx`/`.vue`/`.graphql` Monorepo, 2,000-Type Enterprise, & Incremental `--watch`)

| Benchmark | Workload | Mode | `@graphql-codegen/cli` (Node.js) | `graphql-codegen-rs` (Rust release) | Speedup |
|---|---|---|---:|---:|---:|
| **`90_stress_200_types`** | 200 types, 40 ops, 89 KB TS | In-process steady-state | 292.96 ms | **13.65 ms** (13.07 ms min) | **21.5x faster** |
| **`75_stress_resolvers_500_types`** | 500 types backend resolvers + `useIndexSignature`, 354 KB TS | In-process steady-state | 623.71 ms | **33.26 ms** (27.66 ms min) | **18.8x faster** |
| **`91_stress_1000_types`** | 1,000 types, 150 ops, 124 frags, 447 KB TS | In-process steady-state | 852.72 ms | **99.72 ms** (85.57 ms min) | **8.6x faster** |
| **`92_stress_500_vue_ts_files`** | 500 files (250 `.vue` + 250 `.ts`/`.tsx`), 156 KB TS | In-process steady-state (parallel) | 2,662.75 ms | **55.21 ms** (45.90 ms min) | **48.2x faster** |
| **`60_stress_2000_types_enterprise`** | 2,000 types, 250 ops, 249 frags, 868 KB TS | In-process steady-state | 2,311.60 ms | **143.30 ms** (123.13 ms min) | **16.1x faster** |
| **1,000-File Monorepo (Cold Build)** | 1,000 files (`327` `.tsx` + `327` `.vue` + `346` `.graphql`), 1,001 outputs, 540 KB TS (`near-operation-file`) | Cold in-process (parallel) | 11,223.67 ms | **169.80 ms** (123.96 ms min) | **66.1x faster** |
| **1,000-File Monorepo (Warm `--watch` Leaf Edit)** | Edit 1 `.vue` file in 1,000-file workspace (rebuilds 1/1,000 output) | Dependency-graph invalidation | — | **0.113 ms** (0.103 ms min) | **`< 5 ms` target (44x faster)** |
| **1,000-File Monorepo (Warm `--watch` Fragment Fan-Out)** | Edit 1 shared `.graphql` fragment (rebuilds 11/1,000 dependent `.tsx`/`.vue`/`.graphql` outputs) | Transitive dependency-graph fan-out | — | **0.944 ms** (0.736 ms min) | **`< 5 ms` target (5.3x faster)** |
| **Incremental `--watch` (500 files)** | Edit 1 `.vue` file in 500-file `.vue`/`.ts` workspace (rebuilds 1/500 output) | Dependency-graph invalidation | — | **0.126 ms** (0.110 ms min) | **`< 5 ms` target (40x faster)** |

See [PARITY.md](./PARITY.md) for the full live auto-generated scoreboard across all 364 fixtures.

---

## Drop-In Migration Guide from `@graphql-codegen/cli`

Most TypeScript, React, and Vue monorepos can switch without changing their config file or generated imports:

1. **Install via the cross-platform npm wrapper (`npm/`) or build the native binary** (or download a prebuilt binary from [GitHub Releases](https://github.com/louismarie/graphql-codegen-rs/releases)):

   ```bash
   cargo build --release -p graphql_codegen-cli
   # Native binary at: ./target/release/graphql-codegen-rs
   # Or run via the cross-platform Node launcher:
   node npm/bin/graphql-codegen-rs.js --version
   ```

2. **Point directly at your existing `codegen.ts`, `codegen.js`, `codegen.yml`, or `codegen.json`:**

   ```diff
   - "codegen": "graphql-codegen --config codegen.ts",
   - "codegen:watch": "graphql-codegen --config codegen.ts --watch",
   + "codegen": "graphql-codegen-rs --config codegen.ts --cache",
   + "codegen:watch": "graphql-codegen-rs --config codegen.ts --cache --watch",
   + "codegen:check": "graphql-codegen-rs --config codegen.ts --check",
   ```

   - `--cache` computes a pure-Rust SHA-256 content hash for every target and skips overwriting unchanged files (preserving `mtime` so Vite/Webpack/`tsc` watchers do zero redundant rebuilds).
   - Static `codegen.ts` / `codegen.js` files (`import type`, `satisfies CodegenConfig`, `as const`, `export default`, `module.exports`) are parsed natively in pure Rust with zero Node.js startup overhead.
   - Dynamic JS/TS configs (e.g. `process.env`, helper functions, computed keys) automatically fall back to evaluating the module via `node`.

3. **Verify zero-diff parity before switching CI:**

   ```bash
   # Run against already-committed generated files — exits 0 if every byte matches!
   graphql-codegen-rs --config codegen.ts --check
   ```

4. **Supported drop-in schema sources:**
   - Single SDL file: `schema: schema.graphql`
   - Multi-file modular / Apollo Federation v2 `extend` SDL globs: `schema: ["schemas/base.graphql", "schemas/**/*.graphql"]` (`extend schema @link(...)`, `@key`, `@external`, `@requires`, `@provides`, `@shareable`, `@inaccessible`, `@override`, `@tag`, `extend type`, `extend input`, `extend interface`, `extend enum`, `extend union`)
   - Introspection JSON: `schema: schema.json` (both `{"data": {"__schema": ...}}` and `{"__schema": ...}`)
   - Live HTTP/HTTPS GraphQL endpoint: `schema: [{ "https://api.example.com/graphql": { headers: { Authorization: "Bearer ..." } } }]` or `--schema https://... --header "Authorization: Bearer ..."`

---

## CLI Usage

```bash
# Generate schema base types (`typescript` plugin) with production options & SHA-256 write cache
graphql-codegen-rs generate \
  --schema "schemas/**/*.graphql" \
  --output src/generated/types.ts \
  --cache \
  --add "/* eslint-disable */" \
  --enums-as-const \
  --immutable-types \
  --avoid-optionals \
  --only-operation-types \
  --types-prefix Gql \
  --types-suffix Dto \
  --naming-convention "change-case-all#pascalCase" \
  --strict-scalars \
  --scalar DateTime=string \
  --scalar JSON="Record<string, unknown>"

# Emit backend GraphQL server resolvers (`typescript` + `typescript-resolvers`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --plugin typescript \
  --plugin typescript-resolvers \
  --use-type-imports \
  --output src/generated/resolvers.ts

# Emit Apollo Client possibleTypes (`fragment-matcher`, .ts or .json)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --plugin fragment-matcher \
  --output src/generated/possibleTypes.ts

# Emit TypedDocumentNode<TResult, TVariables> runtime AST objects (`typed-document-node`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.{graphql,ts,tsx,vue}" \
  --plugin typescript-operations \
  --plugin typed-document-node \
  --use-type-imports \
  --output src/generated/documents.ts

# Emit Vue 3 @vue/apollo-composable typed composables (`use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.vue" \
  --plugin typescript-operations \
  --plugin typescript-vue-apollo \
  --use-type-imports \
  --output src/generated/composables.ts

# Emit React @apollo/client typed hooks (`use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.tsx" \
  --plugin typescript-operations \
  --plugin typescript-react-apollo \
  --use-type-imports \
  --output src/generated/hooks.ts

# Introspect a live GraphQL HTTP/HTTPS endpoint directly
graphql-codegen-rs generate \
  --schema https://api.example.com/graphql \
  --header "Authorization: Bearer $API_TOKEN" \
  --output src/generated/types.ts

# Generate @graphql-codegen/client-preset directory (graphql.ts, gql.ts, fragment-masking.ts, index.ts)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.tsx" \
  --documents "src/**/*.vue" \
  --preset client \
  --document-mode string \
  --use-type-imports \
  --output src/gql/

# Generate near-operation-file sibling *.generated.ts files
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.graphql" \
  --preset near-operation-file \
  --base-types-path types.ts \
  --use-type-imports \
  --output src/

# Auto-discover schemas & operations and scaffold a valid codegen.yml or codegen.ts
graphql-codegen-rs init --dir . --format ts --preset client
graphql-codegen-rs init --dir . --format yml --preset near-operation-file
graphql-codegen-rs init --dir . --format ts --preset resolvers

# Emit transport-agnostic typed GraphQL SDK (`typescript-generic-sdk`, Requester + getSdk + rawRequest)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.{graphql,ts,tsx,vue}" \
  --plugin typescript-operations \
  --plugin typescript-generic-sdk \
  --document-mode plainString \
  --use-type-imports \
  --output src/generated/sdk.ts

# Emit `graphql-request` typed GraphQL SDK (`typescript-graphql-request`, SdkFunctionWrapper + getSdk + rawRequest)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.{graphql,ts,tsx,vue}" \
  --plugin typescript-operations \
  --plugin typescript-graphql-request \
  --document-mode plainString \
  --use-type-imports \
  --output src/generated/graphql-request-sdk.ts

# Canonically format GraphQL SDL & operations (`--check` exits non-zero on drift for CI)
graphql-codegen-rs fmt "schemas/**/*.graphql" "src/**/*.graphql"
graphql-codegen-rs fmt --check

# Emit strongly-typed named operations & fragments map (`named-operations-object`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.{graphql,ts,tsx,vue}" \
  --plugin named-operations-object \
  --output src/generated/named-operations.ts

# Emit Apollo Client 3+ strongly-typed cache TypePolicies (`typescript-apollo-client-helpers`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --plugin typescript-apollo-client-helpers \
  --use-type-imports \
  --output src/generated/apollo-helpers.ts

# Emit gql-tagged DocumentNode constants (`typescript-document-nodes`)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.{graphql,ts,tsx,vue}" \
  --plugin typescript-document-nodes \
  --output src/generated/document-nodes.ts

# Inspect workspace codegen.ts/codegen.yml + tsconfig.json + globs for migration & production pitfalls
graphql-codegen-rs doctor
graphql-codegen-rs doctor --json --strict
graphql-codegen-rs doctor codegen.ts --tsconfig tsconfig.json --json

# Audit schema & operations for unused fragments, @deprecated usages (with reason + file:line:col), deep selections & unmapped scalars
graphql-codegen-rs audit codegen.yml --max-depth 8 --json
graphql-codegen-rs audit codegen.yml --max-depth 8 --format sarif > audit.sarif
graphql-codegen-rs audit --schema "schemas/**/*.graphql" --documents "src/**/*.{graphql,ts,tsx,vue}" --strict

# Static worst-case GraphQL query cost/@listSize complexity & alias-bombing CI gate (text, JSON, or OASIS SARIF 2.1.0)
graphql-codegen-rs cost codegen.yml --max-cost 500 --max-depth 8 --max-aliases 20 --json
graphql-codegen-rs cost --schema "schemas/**/*.graphql" --documents "src/**/*.{graphql,ts,tsx,vue}" --max-cost 500 --format sarif > cost.sarif

# Map breaking/dangerous schema changes to exact client operations (file:line:col) & emit a phased Expand -> Dual-Support -> Deprecate -> Contract migration plan
graphql-codegen-rs migrate-plan schema.old.graphql schema.new.graphql --documents "src/**/*.{graphql,ts,tsx,vue}" --format markdown -o MIGRATION.md
graphql-codegen-rs migrate-plan schema.old.graphql schema.new.graphql --documents "src/**/*.{graphql,ts,tsx,vue}" --format sarif --fail-on-impact > migration-impact.sarif

# Compose multiple Apollo Federation v2 subgraphs into a unified public API schema or supergraph SDL (with conflict validation & SARIF 2.1.0)
graphql-codegen-rs compose subgraphs/users.graphql subgraphs/products.graphql subgraphs/pricing.graphql -o composed-api.graphql
graphql-codegen-rs compose "subgraphs/*.graphql" --supergraph -o supergraph.graphql
graphql-codegen-rs compose users=subgraphs/users.graphql products=subgraphs/products.graphql --format sarif > compose.sarif

# Verify an incoming GraphQL operation or SHA-256 hash against a persisted-operations allowlist with depth & complexity budgets
graphql-codegen-rs verify-query --manifest persisted-queries.json --query-file incoming.graphql --max-depth 8 --max-complexity 500 --json
graphql-codegen-rs verify-query --manifest persisted-queries.json --hash "sha256:..." --schema schema.graphql --max-depth 6 --max-complexity 250

# Generate a deterministic Apollo/Relay APQ persisted-query manifest (hash -> canonical document JSON)
graphql-codegen-rs manifest codegen.yml -o persisted-queries.json --alg sha256
graphql-codegen-rs manifest codegen.ts -o persisted-queries.json --alg sha1

# Drop-in config file execution (codegen.ts / codegen.js / codegen.yml / codegen.json) with incremental cache
graphql-codegen-rs --config codegen.ts --cache

# Validate schemas and documents against the GraphQL spec with file:line:col span diagnostics
graphql-codegen-rs validate --config codegen.ts
graphql-codegen-rs validate --schema "schemas/**/*.graphql" --documents "src/**/*.{graphql,ts,tsx,vue}" --format json

# Detect BREAKING, DANGEROUS, and SAFE schema changes (exits 1 on breaking changes — CI gate! Supports text, JSON & SARIF 2.1.0)
graphql-codegen-rs diff schema.old.graphql schema.new.graphql
graphql-codegen-rs diff prod-introspection.json "schemas/**/*.graphql" --json
graphql-codegen-rs diff schema.old.graphql schema.new.graphql --format sarif > schema-diff.sarif

# Watch mode — incremental schema/fragment/document dependency graph rebuilds only affected outputs (< 1ms)
graphql-codegen-rs --config codegen.ts --cache --watch

# Print merged GraphQL SDL (`schema-ast`) or Introspection JSON (`introspection`)
graphql-codegen-rs generate \
  --schema "schemas/**/*.graphql" \
  --plugin schema-ast \
  --output src/generated/schema.graphql

graphql-codegen-rs generate \
  --schema "schemas/**/*.graphql" \
  --plugin introspection \
  --output src/generated/introspection.json

# CI drift check (exits non-zero with exact drift report if generated files differ from disk, zero disk writes)
graphql-codegen-rs --config codegen.ts --check --errors-only

# Profile per-phase latency breakdown (load schema, scan documents, validate, generate, write, hooks)
graphql-codegen-rs --config codegen.ts --profile --no-hooks
```

---

## Parity & Stability Verification Harness

Every feature in this repository is gated by a **differential parity harness** (`crates/graphql_codegen-parity`) and **property-based stability tests** (`proptest`):

- **Oracle:** Official `@graphql-codegen/cli`, `@graphql-codegen/add`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-apollo-client-helpers`, `@graphql-codegen/typescript-document-nodes`, `@graphql-codegen/typescript-generic-sdk`, `@graphql-codegen/typescript-graphql-request`, `@graphql-codegen/typescript-resolvers`, `@graphql-codegen/named-operations-object`, `@graphql-codegen/fragment-matcher`, `@graphql-codegen/introspection`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/client-preset`, `@graphql-codegen/near-operation-file-preset`, `@vue/compiler-sfc`, `graphql-request`, and `tsc --noEmit --strict` (`oracle/run-oracle.mjs`)
- **Modes:**
  - `cargo run -p graphql_codegen-parity -- verify --strict` — runs the Rust engine against all 364 recorded golden fixtures in `parity/manifest.json`, regenerates `PARITY.md` and `parity/parity-report.json`.
  - `cargo run -p graphql_codegen-parity -- verify --strict --live-oracle` — runs upstream `@graphql-codegen/cli` live alongside Rust (including an in-process mock GraphQL HTTP server for live HTTP introspection), diffs every byte across all 364 fixtures, and runs `tsc --noEmit --strict` on all 1,213 Rust-generated & consumer `.ts` files.
  - `./scripts/verify-parity.sh` — full local & CI quality gate (`fmt`, `clippy -D warnings`, unit tests, `proptest` fuzzing, parity harness, release build).
  - `./scripts/bench.sh` — reproducible latency comparison against upstream `@graphql-codegen/cli` on `90_stress_200_types`, `75_stress_resolvers_500_types`, `91_stress_1000_types`, `92_stress_500_vue_ts_files`, `60_stress_2000_types_enterprise`, the 500-file incremental `--watch` single-file edit benchmark, AND the **1,000-file `.tsx`/`.vue`/`.graphql` monorepo cold & warm-watch benchmark**.

### Parity Matrix Status

- [x] Static GraphQL Query Cost / Complexity & `@listSize` Budget Analyzer (`graphql-codegen-rs cost [config] [--schema <PATH>] [--documents <GLOB>] [--max-cost N] [--max-depth N] [--max-aliases N] [--json | --format sarif]`) computing deterministic worst-case static complexity scores for every executable workspace operation (`.graphql`, `.gql`, `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`): honors `@cost(weight: ...)` on fields, types, arguments, and input fields (exact fixed-point milli-cost arithmetic with zero float drift) and `@listSize(assumedSize, slicingArguments, sizedFields, requireOneSlicingArgument, slicingArgumentDefaultValue)` including Relay Connection `sizedFields` delegation, resolves fragment spreads & inline fragments by selecting the **worst-case union/interface branch**, neutralizes alias-bombing and diamond-DAG fragment-bomb DoS queries via memoized DAG traversal + cycle guards, and emits JSON & OASIS SARIF 2.1.0 reports
- [x] Phased Zero-Downtime Schema Migration Impact Planner (`graphql-codegen-rs migrate-plan <old.graphql> <new.graphql> --documents <GLOB> [--format text|markdown|json|sarif] [--fail-on-impact | --fail-on-breaking]`) combining semantic schema `diff` with full workspace operation & fragment AST scanning to map every breaking/dangerous schema change to the exact impacted client operations (`operationName`, `file:line:col`, `fieldPath`, optional `viaFragment`, `usageKind`), detecting candidate replacement fields/arguments, and emitting an actionable four-phase **Expand -> Dual-Support -> Deprecate -> Contract** migration runbook in text, GitHub-PR Markdown, JSON, and OASIS SARIF 2.1.0
- [x] Apollo Federation v2 Multi-Subgraph Composer & Conflict Validator (`graphql-codegen-rs compose <sub1.graphql> <sub2.graphql> ... [--output <PATH>] [--supergraph] [--json | --format sarif]`) merging `@key(fields: ...)` entities across subgraphs (including nested composite keys & custom `@link` aliases), propagating `@interfaceObject` fields, validating `@shareable` / non-shareable field ownership conflicts, verifying `@external`/`@requires`/`@provides` field existence & resolvability, handling `@override(from: ...)` ownership transfer (detecting self-overrides, unknown sources, collisions, and cycles), stripping `@inaccessible` types/fields/args/input-fields/enum-values from the public API schema (rejecting dangling references & inaccessible required inputs/args), detecting incompatible return types, list nesting & nullability across subgraphs, and emitting structured JSON & OASIS SARIF 2.1.0 diagnostics
- [x] Persisted-Operations Allowlist Runtime Gate (`graphql-codegen-rs verify-query --manifest <manifest.json> [--query <GQL> | --query-file <PATH> | --stdin] [--hash <SHA256>] [--max-depth N] [--max-complexity N] [--max-aliases N] [--schema <SDL>] [--json]`) supporting both `Record<hash, document>` APQ manifests and Apollo Persisted Query Manifest v1 JSON, canonicalizing whitespace/comments via AST printing, verifying hash-only, query-only, and paired `(hash, query)` integrity against the allowlist, and enforcing exact depth, pagination/schema-aware complexity, and alias budgets with diamond-DAG fragment-bomb DoS protection

- [x] `@graphql-codegen/typescript-apollo-client-helpers` byte-for-byte parity (`<Type>KeySpecifier`, `<Type>FieldPolicy`, `StrictTypedTypePolicies`, `TypedTypePolicies`, `useTypeImports`, `requireKeyFields`, `requirePoliciesForAllTypes`, custom root types, natural-sort type ordering, Federation v2 entities, Relay connections, `.ts`/`.tsx` extension validation, standalone & combined plugin pipelines)
- [x] `@graphql-codegen/typescript-document-nodes` byte-for-byte parity (`gql`-tagged `DocumentNode` constants per operation/fragment, `namePrefix`, `nameSuffix`, `fragmentPrefix`, `fragmentSuffix`, `namingConvention`, custom `gqlImport`, `documentNodeImport`, `documentMode: "graphQLTag" | "documentNode" | "documentNodeImportFragments" | "plainString" | "string" | "external"`, `pureMagicComment`, `noExport`, `inlineReferencedFragmentsInFragmentDocuments`, `.ts` extension validation, `.vue`/`.tsx`/`.graphql` extraction, standalone, combined & `near-operation-file` pipelines)
- [x] Workspace Diagnostics CLI (`graphql-codegen-rs doctor [--json] [--strict] [--tsconfig <PATH>]`) inspecting `codegen.ts`/`codegen.yml` + JSONC `tsconfig.json` (with `extends` inheritance) + schema/document globs to flag duplicate operations/fragments across monorepo packages, `verbatimModuleSyntax: true` without `useTypeImports: true`, `constEnums: true` / runtime `enum` vs `isolatedModules` / `erasableSyntaxOnly`, NodeNext ESM missing `importExtension`, unmapped custom scalars, missing `strictScalars`, unused/empty/duplicate output targets, and direct/cross-file circular fragment imports
- [x] `@graphql-codegen/named-operations-object` byte-for-byte parity (`export const namedOperations = { Query, Mutation, Subscription, Fragment }`, custom `identifierName`, `useConsts: true` literal types, `throwOnDuplicate: true | false`, anonymous-op filtering, `.vue`/`.tsx`/`.ts`/`.graphql` extraction, standalone & combined plugin pipelines)
- [x] OASIS SARIF 2.1.0 CI code-scanning output (`audit --format sarif` & `diff --format sarif`) with `$schema`, `version: "2.1.0"`, `runs[].tool.driver.rules`, 1-based `locations[].physicalLocation.region`, `logicalLocations`, and SHA-256 `partialFingerprints` ready for GitHub Code Scanning & GitLab Security upload
- [x] `@graphql-codegen/typescript-graphql-request` byte-for-byte parity (`SdkFunctionWrapper`, `defaultWrapper`, `getSdk(client, withWrapper)`, `Sdk`, `rawRequest: false | true`, `extensionsType`, `useTypeImports`, `documentMode: "graphQLTag" | "documentNode" | "documentNodeImportFragments" | "plainString" | "string" | "external"`, `print()` helpers, custom `gqlImport`, `inlineReferencedFragmentsInFragmentDocuments`, `noExport`, `pureMagicComment`, verified under `tsc --noEmit --strict` AND an automated live Node HTTP runtime test executing generated queries/mutations/wrappers against `graphql-request`'s `GraphQLClient`)
- [x] `@graphql-codegen/typescript-generic-sdk` byte-for-byte parity (`Requester<C[, E]>`, `getSdk(requester)`, `Sdk`, `rawRequest: true` returning `ExecutionResult<T, E>`, `documentMode: "graphQLTag" | "documentNode" | "documentNodeImportFragments" | "plainString" | "string" | "external"`, `usingObservableFrom`, `@live` queries & subscriptions returning `AsyncIterable<T>` / `Observable<T>`, custom `gqlImport`, `inlineReferencedFragmentsInFragmentDocuments`, `noExport`, `pureMagicComment`, verified under `tsc --noEmit --strict` AND an automated live Node HTTP runtime test executing generated queries/mutations end-to-end)
- [x] Canonical GraphQL AST Formatter (`fmt [--check] [--stdin]`) for SDL and executable documents preserving descriptions & directives idempotently (`--check` exits non-zero on drift for CI) and Schema/Operation Hygiene Auditor (`audit [--json | --format sarif] [--max-depth N] [--strict]`) detecting unused fragments, `@deprecated` field/argument/enum usages citing `@deprecated(reason)` and `file:line:col`, overly deep recursive selections, and unmapped custom scalars
- [x] GraphQL Schema Breaking-Change Detector (`diff <old> <new> [--json | --format sarif] [--fail-on-dangerous]`) classifying every SDL or Introspection JSON change into `BREAKING`, `DANGEROUS`, or `SAFE` (GraphQL Inspector semantics: removed/rekinded types, removed fields, covariant return-type widening, contravariant argument/input narrowing, required arg/input additions, removed enum/union/interface members, `@oneOf` toggles, default value changes, descriptions, `@deprecated`), CI exit code `1` on breaking changes, `0` on safe/dangerous
- [x] Full GraphQL Spec Validator (`validate` subcommand & pre-codegen checks) with exact `file:line:col` spans across `.graphql`, `.ts`, `.tsx`, and `.vue` SFC files (duplicate type/operation/fragment/field/argument/variable names, unknown type/field/fragment/argument references, cyclic fragment spreads `A -> B -> A`, invalid variable types, unused fragments & variables, JSON and text output)
- [x] SDL parsing, Apollo Federation v2 directives (`@link`, repeatable `@key`, `resolvable: false`, interface `@key`, `@external`, `@requires`, `@provides`, `@shareable`, `@inaccessible`, `@override`, `@tag`, `extend type`, `_entities`/`_service`, automatic `federationSpec` injection & `removeFederation`) & multi-file schema merging (`extend input`, `extend interface`, `extend enum`, `extend union`, `extend schema`, custom roots, descriptions, `@oneOf`)
- [x] `@graphql-codegen/introspection` byte-for-byte parity (`__schema`, `queryType`/`mutationType`/`subscriptionType`, `types`, `directives`, `descriptions`, `directiveIsRepeatable`, `schemaDescription`, `specifiedByUrl`, `minify`, `federation` `removeFederation`, plus bidirectional `SDL -> introspection JSON -> reload -> TS` round-trip) & live HTTP/HTTPS schema introspection (`--schema http(s)://...`, `--header`, config headers)
- [x] TypeScript base types generation (scalars mapping + external module imports `./scalars#Type`, `enumValues` custom string/int overrides & external imports, `declarationKind` `interface` vs `type` & granular object form, custom `maybeValue` / `inputMaybeValue`, `Maybe<T>`, `Exact<T>`, `InputMaybe<T>`, `enumsAsTypes`, `constEnums`, `numericEnums`, `enumsAsConst`, `allowEnumStringTypes`, `onlyEnums`, `addUnderscoreToArgsType`, `wrapFieldDefinitions`/`fieldWrapperValue`, `wrapEntireFieldDefinitions`/`entireFieldWrapperValue`, `futureProofEnums`, `futureProofUnions`, `useImplementingTypes`, `skipTypename`, `nonOptionalTypename`, `avoidOptionals` bool & granular object, `immutableTypes`, `strictScalars`, `defaultScalarType`, `onlyOperationTypes`, `typesPrefix`, `typesSuffix`, granular `namingConvention`, JSDoc `*/` escaping + multiline + `@deprecated`)
- [x] Backend `@graphql-codegen/typescript-resolvers` byte-for-byte parity (`ResolverTypeWrapper`, `ResolverWithResolve`, `Resolver`, `ResolverFn`, `SubscriptionSubscribeFn`, `SubscriptionResolveFn`, `SubscriptionObject`, `SubscriptionResolver`, `TypeResolveFn`, `IsTypeOfResolverFn`, `NextResolverFn`, `DirectiveResolverFn`, `ResolversTypes`, `ResolversParentTypes`, `ResolversUnionTypes`, `ResolversInterfaceTypes`, per-object `*Resolvers`, `QueryResolvers`, `MutationResolvers`, `SubscriptionResolvers`, scalar configs, directive resolvers, top-level `Resolvers<ContextType>`, external `contextType` named/default, `rootValueType`, `customResolverFn`, `makeResolverTypeCallable`, `optionalResolveType`, `resolverTypeWrapperSignature`, `avoidOptionals` on resolvers, DB model `mappers` with `#Export` / `default as Alias` / generic models / interface & union mappers / `defaultMapper` + `Omit<...>` substitution, `enumsAsConst` + `immutableTypes` + `useIndexSignature` + `addUnderscoreToArgsType` + `contextType` full matrix, and Apollo Federation `federation: true` `__resolveReference` + `FederationTypes` + `FederationReferenceTypes` + `ReferenceResolver`)
- [x] `@graphql-codegen/fragment-matcher` byte-for-byte parity (`possibleTypes.json`, `possibleTypes.ts` with `PossibleTypesResultData`, `possibleTypes.js` in `commonjs` and `es2015` module formats, Apollo Client v2/v3, `useExplicitTyping`, `deterministic`, `federation`)
- [x] `@graphql-codegen/schema-ast` byte-for-byte parity (merged SDL printing, `includeDirectives`, `includeIntrospectionTypes`, `federation`, `@deprecated`, `@specifiedBy`, `@oneOf`, output extension validation)
- [x] Operations & fragments codegen (Query/Mutation/Subscription variables + selection set types, nested & inline fragments, diamond multi-interface covariance & aliased overlapping fragments, `@include`/`@skip` conditional selections, `@defer` & `@stream` incremental delivery directives, `skipDocumentsValidation` bool & granular `{ ignoreRules, skipDuplicateValidation, skipValidationAgainstSchema }`, `enumType`, `extractAllFieldsToTypes`, `extractAllFieldsToTypesCompact`, `printFieldsOnNewLines`, `noExport`, `skipTypeNameForRoot`, `arrayInputCoercion`, `dedupeFragments`, `inlineFragmentTypes: "combine" | "inline" | "mask"`, `mergeFragmentTypes`, `flattenGeneratedTypes`, `flattenGeneratedTypesIncludeFragments`, `useTypeImports`, `omitOperationSuffix`, `operationResultSuffix`, `dedupeOperationSuffix`, `exportFragmentSpreadSubTypes`, `preResolveTypes` compatibility)
- [x] `@graphql-codegen/typed-document-node` byte-for-byte parity (optimized `graphql-js` AST JSON `TypedDocumentNode<TResult, TVariables>`, `TypedDocumentString`, `documentMode: "documentNodeImportFragments" | "documentNode" | "graphQLTag" | "plainString" | "string" | "external"`, `importDocumentNodeExternallyFrom`, `addTypenameToSelectionSets`, `pureMagicComment`, `noExport`, `dedupeFragments`, `inlineFragmentTypes: "combine" | "mask" | "inline"`, custom variable prefix/suffix, topological `DepGraph` fragment ordering)
- [x] `typescript-vue-apollo` (Vue 3 `@vue/apollo-composable` `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`) & `typescript-react-apollo` (`@apollo/client` `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`) verified under `tsc --noEmit --strict`
- [x] `@graphql-codegen/add` plugin (`prepend`, `content`, `append` banners, string or array content)
- [x] Parallel `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` SFC GraphQL document extractor (`std::thread::scope`, `graphql(...)`, `graphql<T>(...)`, `graphql(/* GraphQL */ ...)`, `gql\`...\``, `gql<T>(...)`, `gql(...)`, `/* GraphQL */ \`...\`` with `as const` / `satisfies` parity, `#graphql`, Vue 3 `<script>` & `<script setup lang="ts" generic="...">` ordering + raw `</script>`, `graphql-tag-pluck`-compatible `${...}` interpolation erasure, nested non-GraphQL template literal scanning without false positives, non-recursive iterative scanning)
- [x] `client-preset` emitter (`graphql.ts`, `gql.ts`, `fragment-masking.ts`, `index.ts`, `persisted-documents.json` in both `DocumentNode` and `TypedDocumentString` modes, `fragmentMasking: false`, custom `unmaskFunctionName`, `gqlTagName`, `persistedDocuments` SHA-256/SHA-1 + `replaceDocumentWithHash` + `@defer`, `enumsAsTypes`, `useTypeImports`, plain `.graphql` `print(document)` keys, verified with consumer `tsc --noEmit --strict` inference tests)
- [x] `near-operation-file` preset emitter (sibling `<name><extension>`, `folder` subfolder e.g. `__generated__`, `fileName` directory merging, `filePerOperation`, relative & `~pkg` `baseTypesPath`, `importTypesNamespace`, `importAllFragmentsFrom`, `isUsingTypes` unused-import omission, cross-directory relative fragment type & `*FragmentDoc` imports under `combine` / `mask` / `graphQLTag`, co-located `.graphql`/`.ts`/`.tsx`/`.vue` generation with `typed-document-node`, `typescript-generic-sdk`, `typescript-graphql-request`, and `named-operations-object`)
- [x] Config, CLI, incremental `--watch` dependency graph & npm wrapper (`init` workspace auto-discovery scaffolder for `codegen.yml`/`codegen.ts`, `manifest` deterministic Apollo/Relay APQ SHA-256/SHA-1 persisted-query manifest CLI, `fmt [--check] [--stdin]` canonical GraphQL formatter, `audit [--json | --format sarif] [--strict]` hygiene auditor, `diff [--json | --format sarif]` breaking-change detector, `codegen.ts` / `codegen.mjs` / `codegen.js` / `codegen.yml` / `codegen.json` with 4+ simultaneous targets, documents & schema globs + `!` exclusions, `overwrite: false`, `hooks.afterOneFileWrite` / `hooks.afterAllFileWrite` with `--no-hooks` opt-out, strict config/init/manifest/fmt path confinement with `--allow-unsafe-paths` opt-in, `--cache` SHA-256 incremental writes, incremental `--watch` dependency graph (`0.076 ms` leaf edit / `0.463 ms` shared fragment fan-out on 1,000-file monorepo), `validate`, `--check`, `--errors-only`, `--silent`, `--profile`, `npm/package.json` + end-to-end verified `npm/bin/graphql-codegen-rs.js`)
- [x] Validation gate: generated TypeScript passes `tsc --noEmit --strict` (`1,213/1,213`) and matches live upstream `@graphql-codegen/cli@8.0.0` byte-for-byte (`364/364`)

## Workspace Layout

```text
graphql-codegen-rs/
├── crates/
│   ├── graphql_codegen-core/     # Pure Rust engine (parser, Federation v2, introspection, parallel extractor, plugins, presets, SHA-256 cache) + proptest
│   ├── graphql_codegen-cli/      # Drop-in CLI binary (`graphql-codegen-rs`, codegen.ts/yml loader, --cache, --watch, --check)
│   └── graphql_codegen-parity/   # Differential oracle runner (incl. mock HTTP GraphQL server), benchmarker, PARITY.md generator
├── npm/
│   ├── package.json              # Cross-platform npm package scaffolding
│   └── bin/graphql-codegen-rs.js # Native binary launcher for package.json scripts
├── oracle/
│   ├── package.json              # Pinned upstream @graphql-codegen/* + @vue/compiler-sfc + typescript
│   ├── stubs/                    # Minimal strict .d.ts stubs for Vue/React Apollo tsc verification
│   └── run-oracle.mjs            # Live oracle & tsc --noEmit --strict runner
├── parity/
│   ├── manifest.json             # Registry of all 364 fixtures
│   └── fixtures/                 # Real GraphQL schemas, backend resolvers, named-operations-object, fragment-matcher, schema-ast, Federation v2, typed-document-node, Vue/React Apollo, enterprise mega-schema, presets & golden outputs
├── scripts/
│   ├── verify-parity.sh          # Complete verification gate (used by CI & agents)
│   ├── bench.sh                  # Upstream vs Rust performance benchmark (200, 1,000, 2,000 types, 500 Vue/TS files & 1,000-file .tsx/.vue/.graphql monorepo)
│   ├── gen-enterprise-mega-fixture.mjs # 135-type multi-framework enterprise mega-schema fixture generator
│   ├── gen-stress-fixture.mjs    # 200-type stress fixture generator
│   ├── gen-stress-1000-fixture.mjs # 1,000-type enterprise ERP stress fixture generator
│   ├── gen-stress-2000-fixture.mjs # 2,000-type enterprise platform stress fixture generator
│   └── gen-stress-500-files-fixture.mjs # 500-file Vue/TS parallel extraction stress fixture generator
├── AGENTS.md                     # Rules & workflow for AI coding agents
├── PARITY.md                     # Auto-generated parity scoreboard & benchmark table
└── .github/workflows/
    ├── ci.yml                    # Automated CI gate (Rust + live Node/tsc oracle + npm launcher check)
    └── release.yml               # Tagged cross-platform release binaries (Linux x86_64, macOS arm64/x86_64)
```

## Quickstart

```bash
cargo test --workspace
./scripts/verify-parity.sh

# Optional: run the live upstream @graphql-codegen/cli + tsc --noEmit --strict oracle
npm --prefix oracle ci
cargo run -p graphql_codegen-parity -- verify --strict --live-oracle
./scripts/bench.sh
```

## License

[MIT](./LICENSE)
