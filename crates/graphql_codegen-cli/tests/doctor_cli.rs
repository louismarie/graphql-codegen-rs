#![forbid(unsafe_code)]

use serde_json::Value;
use std::collections::BTreeSet;
use std::fs;
use std::path::PathBuf;
use std::process::Command;

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_doctor_{}_{}_{}",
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
fn cli_doctor_detects_all_monorepo_pitfalls_in_json_and_text() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("monorepo_pitfalls");

    fs::create_dir_all(dir.join("packages/web")).expect("mkdir web");
    fs::create_dir_all(dir.join("packages/mobile")).expect("mkdir mobile");
    fs::create_dir_all(dir.join("packages/shared")).expect("mkdir shared");

    // Base tsconfig with `isolatedModules` + `verbatimModuleSyntax` inherited via `extends`.
    fs::write(
        dir.join("tsconfig.base.json"),
        r#"{
  // Shared monorepo compiler defaults
  "compilerOptions": {
    "strict": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true,
    "moduleResolution": "NodeNext",
  },
}
"#,
    )
    .expect("write tsconfig.base.json");

    fs::write(
        dir.join("tsconfig.json"),
        r#"{
  "extends": "./tsconfig.base",
  /* Child overrides */
  "compilerOptions": {
    "target": "ES2022",
  }
}
"#,
    )
    .expect("write tsconfig.json");

    fs::write(
        dir.join("schema.graphql"),
        r#"
scalar DateTime
scalar Money

enum OrderStatus {
  PENDING
  SETTLED
}

type Order {
  id: ID!
  status: OrderStatus!
  total: Money!
  createdAt: DateTime!
}

type Query {
  order(id: ID!): Order
}
"#,
    )
    .expect("write schema");

    // Package A & B: duplicate operation `GetOrder`, duplicate conflicting fragment `OrderSummary`,
    // plus cross-file circular fragment imports (`a.graphql` <-> `b.graphql`).
    fs::write(
        dir.join("packages/web/orders.graphql"),
        r#"
fragment OrderSummary on Order {
  id
  status
}

fragment WebOrderHeader on Order {
  id
  ...MobileOrderFooter
}

query GetOrder($id: ID!) {
  order(id: $id) {
    ...OrderSummary
    ...WebOrderHeader
  }
}
"#,
    )
    .expect("write web orders");

    fs::write(
        dir.join("packages/mobile/orders.graphql"),
        r#"
fragment OrderSummary on Order {
  id
  createdAt
}

fragment MobileOrderFooter on Order {
  status
  ...WebOrderHeader
}

query GetOrder($id: ID!) {
  order(id: $id) {
    ...OrderSummary
  }
}
"#,
    )
    .expect("write mobile orders");

    // codegen.ts with multiple pitfalls:
    // - missing `useTypeImports: true` under `verbatimModuleSyntax: true`
    // - `constEnums: true` under `isolatedModules: true`
    // - unmapped `Money` scalar & missing `strictScalars: true`
    // - unused dead target whose documents glob matches 0 files
    // - missing `importExtension` under `NodeNext`
    fs::write(
        dir.join("codegen.ts"),
        r#"import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'schema.graphql',
  documents: ['packages/**/*.graphql'],
  config: {
    scalars: {
      DateTime: 'string',
    },
  },
  generates: {
    'src/gql/': {
      preset: 'client',
      config: {
        constEnums: true,
      },
    },
    'src/dead-ops.ts': {
      documents: 'packages/does-not-exist/**/*.graphql',
      plugins: ['typescript-operations'],
    },
    'packages/': {
      preset: 'near-operation-file',
      presetConfig: {
        extension: '.generated.ts',
        baseTypesPath: 'missing-base-types.ts',
      },
      plugins: ['typescript-operations'],
    },
  },
};

export default config;
"#,
    )
    .expect("write codegen.ts");

    let out = Command::new(bin)
        .current_dir(&dir)
        .args(["doctor", "--json"])
        .output()
        .expect("run doctor --json");

    // Must exit non-zero because error-severity issues are present.
    assert!(
        !out.status.success(),
        "doctor should exit non-zero when error diagnostics exist"
    );

    let stdout = String::from_utf8_lossy(&out.stdout);
    let report: Value = serde_json::from_str(&stdout).expect("valid doctor JSON output");

    assert_eq!(report["targets_checked"].as_u64(), Some(3));
    assert_eq!(report["schemas_checked"].as_u64(), Some(1));
    assert_eq!(report["documents_checked"].as_u64(), Some(2));

    let codes: BTreeSet<String> = report["findings"]
        .as_array()
        .expect("findings array")
        .iter()
        .filter_map(|f| f["code"].as_str().map(str::to_string))
        .collect();

    for expected in [
        "DuplicateOperationName",
        "DuplicateFragmentName",
        "CircularFragmentSpread",
        "CircularFragmentImport",
        "VerbatimModuleSyntaxWithoutTypeImports",
        "ConstEnumsWithIsolatedModules",
        "UnmappedCustomScalar",
        "MissingStrictScalars",
        "UnusedOutputTarget",
        "MissingBaseTypesTarget",
        "MissingEsmImportExtension",
    ] {
        assert!(
            codes.contains(expected),
            "expected doctor finding `{expected}`, got: {codes:?}\nfull report: {stdout}"
        );
    }

    // Human-readable text output also includes actionable suggestions.
    let text_out = Command::new(bin)
        .current_dir(&dir)
        .args(["doctor"])
        .output()
        .expect("run doctor text");
    assert!(!text_out.status.success());
    let text_stdout = String::from_utf8_lossy(&text_out.stdout);
    assert!(text_stdout.contains("VerbatimModuleSyntaxWithoutTypeImports"));
    assert!(text_stdout.contains("Doctor summary:"));
    assert!(text_stdout.contains("fix:"));

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_doctor_passes_cleanly_on_healthy_workspace_and_checks_enums_as_types() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("healthy");

    fs::write(
        dir.join("tsconfig.json"),
        r#"{
  "compilerOptions": {
    "strict": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true
  }
}
"#,
    )
    .expect("write tsconfig");

    fs::write(
        dir.join("schema.graphql"),
        r#"
scalar DateTime
enum Role { ADMIN MEMBER }
type User { id: ID!, role: Role!, createdAt: DateTime! }
type Query { user(id: ID!): User }
"#,
    )
    .expect("write schema");

    fs::write(
        dir.join("ops.graphql"),
        "query GetUser($id: ID!) { user(id: $id) { id role createdAt } }\n",
    )
    .expect("write ops");

    // 1. Runtime enum (missing `enumsAsTypes: true`) under `isolatedModules: true` triggers warning.
    fs::write(
        dir.join("codegen.yml"),
        r#"schema: schema.graphql
documents: ops.graphql
config:
  useTypeImports: true
  strictScalars: true
  scalars:
    DateTime: string
generates:
  src/gql/:
    preset: client
"#,
    )
    .expect("write codegen.yml");

    let warn_run = Command::new(bin)
        .current_dir(&dir)
        .args(["doctor", "--json", "--strict"])
        .output()
        .expect("run doctor --strict");
    assert!(!warn_run.status.success(), "--strict must fail on warnings");
    let warn_json: Value = serde_json::from_slice(&warn_run.stdout).expect("parse warning json");
    assert_eq!(warn_json["summary"]["errors"].as_u64(), Some(0));
    assert!(warn_json["findings"]
        .as_array()
        .expect("findings")
        .iter()
        .any(|f| f["code"].as_str() == Some("EnumsAsTypesVsIsolatedModules")));

    // 2. Enabling `enumsAsTypes: true` yields a 100% clean workspace (exit 0 even with `--strict`).
    fs::write(
        dir.join("codegen.yml"),
        r#"schema: schema.graphql
documents: ops.graphql
config:
  useTypeImports: true
  enumsAsTypes: true
  strictScalars: true
  scalars:
    DateTime: string
generates:
  src/gql/:
    preset: client
"#,
    )
    .expect("write clean codegen.yml");

    let clean_run = Command::new(bin)
        .current_dir(&dir)
        .args(["doctor", "--json", "--strict"])
        .output()
        .expect("run clean doctor");
    assert!(
        clean_run.status.success(),
        "clean workspace should pass doctor --strict: {}",
        String::from_utf8_lossy(&clean_run.stdout)
    );
    let clean_json: Value = serde_json::from_slice(&clean_run.stdout).expect("parse clean json");
    assert_eq!(clean_json["summary"]["total"].as_u64(), Some(0));

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_generates_apollo_client_helpers_and_document_nodes_via_codegen_yml() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("new_plugins");

    fs::write(
        dir.join("schema.graphql"),
        r#"
interface Node { id: ID! }
type Book implements Node { id: ID!, title: String! }
type Query { book(id: ID!): Book }
"#,
    )
    .expect("write schema");

    fs::write(
        dir.join("ops.graphql"),
        r#"
fragment BookCard on Book { id title }
query GetBook($id: ID!) { book(id: $id) { ...BookCard } }
"#,
    )
    .expect("write ops");

    fs::write(
        dir.join("codegen.yml"),
        r#"schema: schema.graphql
documents: ops.graphql
generates:
  out/apollo-helpers.ts:
    plugins:
      - typescript-apollo-client-helpers
    config:
      useTypeImports: true
      requireKeyFields: true
      requirePoliciesForAllTypes: true
  out/document-nodes.ts:
    plugins:
      - typescript-document-nodes
    config:
      namePrefix: gql
      nameSuffix: Doc
      gqlImport: '@apollo/client#gql'
"#,
    )
    .expect("write codegen.yml");

    let out = Command::new(bin)
        .current_dir(&dir)
        .args(["generate", "--config", "codegen.yml"])
        .output()
        .expect("run generate");
    assert!(
        out.status.success(),
        "generate failed: {}",
        String::from_utf8_lossy(&out.stderr)
    );

    let helpers = fs::read_to_string(dir.join("out/apollo-helpers.ts")).expect("read helpers");
    assert!(helpers.contains("import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';"));
    assert!(
        helpers.contains("export type BookKeySpecifier = ('id' | 'title' | BookKeySpecifier)[];")
    );
    assert!(helpers.contains("\tBook: Omit<TypePolicy, \"fields\" | \"keyFields\">"));
    assert!(helpers.contains("\tQuery?: Omit<TypePolicy, \"fields\" | \"keyFields\">"));
    assert!(
        helpers.contains("export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;")
    );

    let doc_nodes =
        fs::read_to_string(dir.join("out/document-nodes.ts")).expect("read document-nodes");
    assert!(doc_nodes.contains("import { gql } from '@apollo/client';"));
    assert!(doc_nodes.contains("export const BookCard = gql`"));
    assert!(doc_nodes.contains("export const GqlGetBookDoc = gql`"));
    assert!(doc_nodes.contains("${BookCard}"));

    let _ = fs::remove_dir_all(&dir);
}
