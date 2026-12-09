#![forbid(unsafe_code)]

use clap::Parser;

#[derive(Debug, Parser)]
#[command(
    name = "graphql-codegen-rs",
    version,
    about = "Drop-in Rust reimplementation of GraphQL Code Generator for TypeScript, Vue, and React monorepos."
)]
struct Cli {
    /// Print target upstream compatibility info
    #[arg(long)]
    info: bool,
}

fn main() {
    let cli = Cli::parse();
    if cli.info {
        println!("graphql-codegen-rs targeting compatibility with @graphql-codegen/cli (TypeScript/Node.js)");
    } else {
        println!("graphql-codegen-rs v0.1.0 — run `cargo run -p graphql_codegen-parity -- verify` for the differential parity harness.");
    }
}
