#!/usr/bin/env bash
set -euo pipefail

cargo build --release -p graphql_codegen-cli
BIN="./target/release/graphql-codegen-rs"

echo "==> Benchmarking $BIN on stress fixtures + 1,000-file .tsx/.vue/.graphql monorepo (cold & warm-watch)"
START_NS=$(date +%s%N)
"$BIN" --version
cargo run --release -p graphql_codegen-parity -- bench
END_NS=$(date +%s%N)
ELAPSED_MS=$(( (END_NS - START_NS) / 1000000 ))
echo "Total harness bench elapsed: ${ELAPSED_MS} ms"
