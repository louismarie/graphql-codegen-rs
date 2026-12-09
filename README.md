    # graphql-codegen-rs

    > **Independent clean-room Rust reimplementation targeting compatibility with @graphql-codegen/cli (TypeScript/Node.js).**
    > Not affiliated with or endorsed by the upstream project or trademark holders.

    Drop-in Rust reimplementation of GraphQL Code Generator for TypeScript, Vue, and React monorepos.
    **Why:** Large TypeScript GraphQL monorepos spend 15-60s waiting on Node.js schema parsing, AST traversal, and code emission on every schema edit.

    ---

    ## Copy-Paste Prompt to Accelerate Development (Claude Code / Codex / Gemini CLI / Antigravity / Cursor)

    Paste this prompt directly into your coding agent after cloning the repo to implement the next highest-impact feature and prove 100% parity automatically:

    ```text
    Clone and work on https://github.com/louismarie/graphql-codegen-rs.

    1. Read AGENTS.md, PARITY.md, and parity/manifest.json first.
    2. Run `./scripts/verify-parity.sh` to see the current parity score, failing/unimplemented cases, and stability checks.
    3. Pick the highest-priority unimplemented parity category from PARITY.md (or add real edge-case fixtures recorded from the upstream oracle: `npx graphql-codegen --config codegen.yml`).
    4. Implement the missing behavior in pure, idiomatic Rust inside `crates/graphql_codegen-core` and wire it into `crates/graphql_codegen-cli`:
       - Zero `unsafe` code, zero `.unwrap()`/`.expect()` in library code, deterministic outputs.
       - Add unit tests, proptest fuzz/property tests, and differential parity cases proving exact behavioral equivalence.
    5. Run `./scripts/verify-parity.sh` (which runs `cargo fmt --check`, `cargo clippy --workspace --all-targets -- -D warnings`, `cargo test --workspace`, the differential parity harness, and updates `PARITY.md`).
    6. Do not mark the task done until every gate passes with zero regressions. Open a PR with the before/after PARITY.md diff and benchmark numbers (`./scripts/bench.sh`).
    ```

    ---

    ## Parity & Stability Verification Harness

    Every feature in this repository is gated by a **differential parity harness** (`crates/graphql_codegen-parity`) and **property-based stability tests** (`proptest`):

    - **Oracle:** Official `@graphql-codegen/cli` + `@graphql-codegen/typescript` + `@graphql-codegen/typescript-operations` + `@graphql-codegen/client-preset` + `tsc --noEmit` validation
    - **Modes:**
      - `cargo run -p graphql_codegen-parity -- verify` — runs the Rust engine against all recorded fixtures & invariants, regenerates `PARITY.md` and `parity/parity-report.json`.
      - `cargo run -p graphql_codegen-parity -- verify --live-oracle` — runs both the upstream oracle and the Rust binary side-by-side and diffs outputs/side-effects directly.
      - `./scripts/verify-parity.sh` — full local & CI quality gate (`fmt`, `clippy -D warnings`, unit tests, `proptest` fuzzing, parity harness).
      - `./scripts/bench.sh` — reproducible latency and peak-RSS comparison against upstream.

    ### Parity Matrix Targets

    - [ ] SDL parsing (scalars, enums, input types, objects, interfaces, unions, directives, descriptions)
- [ ] TypeScript base types generation (scalars mapping, Maybe<T>, Exact<T>, InputMaybe<T>, enums as const/union/enum)
- [ ] Operations & fragments codegen (Query/Mutation/Subscription variables + selection set types, inline fragments, aliases)
- [ ] Client preset & TypedDocumentNode output compatibility
- [ ] Config compatibility (codegen.ts / codegen.yml, documents globs, plugin options, deterministic sorting)
- [ ] Validation gate: generated TypeScript passes `tsc --noEmit` and matches upstream normalized AST

    See [PARITY.md](./PARITY.md) for the live auto-generated scoreboard.

    ## Workspace Layout

    ```text
    graphql-codegen-rs/
    ├── crates/
    │   ├── graphql_codegen-core/     # Pure Rust engine + unit tests + proptest fuzzing
    │   ├── graphql_codegen-cli/      # Drop-in CLI binary (`graphql-codegen-rs`)
    │   └── graphql_codegen-parity/   # Differential oracle runner, normalizers, PARITY.md generator
    ├── parity/
    │   ├── manifest.json          # Fixture registry, categories, tolerances
    │   └── fixtures/              # Real inputs & golden oracle outputs
    ├── scripts/
    │   ├── verify-parity.sh       # Complete verification gate (used by CI & agents)
    │   └── bench.sh               # Upstream vs Rust performance & RSS benchmark
    ├── AGENTS.md                  # Rules & workflow for AI coding agents
    ├── PARITY.md                  # Auto-generated parity scoreboard
    └── .github/workflows/ci.yml   # Automated CI gate
    ```

    ## Quickstart

    ```bash
    cargo test --workspace
    ./scripts/verify-parity.sh
    ```

    ## License

    [MIT](./LICENSE)
