#![forbid(unsafe_code)]

use std::fs;
use std::path::PathBuf;
use std::process::Command;

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_npm_wrapper_{}_{}_{}",
        tag,
        std::process::id(),
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0)
    ));
    fs::create_dir_all(&p).expect("create temp dir");
    p
}

#[test]
fn npm_wrapper_invokes_compiled_binary_via_node_end_to_end() {
    let repo_root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .expect("resolve repo root");
    let wrapper = repo_root.join("npm/bin/graphql-codegen-rs.js");
    assert!(
        wrapper.exists(),
        "npm wrapper must exist at {}",
        wrapper.display()
    );
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");

    // 1. --version
    let ver = Command::new("node")
        .arg(&wrapper)
        .arg("--version")
        .env("GRAPHQL_CODEGEN_RS_BIN", bin)
        .output()
        .expect("invoke npm wrapper --version");
    assert!(
        ver.status.success(),
        "--version failed: {}",
        String::from_utf8_lossy(&ver.stderr)
    );
    let ver_out = String::from_utf8_lossy(&ver.stdout);
    assert!(
        ver_out.contains("graphql-codegen-rs"),
        "unexpected --version output: {ver_out}"
    );

    // 2. --help
    let help = Command::new("node")
        .arg(&wrapper)
        .arg("--help")
        .env("GRAPHQL_CODEGEN_RS_BIN", bin)
        .output()
        .expect("invoke npm wrapper --help");
    assert!(help.status.success(), "--help failed");
    let help_out = String::from_utf8_lossy(&help.stdout);
    assert!(
        help_out.contains("--check") && help_out.contains("--config"),
        "unexpected --help output: {help_out}"
    );

    // 3. Real multi-output config execution (`codegen.ts` + `codegen.mjs`) + `--check` pass & drift
    let dir = temp_dir("e2e");
    fs::write(
        dir.join("schema.graphql"),
        r#"
scalar DateTime @specifiedBy(url: "https://scalars.graphql.org/andimarek/date-time")
interface Node { id: ID! }
type User implements Node { id: ID! name: String! createdAt: DateTime! }
type Query { user(id: ID!): User }
"#,
    )
    .expect("write schema");
    fs::write(
        dir.join("ops.graphql"),
        "fragment UserSummary on User { id name }\nquery GetUser($id: ID!) { user(id: $id) { ...UserSummary createdAt } }\n",
    )
    .expect("write ops");
    fs::write(
        dir.join("models.ts"),
        "export interface UserModel { id: string; name: string; createdAt: string; }\n",
    )
    .expect("write models");
    let cfg_path = dir.join("codegen.ts");
    fs::write(
        &cfg_path,
        r#"
export default {
  schema: 'schema.graphql',
  documents: 'ops.graphql',
  generates: {
    'gen/schema.graphql': { plugins: ['schema-ast'] },
    'gen/introspection.json': { plugins: ['introspection'], config: { specifiedByUrl: true } },
    'gen/gql/': {
      preset: 'client',
      presetConfig: { persistedDocuments: { mode: 'replaceDocumentWithHash' } },
      config: { scalars: { DateTime: 'string' } },
    },
    'gen/resolvers.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
      config: { scalars: { DateTime: 'string' }, mappers: { User: '../models#UserModel' } },
    },
  },
};
"#,
    )
    .expect("write codegen.ts");

    let gen = Command::new("node")
        .arg(&wrapper)
        .arg("--config")
        .arg(&cfg_path)
        .env("GRAPHQL_CODEGEN_RS_BIN", bin)
        .output()
        .expect("invoke npm wrapper generate");
    assert!(
        gen.status.success(),
        "wrapper generate failed: {}",
        String::from_utf8_lossy(&gen.stderr)
    );
    assert!(dir.join("gen/schema.graphql").exists());
    assert!(dir.join("gen/introspection.json").exists());
    assert!(dir.join("gen/gql/graphql.ts").exists());
    assert!(dir.join("gen/gql/persisted-documents.json").exists());
    let resolvers_ts = fs::read_to_string(dir.join("gen/resolvers.ts")).expect("read resolvers.ts");
    assert!(resolvers_ts.contains("export type UserResolvers"));

    // --check passes when up to date
    let check_ok = Command::new("node")
        .arg(&wrapper)
        .arg("--config")
        .arg(&cfg_path)
        .arg("--check")
        .env("GRAPHQL_CODEGEN_RS_BIN", bin)
        .output()
        .expect("invoke npm wrapper --check ok");
    assert!(
        check_ok.status.success(),
        "wrapper --check should pass when fresh: {}",
        String::from_utf8_lossy(&check_ok.stderr)
    );

    // Introduce drift -> --check must exit non-zero
    fs::write(dir.join("gen/resolvers.ts"), "// drifted\n").expect("drift resolvers.ts");
    let check_drift = Command::new("node")
        .arg(&wrapper)
        .arg("--config")
        .arg(&cfg_path)
        .arg("--check")
        .env("GRAPHQL_CODEGEN_RS_BIN", bin)
        .output()
        .expect("invoke npm wrapper --check drift");
    assert!(
        !check_drift.status.success(),
        "wrapper --check must fail when drifted"
    );

    let _ = fs::remove_dir_all(&dir);
}
