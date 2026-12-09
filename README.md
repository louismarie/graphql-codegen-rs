# graphql-codegen-rs

> **Independent clean-room Rust reimplementation targeting compatibility with `@graphql-codegen/cli` (TypeScript/Node.js).**
> Not affiliated with or endorsed by the upstream project or trademark holders.

Drop-in Rust reimplementation of GraphQL Code Generator (`typescript`, `typescript-operations`, `client-preset`, `near-operation-file`, and `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` document extraction) for TypeScript, Vue, and React monorepos.
**Why:** Large TypeScript GraphQL monorepos spend seconds waiting on Node.js startup, schema parsing, AST traversal, and code emission on every schema edit.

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

Verified against the live upstream oracle (`@graphql-codegen/cli@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `@graphql-codegen/client-preset@7.0.1`, `@graphql-codegen/near-operation-file-preset@6.0.2`, `@vue/compiler-sfc@3.5.47`, `graphql@17.1.0`, `typescript@7.0.2`):

| Metric | Result |
|---|---|
| **Live-Oracle Parity** | **39/39 fixtures (100.0%)** — byte-for-byte exact match across `typescript`, `typescript-operations`, `.ts`/`.tsx`/`.vue` extraction, `client-preset`, and `near-operation-file` |
| **TypeScript Strict Check (`tsc --noEmit --strict --target es2022`)** | **85/85 generated & consumer `.ts` files passed** (0 errors, including `client-preset` consumer `graphql(...)` + `useFragment(...)` inference tests) |
| **Memory & Panic Safety** | `#![forbid(unsafe_code)]`, zero `.unwrap()`/`.expect()` in library code, deterministic `BTreeMap` output, `proptest` fuzzed (SDL, operations, `.ts`/`.tsx`/`.vue` extractor) |

### Stress Benchmarks (200-Type Commerce & 1,000-Type Enterprise ERP Schemas)

| Benchmark | Workload | Mode | `@graphql-codegen/cli` (Node.js) | `graphql-codegen-rs` (Rust release) | Speedup / RAM |
|---|---|---|---:|---:|---:|
| **`90_stress_200_types`** | 200 types, 40 ops, 89 KB TS | In-process steady-state | 128.90 ms | **7.43 ms** | **17.3x faster** |
| **`90_stress_200_types`** | 200 types, 40 ops, 89 KB TS | End-to-end CLI cold start | 1,076.7 ms / 173.3 MB RSS | **11.0 ms / 4.4 MB RSS** | **97.4x faster · 39.6x less RAM** |
| **`91_stress_1000_types`** | 1,000 types, 150 ops, 124 frags, 447 KB TS | In-process steady-state | 680.98 ms | **46.49 ms** | **14.6x faster** |
| **`91_stress_1000_types`** | 1,000 types, 150 ops, 124 frags, 447 KB TS | End-to-end CLI cold start | 1,651.2 ms / 268.0 MB RSS | **44.3 ms / 7.8 MB RSS** | **37.3x faster · 34.2x less RAM** |

See [PARITY.md](./PARITY.md) for the full live auto-generated scoreboard across all 39 fixtures.

---

## CLI Usage

```bash
# Generate schema base types (`typescript` plugin) with production options
graphql-codegen-rs generate \
  --schema schema.graphql \
  --output src/generated/types.ts \
  --enums-as-const \
  --immutable-types \
  --avoid-optionals \
  --strict-scalars \
  --scalar DateTime=string \
  --scalar JSON="Record<string, unknown>"

# Extract operations & fragments directly from .graphql, .ts, .tsx, and .vue files
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.graphql" \
  --documents "src/**/*.ts" \
  --documents "src/**/*.tsx" \
  --documents "src/**/*.vue" \
  --output src/generated/operations.ts \
  --dedupe-fragments \
  --scalar DateTime=string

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

# Drop-in config file execution (codegen.yml / codegen.yaml / codegen.json)
graphql-codegen-rs --config codegen.yml

# CI drift check (exits non-zero if generated files differ from disk, without writing)
graphql-codegen-rs --config codegen.yml --check
```

---

## Parity & Stability Verification Harness

Every feature in this repository is gated by a **differential parity harness** (`crates/graphql_codegen-parity`) and **property-based stability tests** (`proptest`):

- **Oracle:** Official `@graphql-codegen/cli`, `@graphql-codegen/typescript`, `@graphql-codegen/typescript-operations`, `@graphql-codegen/client-preset`, `@graphql-codegen/near-operation-file-preset`, `@vue/compiler-sfc`, and `tsc --noEmit --strict` (`oracle/run-oracle.mjs`)
- **Modes:**
  - `cargo run -p graphql_codegen-parity -- verify --strict` — runs the Rust engine against all 39 recorded golden fixtures in `parity/manifest.json`, regenerates `PARITY.md` and `parity/parity-report.json`.
  - `cargo run -p graphql_codegen-parity -- verify --strict --live-oracle` — runs upstream `@graphql-codegen/cli` live alongside Rust, diffs every byte across all 39 fixtures, and runs `tsc --noEmit --strict` on all 85 Rust-generated & consumer `.ts` files.
  - `./scripts/verify-parity.sh` — full local & CI quality gate (`fmt`, `clippy -D warnings`, unit tests, `proptest` fuzzing, parity harness, release build).
  - `./scripts/bench.sh` — reproducible latency comparison against upstream `@graphql-codegen/cli` on `90_stress_200_types` and `91_stress_1000_types`.

### Parity Matrix Status

- [x] SDL parsing (scalars, enums, input types, objects, interfaces, unions, extensions, custom roots, directives, descriptions)
- [x] TypeScript base types generation (scalars mapping, `Maybe<T>`, `Exact<T>`, `InputMaybe<T>`, `enumsAsTypes`, `constEnums`, `enumsAsConst`, `skipTypename`, `nonOptionalTypename`, `avoidOptionals` bool & granular object, `immutableTypes`, `strictScalars`, `defaultScalarType`)
- [x] Operations & fragments codegen (Query/Mutation/Subscription variables + selection set types, nested & inline fragments, aliases, `@include`/`@skip` conditional selections, `dedupeFragments`, `useTypeImports`)
- [x] `.ts`/`.tsx`/`.js`/`.jsx`/`.vue` SFC GraphQL document extractor (`graphql(...)`, `graphql(/* GraphQL */ ...)`, `gql\`...\``, `gql(...)`, `/* GraphQL */ \`...\``, Vue `<script>` & `<script setup>`, clean warnings on dynamic `${...}` interpolations)
- [x] `client-preset` emitter (`graphql.ts`, `gql.ts`, `fragment-masking.ts`, `index.ts` in both `DocumentNode` and `TypedDocumentString` modes, verified with consumer `tsc --noEmit --strict` inference tests)
- [x] `near-operation-file` preset emitter (sibling `<name>.generated.ts`, relative `import [type ]* as Types`, cross-file fragment spreads)
- [x] Config compatibility (`codegen.yml` / `codegen.json`, documents globs + `!` exclusions, CLI flags, `--check`, deterministic sorting)
- [x] Validation gate: generated TypeScript passes `tsc --noEmit --strict` (`85/85`) and matches live upstream `@graphql-codegen/cli` byte-for-byte (`39/39`, including 1,000-type enterprise ERP schema)

## Workspace Layout

```text
graphql-codegen-rs/
├── crates/
│   ├── graphql_codegen-core/     # Pure Rust engine (parser, extractor, plugins, presets) + proptest
│   ├── graphql_codegen-cli/      # Drop-in CLI binary (`graphql-codegen-rs`)
│   └── graphql_codegen-parity/   # Differential oracle runner, benchmarker, PARITY.md generator
├── oracle/
│   ├── package.json              # Pinned upstream @graphql-codegen/* + @vue/compiler-sfc + typescript
│   └── run-oracle.mjs            # Live oracle & tsc --noEmit --strict runner
├── parity/
│   ├── manifest.json             # Registry of all 39 fixtures
│   └── fixtures/                 # Real GraphQL schemas, .ts/.tsx/.vue docs, presets & golden outputs
├── scripts/
│   ├── verify-parity.sh          # Complete verification gate (used by CI & agents)
│   ├── bench.sh                  # Upstream vs Rust performance benchmark (200 & 1,000 types)
│   ├── gen-stress-fixture.mjs    # 200-type stress fixture generator
│   └── gen-stress-1000-fixture.mjs # 1,000-type enterprise ERP stress fixture generator
├── AGENTS.md                     # Rules & workflow for AI coding agents
├── PARITY.md                     # Auto-generated parity scoreboard & benchmark table
└── .github/workflows/ci.yml      # Automated CI gate (Rust + live Node/tsc oracle)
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
