# graphql-codegen-rs

> **Independent clean-room Rust reimplementation targeting compatibility with `@graphql-codegen/cli` (TypeScript/Node.js).**
> Not affiliated with or endorsed by the upstream project or trademark holders.

Drop-in Rust reimplementation of GraphQL Code Generator (`typescript` and `typescript-operations` plugins) for TypeScript, Vue, and React monorepos.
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

Verified against the live upstream oracle (`@graphql-codegen/cli@8.0.0`, `@graphql-codegen/typescript@7.0.1`, `@graphql-codegen/typescript-operations@7.0.4`, `graphql@17.1.0`, `typescript@7.0.2`):

| Metric | Result |
|---|---|
| **Live-Oracle Parity (`typescript` + `typescript-operations`)** | **23/23 fixtures (100.0%)** — byte-for-byte exact match on both `types.ts` and `operations.ts` |
| **TypeScript Strict Check (`tsc --noEmit --strict --target es2022`)** | **46/46 generated files passed** (0 errors) |
| **In-Process Steady-State (`90_stress_200_types`: 200 types, 40 ops, 89 KB TS)** | **20.53 ms** (Rust) vs **261.71 ms** (`@graphql-codegen/cli` Node.js) — **12.7x faster** (up to **15–16x** on an idle host) |
| **Small/Medium Schemas (22 fixtures)** | **0.09–0.26 ms** (Rust) vs **12–240 ms** (`@graphql-codegen/cli` Node.js) — **~50–250x faster** |
| **End-to-End CLI Cold Start (`90_stress_200_types`, `types.ts` + `operations.ts`)** | **~20 ms / 4.1 MB RSS** (Rust) vs **1.45 s / 189 MB RSS** (Node.js oracle) |
| **Memory & Panic Safety** | `#![forbid(unsafe_code)]`, zero `.unwrap()`/`.expect()` in library code, `proptest` fuzzed |

See [PARITY.md](./PARITY.md) for the full live auto-generated scoreboard across all 23 fixtures.

---

## CLI Usage

```bash
# Generate schema base types (`typescript` plugin)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --output src/generated/types.ts \
  --enums-as-types \
  --scalar DateTime=string \
  --scalar JSON="Record<string, unknown>"

# Generate operation & fragment types (`typescript-operations` plugin)
graphql-codegen-rs generate \
  --schema schema.graphql \
  --documents "src/**/*.graphql" \
  --output src/generated/operations.ts \
  --scalar DateTime=string

# Drop-in config file execution (codegen.yml / codegen.yaml / codegen.json)
graphql-codegen-rs --config codegen.yml

# CI drift check (exits non-zero if generated files differ from disk, without writing)
graphql-codegen-rs --config codegen.yml --check
```

---

## Parity & Stability Verification Harness

Every feature in this repository is gated by a **differential parity harness** (`crates/graphql_codegen-parity`) and **property-based stability tests** (`proptest`):

- **Oracle:** Official `@graphql-codegen/cli` + `@graphql-codegen/typescript` + `@graphql-codegen/typescript-operations` + `tsc --noEmit --strict` validation (`oracle/run-oracle.mjs`)
- **Modes:**
  - `cargo run -p graphql_codegen-parity -- verify --strict` — runs the Rust engine against all 23 recorded golden fixtures in `parity/manifest.json`, regenerates `PARITY.md` and `parity/parity-report.json`.
  - `cargo run -p graphql_codegen-parity -- verify --strict --live-oracle` — runs upstream `@graphql-codegen/cli` live alongside Rust, diffs every byte, and runs `tsc --noEmit --strict` on all 46 Rust-generated `.ts` files.
  - `./scripts/verify-parity.sh` — full local & CI quality gate (`fmt`, `clippy -D warnings`, unit tests, `proptest` fuzzing, parity harness, release build).
  - `./scripts/bench.sh` — reproducible latency comparison against upstream `@graphql-codegen/cli` on `90_stress_200_types`.

### Parity Matrix Status

- [x] SDL parsing (scalars, enums, input types, objects, interfaces, unions, extensions, custom roots, directives, descriptions)
- [x] TypeScript base types generation (scalars mapping, `Maybe<T>`, `Exact<T>`, `InputMaybe<T>`, enums as TS enum or string-literal union, `skipTypename`, `nonOptionalTypename`)
- [x] Operations & fragments codegen (Query/Mutation/Subscription variables + selection set types, nested & inline fragments, aliases, `@include`/`@skip` conditional selections)
- [ ] Client preset & `TypedDocumentNode` output compatibility
- [x] Config compatibility (`codegen.yml` / `codegen.json`, documents globs, CLI flags, `--check`, deterministic sorting)
- [x] Validation gate: generated TypeScript passes `tsc --noEmit --strict` (`46/46`) and matches live upstream `@graphql-codegen/cli` byte-for-byte (`23/23`)

## Workspace Layout

```text
graphql-codegen-rs/
├── crates/
│   ├── graphql_codegen-core/     # Pure Rust engine + unit tests + proptest fuzzing
│   ├── graphql_codegen-cli/      # Drop-in CLI binary (`graphql-codegen-rs`)
│   └── graphql_codegen-parity/   # Differential oracle runner, benchmarker, PARITY.md generator
├── oracle/
│   ├── package.json              # Pinned upstream @graphql-codegen/cli + typescript oracle
│   └── run-oracle.mjs            # Live oracle & tsc --noEmit --strict runner
├── parity/
│   ├── manifest.json             # Registry of all 23 fixtures
│   └── fixtures/                 # Real GraphQL schemas, operations, configs & golden outputs
├── scripts/
│   ├── verify-parity.sh          # Complete verification gate (used by CI & agents)
│   └── bench.sh                  # Upstream vs Rust performance benchmark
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
