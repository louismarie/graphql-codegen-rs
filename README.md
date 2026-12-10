# graphql-codegen-rs

> **Independent clean-room Rust reimplementation targeting compatibility with `@graphql-codegen/cli` (TypeScript/Node.js).**
> Not affiliated with or endorsed by the upstream project or trademark holders.

Drop-in Rust reimplementation of GraphQL Code Generator (`typescript`, `typescript-operations`, `typescript-resolvers`, `fragment-matcher`, `schema-ast`, `introspection`, `typed-document-node`, `typescript-vue-apollo`, `typescript-react-apollo`, `add`, `client-preset` including `persistedDocuments` & custom fragment masking, `near-operation-file` including multi-plugin pipelines, subfolders & cross-directory relative fragment imports, GraphQL 2025 `@oneOf` input unions, `@defer` & `@stream` incremental delivery directives, custom root `schema` / `extend schema`, Apollo Federation v2 directives & `__resolveReference` / `_entities` / `_service`, bidirectional Introspection JSON & live HTTP introspection, multi-file `extend` schema merging, `codegen.yml`/`codegen.ts`/`codegen.mjs`/`codegen.js`, `init` workspace config scaffolder, `manifest` Apollo/Relay APQ persisted-query JSON emitter, `validate` GraphQL spec validator with `file:line:col` spans, `diff` GraphQL Inspector-grade breaking-change detector with CI exit gate & `--json`, `--check` CI drift mode, `--cache` SHA-256 incremental writes, `--profile`, `--errors-only`, `--silent`, `overwrite: false`, lifecycle `hooks` with `--no-hooks`, strict path confinement, incremental dependency-graph `--watch`, and parallel `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` document extraction) for full-stack TypeScript backend & frontend (Vue, React, Node.js) monorepos.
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

Verified against the live upstream oracle (`@graphql-codegen/cli@8.0.0`, `@graphql-codegen/add@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/introspection@7.0.0`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `typescript@7.0.2`):

| Metric | Result |
|---|---|
| **Live-Oracle Parity** | **202/202 fixtures (100.0%)** — byte-for-byte exact match across `typescript`, `typescript-operations` (`@oneOf` input unions including multi-field, single-field, nested, `extend input @oneOf`, and introspection round-trip, `@defer` & `@stream` incremental delivery directives in operations & fragments, `enumsAsConst`, `allowEnumStringTypes`, `onlyEnums`, `addUnderscoreToArgsType`, `wrapFieldDefinitions`, `fieldWrapperValue`, `wrapEntireFieldDefinitions`, `entireFieldWrapperValue`, `skipDocumentsValidation` bool & granular `ignoreRules`, `enumType`, `extractAllFieldsToTypes`, `extractAllFieldsToTypesCompact`, `printFieldsOnNewLines`, `noExport`, `constEnums`, `numericEnums`, `enumsAsTypes`, `immutableTypes`, `declarationKind` string & granular object form, `nonOptionalTypename`, `skipTypeNameForRoot`, `strictScalars`, `defaultScalarType`, `maybeValue`/`inputMaybeValue`, `arrayInputCoercion`, `futureProofEnums`, `futureProofUnions`, granular `avoidOptionals`, `dedupeFragments`, `exportFragmentSpreadSubTypes`, `omitOperationSuffix`, `operationResultSuffix`, `dedupeOperationSuffix`, `inlineFragmentTypes: "combine" \| "inline" \| "mask"`, `mergeFragmentTypes`, `flattenGeneratedTypes`, `flattenGeneratedTypesIncludeFragments`, granular `namingConvention`, `useImplementingTypes`, `onlyOperationTypes`, `preResolveTypes`, JSDoc `*/` escaping + multiline + `@deprecated`, multi-interface diamond inheritance with covariant field return narrowing & aliased overlapping fragment spreads, mutually recursive inputs & `@include`/`@skip`), `typescript-resolvers` (CRUD, custom root `schema` / `extend schema` roots, `contextType` named/default, `rootValueType`, `customResolverFn`, `mappers` with `#Export` / `default as Alias` / generic models / interface & union mappers / insertion-order imports, `defaultMapper` + `mappers` + `enumsAsConst` + `immutableTypes` + `useIndexSignature` + `contextType` combined matrix, `addUnderscoreToArgsType`, `makeResolverTypeCallable`, `optionalResolveType`, `resolverTypeWrapperSignature`, `avoidOptionals` on resolvers, unions/interfaces `__resolveType`, subscriptions, Federation `__resolveReference`), `introspection` (`descriptions`, `directiveIsRepeatable`, `schemaDescription`, `specifiedByUrl`, `minify`, `federation` `removeFederation`, `@oneOf` `isOneOf`, plus bidirectional `SDL -> introspection JSON -> reload -> TS` byte-for-byte round-trip), `fragment-matcher` (`possibleTypes.json`/`.ts`/`.js`, `apolloClientVersion: 2 \| 3`, `useExplicitTyping`, `module: "commonjs" \| "es2015"`, `deterministic`), `schema-ast` (`includeDirectives`, `includeIntrospectionTypes`, `federation`), `typed-document-node` (`documentMode: "documentNodeImportFragments" \| "documentNode" \| "string" \| "external"`, `importDocumentNodeExternallyFrom`, `noExport`, `@defer`/`@stream`), `add` (`prepend` / `content` / `append` across multi-plugin pipelines), executable introspection queries (`__schema`/`__type`), Apollo Federation v2 multi-subgraph schemas (`@link`, repeatable `@key`, `resolvable: false`, interface `@key`, `@external`, `@requires`, `@provides`, `@shareable`, `@inaccessible`, `@override`, `@tag`, `_entities`/`_service`, automatic `federationSpec` injection & `removeFederation`), public-ecosystem schemas (GitHub GraphQL v4 Relay connections/unions, Shopify Storefront cart/checkout/metafields, Hasura-style aggregates/recursive `bool_exp`/subscriptions, Linear-style issues/workflows/comments/notifications, 135-type multi-framework enterprise mega-schema), Introspection JSON, live HTTP introspection, multi-file `extend` schemas, parallel `.ts`/`.tsx`/`.vue` extraction (including Vue 3 `<script setup lang="ts" generic="...">`, generic `gql<T>`/`graphql<T>` calls, `/* GraphQL */` + `as const` casts, nested non-GraphQL templates), `client-preset` (`fragmentMasking: false`, custom `unmaskFunctionName`, `gqlTagName`, `persistedDocuments` SHA-256/SHA-1 + `persisted-documents.json` + `replaceDocumentWithHash` + custom `hashPropertyName` + encounter-order `@defer` `deferredFields` + `@stream`, `documentMode: "string"`, `enumsAsTypes`, `enumType`, `useTypeImports`), `near-operation-file` (`folder` subfolders, custom `extension`, `importTypesNamespace`, `typesPrefix`/`typesSuffix` + `typescript-resolvers` + `typed-document-node`, `documentMode: "external"` + `importDocumentNodeExternallyFrom: "near-operation-file"`, cross-directory relative fragment imports, co-located `.ts`/`.tsx`/`.vue`), 4+ simultaneous multi-target `codegen.ts`/`codegen.mjs` configs, GraphQL spec validation errors, SHA-256 `--cache` no-op, deep-nesting DoS guard, plus `typescript-vue-apollo` & `typescript-react-apollo` |
| **TypeScript Strict Check (`tsc --noEmit --strict --target es2022`)** | **467/467 generated & consumer `.ts` files passed** (0 errors, including `enumsAsConst`, `allowEnumStringTypes`, `onlyEnums`, `addUnderscoreToArgsType`, `wrapFieldDefinitions`/`fieldWrapperValue`, `wrapEntireFieldDefinitions`/`entireFieldWrapperValue`, `skipDocumentsValidation`, `@defer`/`@stream` with `isFragmentReady` type narrowing, full `typescript-resolvers` advanced matrix, `@oneOf` input unions, custom root `extend schema`, diamond multi-interface covariance, `extractAllFieldsToTypes`, `printFieldsOnNewLines`, `documentMode: "external"`, `noExport`, GitHub GraphQL v4, Shopify Storefront, Hasura, Linear, Apollo Federation v2 4-subgraph resolvers, 135-type enterprise multi-framework mega-schema, bidirectional introspection round-trip outputs, 4-target pipelines, `fragment-matcher`, external scalar/enum/mapper imports, `typed-document-node`, `client-preset` persisted documents & custom unmask helpers, `near-operation-file` cross-directory fragment imports, Vue 3 `@vue/apollo-composable`, and React `@apollo/client` consumer inference tests) |
| **Memory & Panic Safety** | `#![forbid(unsafe_code)]`, zero `.unwrap()`/`.expect()` in library code, bounded recursion depth (`MAX_DEPTH` DoS guard) + non-recursive iterative template literal & generic-argument scanning, strict config/init/manifest path-confinement check against project root, safe hook opt-out (`--no-hooks`), deterministic output, **97/97 tests** (`PROPTEST_CASES=2000` fuzzed across SDL, operations, Pass 10 option matrix & APQ persisted-query manifest determinism, `skipDocumentsValidation`, schema breaking-change `diff` reflexivity & criticality invariants, `@oneOf` / `extractAllFieldsToTypes` / `printFieldsOnNewLines` / `documentMode: "external"`, `introspection` emit/round-trip/malformed JSON, `flattenGeneratedTypes`, spec validator, incremental watch graph, `schema-ast`, `typescript-resolvers`, `numericEnums`, JSDoc escaping, `fragment-matcher`, external mappers, `typed-document-node`, Vue/React Apollo plugins, SHA-256 cache, `.ts`/`.tsx`/`.vue` extractor, `init` & `manifest` CLI workflows, and end-to-end `npm/` CLI wrapper execution) |

### Stress Benchmarks (200-Type Commerce, 500-Type Backend Resolvers, 1,000-Type ERP, 500-File Vue/TS Monorepo, 2,000-Type Enterprise, & Incremental `--watch`)

| Benchmark | Workload | Mode | `@graphql-codegen/cli` (Node.js) | `graphql-codegen-rs` (Rust release) | Speedup |
|---|---|---|---:|---:|---:|
| **`90_stress_200_types`** | 200 types, 40 ops, 89 KB TS | In-process steady-state | 300.50 ms | **16.56 ms** (13.38 ms min) | **18.1x faster** |
| **`75_stress_resolvers_500_types`** | 500 types backend resolvers + `useIndexSignature`, 354 KB TS | In-process steady-state | 455.74 ms | **26.69 ms** (17.17 ms min) | **17.1x faster** |
| **`91_stress_1000_types`** | 1,000 types, 150 ops, 124 frags, 447 KB TS | In-process steady-state | 1,166.30 ms | **89.89 ms** (61.62 ms min) | **13.0x faster** |
| **`92_stress_500_vue_ts_files`** | 500 files (250 `.vue` + 250 `.ts`/`.tsx`), 156 KB TS | In-process steady-state (parallel) | 1,562.19 ms | **66.62 ms** (42.37 ms min) | **23.5x faster** |
| **`60_stress_2000_types_enterprise`** | 2,000 types, 250 ops, 249 frags, 868 KB TS | In-process steady-state | 900.36 ms | **81.39 ms** (73.40 ms min) | **11.1x faster** |
| **Incremental `--watch` (500 files)** | Edit 1 `.vue` file in 500-file `.vue`/`.ts` workspace (rebuilds 1/500 output) | Dependency-graph invalidation | — | **0.125 ms** (0.100 ms min) | **`< 5 ms` target (40x faster)** |

See [PARITY.md](./PARITY.md) for the full live auto-generated scoreboard across all 202 fixtures.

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

# Generate a deterministic Apollo/Relay APQ persisted-query manifest (hash -> canonical document JSON)
graphql-codegen-rs manifest codegen.yml -o persisted-queries.json --alg sha256
graphql-codegen-rs manifest codegen.ts -o persisted-queries.json --alg sha1

# Drop-in config file execution (codegen.ts / codegen.js / codegen.yml / codegen.json) with incremental cache
graphql-codegen-rs --config codegen.ts --cache

# Validate schemas and documents against the GraphQL spec with file:line:col span diagnostics
graphql-codegen-rs validate --config codegen.ts
graphql-codegen-rs validate --schema "schemas/**/*.graphql" --documents "src/**/*.{graphql,ts,tsx,vue}" --format json

# Detect BREAKING, DANGEROUS, and SAFE schema changes (exits 1 on breaking changes — CI gate!)
graphql-codegen-rs diff schema.old.graphql schema.new.graphql
graphql-codegen-rs diff prod-introspection.json "schemas/**/*.graphql" --json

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

- **Oracle:** Official `@graphql-codegen/cli`, `@graphql-codegen/add`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-resolvers`, `@graphql-codegen/fragment-matcher`, `@graphql-codegen/introspection`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/client-preset`, `@graphql-codegen/near-operation-file-preset`, `@vue/compiler-sfc`, and `tsc --noEmit --strict` (`oracle/run-oracle.mjs`)
- **Modes:**
  - `cargo run -p graphql_codegen-parity -- verify --strict` — runs the Rust engine against all 202 recorded golden fixtures in `parity/manifest.json`, regenerates `PARITY.md` and `parity/parity-report.json`.
  - `cargo run -p graphql_codegen-parity -- verify --strict --live-oracle` — runs upstream `@graphql-codegen/cli` live alongside Rust (including an in-process mock GraphQL HTTP server for live HTTP introspection), diffs every byte across all 202 fixtures, and runs `tsc --noEmit --strict` on all 467 Rust-generated & consumer `.ts` files.
  - `./scripts/verify-parity.sh` — full local & CI quality gate (`fmt`, `clippy -D warnings`, unit tests, `proptest` fuzzing, parity harness, release build).
  - `./scripts/bench.sh` — reproducible latency comparison against upstream `@graphql-codegen/cli` on `90_stress_200_types`, `75_stress_resolvers_500_types`, `91_stress_1000_types`, `92_stress_500_vue_ts_files`, `60_stress_2000_types_enterprise`, plus the 500-file incremental `--watch` single-file edit benchmark.

### Parity Matrix Status

- [x] GraphQL Schema Breaking-Change Detector (`diff <old> <new> [--json] [--fail-on-dangerous]`) classifying every SDL or Introspection JSON change into `BREAKING`, `DANGEROUS`, or `SAFE` (GraphQL Inspector semantics: removed/rekinded types, removed fields, covariant return-type widening, contravariant argument/input narrowing, required arg/input additions, removed enum/union/interface members, `@oneOf` toggles, default value changes, descriptions, `@deprecated`), CI exit code `1` on breaking changes, `0` on safe/dangerous
- [x] Full GraphQL Spec Validator (`validate` subcommand & pre-codegen checks) with exact `file:line:col` spans across `.graphql`, `.ts`, `.tsx`, and `.vue` SFC files (duplicate type/operation/fragment/field/argument/variable names, unknown type/field/fragment/argument references, cyclic fragment spreads `A -> B -> A`, invalid variable types, unused fragments & variables, JSON and text output)
- [x] SDL parsing, Apollo Federation v2 directives (`@link`, repeatable `@key`, `resolvable: false`, interface `@key`, `@external`, `@requires`, `@provides`, `@shareable`, `@inaccessible`, `@override`, `@tag`, `extend type`, `_entities`/`_service`, automatic `federationSpec` injection & `removeFederation`) & multi-file schema merging (`extend input`, `extend interface`, `extend enum`, `extend union`, `extend schema`, custom roots, descriptions, `@oneOf`)
- [x] `@graphql-codegen/introspection` byte-for-byte parity (`__schema`, `queryType`/`mutationType`/`subscriptionType`, `types`, `directives`, `descriptions`, `directiveIsRepeatable`, `schemaDescription`, `specifiedByUrl`, `minify`, `federation` `removeFederation`, plus bidirectional `SDL -> introspection JSON -> reload -> TS` round-trip) & live HTTP/HTTPS schema introspection (`--schema http(s)://...`, `--header`, config headers)
- [x] TypeScript base types generation (scalars mapping + external module imports `./scalars#Type`, `enumValues` custom string/int overrides & external imports, `declarationKind` `interface` vs `type` & granular object form, custom `maybeValue` / `inputMaybeValue`, `Maybe<T>`, `Exact<T>`, `InputMaybe<T>`, `enumsAsTypes`, `constEnums`, `numericEnums`, `enumsAsConst`, `allowEnumStringTypes`, `onlyEnums`, `addUnderscoreToArgsType`, `wrapFieldDefinitions`/`fieldWrapperValue`, `wrapEntireFieldDefinitions`/`entireFieldWrapperValue`, `futureProofEnums`, `futureProofUnions`, `useImplementingTypes`, `skipTypename`, `nonOptionalTypename`, `avoidOptionals` bool & granular object, `immutableTypes`, `strictScalars`, `defaultScalarType`, `onlyOperationTypes`, `typesPrefix`, `typesSuffix`, granular `namingConvention`, JSDoc `*/` escaping + multiline + `@deprecated`)
- [x] Backend `@graphql-codegen/typescript-resolvers` byte-for-byte parity (`ResolverTypeWrapper`, `ResolverWithResolve`, `Resolver`, `ResolverFn`, `SubscriptionSubscribeFn`, `SubscriptionResolveFn`, `SubscriptionObject`, `SubscriptionResolver`, `TypeResolveFn`, `IsTypeOfResolverFn`, `NextResolverFn`, `DirectiveResolverFn`, `ResolversTypes`, `ResolversParentTypes`, `ResolversUnionTypes`, `ResolversInterfaceTypes`, per-object `*Resolvers`, `QueryResolvers`, `MutationResolvers`, `SubscriptionResolvers`, scalar configs, directive resolvers, top-level `Resolvers<ContextType>`, external `contextType` named/default, `rootValueType`, `customResolverFn`, `makeResolverTypeCallable`, `optionalResolveType`, `resolverTypeWrapperSignature`, `avoidOptionals` on resolvers, DB model `mappers` with `#Export` / `default as Alias` / generic models / interface & union mappers / `defaultMapper` + `Omit<...>` substitution, `enumsAsConst` + `immutableTypes` + `useIndexSignature` + `addUnderscoreToArgsType` + `contextType` full matrix, and Apollo Federation `federation: true` `__resolveReference` + `FederationTypes` + `FederationReferenceTypes` + `ReferenceResolver`)
- [x] `@graphql-codegen/fragment-matcher` byte-for-byte parity (`possibleTypes.json`, `possibleTypes.ts` with `PossibleTypesResultData`, `possibleTypes.js` in `commonjs` and `es2015` module formats, Apollo Client v2/v3, `useExplicitTyping`, `deterministic`, `federation`)
- [x] `@graphql-codegen/schema-ast` byte-for-byte parity (merged SDL printing, `includeDirectives`, `includeIntrospectionTypes`, `federation`, `@deprecated`, `@specifiedBy`, `@oneOf`, output extension validation)
- [x] Operations & fragments codegen (Query/Mutation/Subscription variables + selection set types, nested & inline fragments, diamond multi-interface covariance & aliased overlapping fragments, `@include`/`@skip` conditional selections, `@defer` & `@stream` incremental delivery directives, `skipDocumentsValidation` bool & granular `{ ignoreRules, skipDuplicateValidation, skipValidationAgainstSchema }`, `enumType`, `extractAllFieldsToTypes`, `extractAllFieldsToTypesCompact`, `printFieldsOnNewLines`, `noExport`, `skipTypeNameForRoot`, `arrayInputCoercion`, `dedupeFragments`, `inlineFragmentTypes: "combine" | "inline" | "mask"`, `mergeFragmentTypes`, `flattenGeneratedTypes`, `flattenGeneratedTypesIncludeFragments`, `useTypeImports`, `omitOperationSuffix`, `operationResultSuffix`, `dedupeOperationSuffix`, `exportFragmentSpreadSubTypes`, `preResolveTypes` compatibility)
- [x] `@graphql-codegen/typed-document-node` byte-for-byte parity (optimized `graphql-js` AST JSON `TypedDocumentNode<TResult, TVariables>`, `TypedDocumentString`, `documentMode: "external"` & `importDocumentNodeExternallyFrom`, `addTypenameToSelectionSets`, `pureMagicComment`, `noExport`, custom variable prefix/suffix, topological `DepGraph` fragment ordering)
- [x] `typescript-vue-apollo` (Vue 3 `@vue/apollo-composable` `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`) & `typescript-react-apollo` (`@apollo/client` `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`) verified under `tsc --noEmit --strict`
- [x] `@graphql-codegen/add` plugin (`prepend`, `content`, `append` banners, string or array content)
- [x] Parallel `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` SFC GraphQL document extractor (`std::thread::scope`, `graphql(...)`, `graphql<T>(...)`, `graphql(/* GraphQL */ ...)`, `gql\`...\``, `gql<T>(...)`, `gql(...)`, `/* GraphQL */ \`...\`` with `as const` / `satisfies` parity, `#graphql`, Vue 3 `<script>` & `<script setup lang="ts" generic="...">` ordering + raw `</script>`, `graphql-tag-pluck`-compatible `${...}` interpolation erasure, nested non-GraphQL template literal scanning without false positives, non-recursive iterative scanning)
- [x] `client-preset` emitter (`graphql.ts`, `gql.ts`, `fragment-masking.ts`, `index.ts`, `persisted-documents.json` in both `DocumentNode` and `TypedDocumentString` modes, `fragmentMasking: false`, custom `unmaskFunctionName`, `gqlTagName`, `persistedDocuments` SHA-256/SHA-1 + `replaceDocumentWithHash` + `@defer`, `enumsAsTypes`, `useTypeImports`, plain `.graphql` `print(document)` keys, verified with consumer `tsc --noEmit --strict` inference tests)
- [x] `near-operation-file` preset emitter (sibling `<name><extension>`, `folder` subfolder e.g. `__generated__`, `importTypesNamespace`, cross-directory relative fragment imports under `combine` & `mask`, co-located `.graphql`/`.ts`/`.tsx`/`.vue` generation)
- [x] Config, CLI, incremental `--watch` dependency graph & npm wrapper (`init` workspace auto-discovery scaffolder for `codegen.yml`/`codegen.ts`, `manifest` deterministic Apollo/Relay APQ SHA-256/SHA-1 persisted-query manifest CLI, `codegen.ts` / `codegen.mjs` / `codegen.js` / `codegen.yml` / `codegen.json` with 4+ simultaneous targets, documents & schema globs + `!` exclusions, `overwrite: false`, `hooks.afterOneFileWrite` / `hooks.afterAllFileWrite` with `--no-hooks` opt-out, strict config/init/manifest path confinement with `--allow-unsafe-paths` opt-in, `--cache` SHA-256 incremental writes, incremental `--watch` dependency graph (`0.125 ms` single-file edit on 500-file workspace), `validate`, `diff`, `--check`, `--errors-only`, `--silent`, `--profile`, `npm/package.json` + end-to-end verified `npm/bin/graphql-codegen-rs.js`)
- [x] Validation gate: generated TypeScript passes `tsc --noEmit --strict` (`467/467`) and matches live upstream `@graphql-codegen/cli@8.0.0` byte-for-byte (`202/202`)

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
│   ├── manifest.json             # Registry of all 202 fixtures
│   └── fixtures/                 # Real GraphQL schemas, backend resolvers, fragment-matcher, schema-ast, Federation v2, typed-document-node, Vue/React Apollo, enterprise mega-schema, presets & golden outputs
├── scripts/
│   ├── verify-parity.sh          # Complete verification gate (used by CI & agents)
│   ├── bench.sh                  # Upstream vs Rust performance benchmark (200, 1,000, 2,000 types & 500 Vue/TS files)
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
