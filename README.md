# graphql-codegen-rs

> **Independent clean-room Rust reimplementation targeting compatibility with `@graphql-codegen/cli` (TypeScript/Node.js).**
> Not affiliated with or endorsed by the upstream project or trademark holders.

Drop-in Rust reimplementation of GraphQL Code Generator (`typescript`, `typescript-operations`, `typescript-resolvers`, `fragment-matcher`, `schema-ast`, `typed-document-node`, `typescript-vue-apollo`, `typescript-react-apollo`, `add`, `client-preset`, `near-operation-file`, Apollo Federation v2 directives & `__resolveReference`, Introspection JSON & live HTTP introspection, multi-file `extend` schema merging, `codegen.yml`/`codegen.ts`/`codegen.js`, `--check` CI drift mode, `--cache` SHA-256 incremental writes, `--profile`, `--errors-only`, `--silent`, `overwrite: false`, lifecycle `hooks` with `--no-hooks`, strict path confinement, `--watch`, and parallel `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` document extraction) for full-stack TypeScript backend & frontend (Vue, React, Node.js) monorepos.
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

Verified against the live upstream oracle (`@graphql-codegen/cli@8.0.0`, `@graphql-codegen/add@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/typescript-resolvers@7.0.1`, `@graphql-codegen/fragment-matcher@8.0.0`, `@graphql-codegen/schema-ast@7.0.0`, `@graphql-codegen/typed-document-node@8.0.0`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `typescript@7.0.2`):

| Metric | Result |
|---|---|
| **Live-Oracle Parity** | **104/104 fixtures (100.0%)** — byte-for-byte exact match across `typescript`, `typescript-operations` (`nonOptionalTypename`, `skipTypeNameForRoot`, `strictScalars`, `defaultScalarType`, `maybeValue`/`inputMaybeValue`, `arrayInputCoercion`, `futureProofEnums`, `futureProofUnions`, granular `avoidOptionals`, `dedupeFragments`, `inlineFragmentTypes: "combine" \| "inline" \| "mask"`, `mergeFragmentTypes`, granular `namingConvention`, `useImplementingTypes`, `onlyOperationTypes`, `preResolveTypes`), `typescript-resolvers` (CRUD, `contextType`, `mappers`, unions/interfaces `__resolveType`, subscriptions, Federation `__resolveReference` + `useIndexSignature`), `fragment-matcher` (`possibleTypes.json`/`.ts`), `schema-ast` (`includeDirectives`, `includeIntrospectionTypes`, `federation`), `typed-document-node`, `add`, executable introspection queries (`__schema`/`__type`), Apollo Federation v2 subgraphs, enterprise graphs (135-type multi-framework Relay + `bool_exp`/`order_by`/`aggregate` mega-schema across `.graphql`/`.ts`/`.tsx`/`.vue`, Relay, Storefront Commerce, recursive Analytics BoolExp), Introspection JSON, live HTTP introspection, multi-file `extend` schemas, parallel `.ts`/`.tsx`/`.vue` extraction, `client-preset`, `near-operation-file`, SHA-256 `--cache` no-op, deep-nesting DoS guard, plus `typescript-vue-apollo` & `typescript-react-apollo` |
| **TypeScript Strict Check (`tsc --noEmit --strict --target es2022`)** | **221/221 generated & consumer `.ts` files passed** (0 errors, including the 135-type enterprise multi-framework mega-schema, backend resolver implementations, Federation `__resolveReference`, `fragment-matcher`, external scalar/enum imports, `typed-document-node`, `client-preset`, Vue 3 `@vue/apollo-composable`, and React `@apollo/client` consumer inference tests) |
| **Memory & Panic Safety** | `#![forbid(unsafe_code)]`, zero `.unwrap()`/`.expect()` in library code, bounded recursion depth (`MAX_DEPTH` DoS guard) + non-recursive template literal scanning, strict config path-confinement check against project root, safe hook opt-out (`--no-hooks`), deterministic `BTreeMap` output, `proptest` fuzzed (SDL, operations, `schema-ast`, `typescript-resolvers`, `fragment-matcher`, external mappers, `typed-document-node`, Vue/React Apollo plugins, SHA-256 cache, Introspection JSON, `.ts`/`.tsx`/`.vue` extractor) |

### Stress Benchmarks (200-Type Commerce, 500-Type Backend Resolvers, 1,000-Type ERP, 500-File Vue/TS Monorepo, & 2,000-Type Enterprise)

| Benchmark | Workload | Mode | `@graphql-codegen/cli` (Node.js) | `graphql-codegen-rs` (Rust release) | Speedup |
|---|---|---|---:|---:|---:|
| **`90_stress_200_types`** | 200 types, 40 ops, 89 KB TS | In-process steady-state | 166.66 ms | **11.42 ms** (10.52 ms min) | **14.6x faster** |
| **`75_stress_resolvers_500_types`** | 500 types backend resolvers + `useIndexSignature`, 354 KB TS | In-process steady-state | 195.77 ms | **13.45 ms** (13.25 ms min) | **14.6x faster** |
| **`91_stress_1000_types`** | 1,000 types, 150 ops, 124 frags, 447 KB TS | In-process steady-state | 369.73 ms | **43.07 ms** (34.75 ms min) | **8.6x faster** |
| **`92_stress_500_vue_ts_files`** | 500 files (250 `.vue` + 250 `.ts`/`.tsx`), 156 KB TS | In-process steady-state (parallel) | 1,108.00 ms | **20.93 ms** (16.67 ms min) | **52.9x faster** |
| **`60_stress_2000_types_enterprise`** | 2,000 types, 250 ops, 249 frags, 868 KB TS | In-process steady-state | 677.76 ms | **87.00 ms** (65.02 ms min) | **7.8x faster** |

See [PARITY.md](./PARITY.md) for the full live auto-generated scoreboard across all 104 fixtures.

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

# Drop-in config file execution (codegen.ts / codegen.js / codegen.yml / codegen.json) with incremental cache
graphql-codegen-rs --config codegen.ts --cache

# Watch mode — regenerates cleanly on schema/document/config edits with ms timing
graphql-codegen-rs --config codegen.ts --cache --watch

# Print merged GraphQL SDL (`schema-ast`)
graphql-codegen-rs generate \
  --schema "schemas/**/*.graphql" \
  --plugin schema-ast \
  --output src/generated/schema.graphql

# CI drift check (exits non-zero with exact drift report if generated files differ from disk, zero disk writes)
graphql-codegen-rs --config codegen.ts --check --errors-only

# Profile per-phase latency breakdown (load schema, scan documents, validate, generate, write, hooks)
graphql-codegen-rs --config codegen.ts --profile --no-hooks
```

---

## Parity & Stability Verification Harness

Every feature in this repository is gated by a **differential parity harness** (`crates/graphql_codegen-parity`) and **property-based stability tests** (`proptest`):

- **Oracle:** Official `@graphql-codegen/cli`, `@graphql-codegen/add`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/typescript-resolvers`, `@graphql-codegen/fragment-matcher`, `@graphql-codegen/schema-ast`, `@graphql-codegen/typed-document-node`, `@graphql-codegen/client-preset`, `@graphql-codegen/near-operation-file-preset`, `@vue/compiler-sfc`, and `tsc --noEmit --strict` (`oracle/run-oracle.mjs`)
- **Modes:**
  - `cargo run -p graphql_codegen-parity -- verify --strict` — runs the Rust engine against all 104 recorded golden fixtures in `parity/manifest.json`, regenerates `PARITY.md` and `parity/parity-report.json`.
  - `cargo run -p graphql_codegen-parity -- verify --strict --live-oracle` — runs upstream `@graphql-codegen/cli` live alongside Rust (including an in-process mock GraphQL HTTP server for live HTTP introspection), diffs every byte across all 104 fixtures, and runs `tsc --noEmit --strict` on all 221 Rust-generated & consumer `.ts` files.
  - `./scripts/verify-parity.sh` — full local & CI quality gate (`fmt`, `clippy -D warnings`, unit tests, `proptest` fuzzing, parity harness, release build).
  - `./scripts/bench.sh` — reproducible latency comparison against upstream `@graphql-codegen/cli` on `90_stress_200_types`, `75_stress_resolvers_500_types`, `91_stress_1000_types`, `92_stress_500_vue_ts_files`, and `60_stress_2000_types_enterprise`.

### Parity Matrix Status

- [x] SDL parsing, Apollo Federation v2 directives (`@link`, repeatable `@key`, `@external`, `@requires`, `@provides`, `@shareable`, `@inaccessible`, `@override`, `@tag`, `extend type`) & multi-file schema merging (`extend input`, `extend interface`, `extend enum`, `extend union`, `extend schema`, custom roots, descriptions, `@oneOf`)
- [x] Introspection JSON (`{"data": {"__schema": ...}}` & `{"__schema": ...}`) and live HTTP/HTTPS schema introspection (`--schema http(s)://...`, `--header`, config headers)
- [x] TypeScript base types generation (scalars mapping + external module imports `./scalars#Type`, `enumValues` custom string/int overrides & external imports, `declarationKind` `interface` vs `type`, custom `maybeValue` / `inputMaybeValue`, `Maybe<T>`, `Exact<T>`, `InputMaybe<T>`, `enumsAsTypes`, `constEnums`, `enumsAsConst`, `futureProofEnums`, `futureProofUnions`, `useImplementingTypes`, `skipTypename`, `nonOptionalTypename`, `avoidOptionals` bool & granular object, `immutableTypes`, `strictScalars`, `defaultScalarType`, `onlyOperationTypes`, `typesPrefix`, `typesSuffix`, granular `namingConvention`)
- [x] Backend `@graphql-codegen/typescript-resolvers` byte-for-byte parity (`ResolverTypeWrapper`, `ResolverWithResolve`, `Resolver`, `ResolverFn`, `SubscriptionSubscribeFn`, `SubscriptionResolveFn`, `SubscriptionObject`, `SubscriptionResolver`, `TypeResolveFn`, `IsTypeOfResolverFn`, `NextResolverFn`, `DirectiveResolverFn`, `ResolversTypes`, `ResolversParentTypes`, `ResolversUnionTypes`, `ResolversInterfaceTypes`, per-object `*Resolvers`, `QueryResolvers`, `MutationResolvers`, `SubscriptionResolvers`, scalar configs, directive resolvers, top-level `Resolvers<ContextType>`, external `contextType`, DB model `mappers` + `Omit<...>` substitution, `useIndexSignature`, and Apollo Federation `federation: true` `__resolveReference` + `FederationTypes` + `FederationReferenceTypes` + `ReferenceResolver`)
- [x] `@graphql-codegen/fragment-matcher` byte-for-byte parity (`possibleTypes.json`, `possibleTypes.ts` with `PossibleTypesResultData`, `.js`, Apollo Client v2/v3, `useExplicitTyping`, `deterministic`, `federation`)
- [x] `@graphql-codegen/schema-ast` byte-for-byte parity (merged SDL printing, `includeDirectives`, `includeIntrospectionTypes`, `federation`, `@deprecated`, `@specifiedBy`, `@oneOf`, output extension validation)
- [x] Operations & fragments codegen (Query/Mutation/Subscription variables + selection set types, nested & inline fragments, aliases, `@include`/`@skip` conditional selections, `skipTypeNameForRoot`, `arrayInputCoercion`, `dedupeFragments`, `inlineFragmentTypes: "combine" | "inline" | "mask"`, `mergeFragmentTypes`, `useTypeImports`, `omitOperationSuffix`, `operationResultSuffix`, `dedupeOperationSuffix`, `exportFragmentSpreadSubTypes`, `preResolveTypes` compatibility)
- [x] `@graphql-codegen/typed-document-node` byte-for-byte parity (optimized `graphql-js` AST JSON `TypedDocumentNode<TResult, TVariables>`, `TypedDocumentString`, `addTypenameToSelectionSets`, `pureMagicComment`, custom variable prefix/suffix, topological `DepGraph` fragment ordering)
- [x] `typescript-vue-apollo` (Vue 3 `@vue/apollo-composable` `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`) & `typescript-react-apollo` (`@apollo/client` `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`) verified under `tsc --noEmit --strict`
- [x] `@graphql-codegen/add` plugin (`prepend`, `content`, `append` banners, string or array content)
- [x] Parallel `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` SFC GraphQL document extractor (`std::thread::scope`, `graphql(...)`, `graphql(/* GraphQL */ ...)`, `gql\`...\``, `gql(...)`, `/* GraphQL */ \`...\``, `#graphql`, Vue `<script>` & `<script setup>` ordering + raw `</script>`, `graphql-tag-pluck`-compatible `${...}` interpolation erasure, non-recursive template literal scanning)
- [x] `client-preset` emitter (`graphql.ts`, `gql.ts`, `fragment-masking.ts`, `index.ts` in both `DocumentNode` and `TypedDocumentString` modes, plain `.graphql` `print(document)` keys, verified with consumer `tsc --noEmit --strict` inference tests)
- [x] `near-operation-file` preset emitter (sibling `<name>.generated.ts`, relative `import [type ]* as Types`, cross-file fragment spreads)
- [x] Config, CLI & npm wrapper (`codegen.ts` / `codegen.js` / `codegen.yml` / `codegen.json`, documents & schema globs + `!` exclusions, `overwrite: false`, `hooks.afterOneFileWrite` / `hooks.afterAllFileWrite` with `--no-hooks` opt-out, strict config path confinement with `--allow-unsafe-paths` opt-in, `--cache` SHA-256 incremental writes, `--watch`, `--check`, `--errors-only`, `--silent`, `--profile`, `npm/package.json` + `npm/bin/graphql-codegen-rs.js`)
- [x] Validation gate: generated TypeScript passes `tsc --noEmit --strict` (`221/221`) and matches live upstream `@graphql-codegen/cli@8.0.0` byte-for-byte (`104/104`)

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
│   ├── manifest.json             # Registry of all 104 fixtures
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
