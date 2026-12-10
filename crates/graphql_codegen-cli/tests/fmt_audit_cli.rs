#![forbid(unsafe_code)]

use std::fs;
use std::io::Write;
use std::path::PathBuf;
use std::process::{Command, Stdio};

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_fmt_audit_{}_{}_{}",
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
fn cli_fmt_formats_in_place_checks_drift_and_supports_stdin() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("fmt");

    let schema_path = dir.join("schema.graphql");
    let ops_path = dir.join("ops.graphql");
    fs::write(
        &schema_path,
        r#""""User account""" type   User @key(fields: "id") { "ID" id: ID!, name(upper: Boolean = false): String! @deprecated(reason: "Use displayName") } type Query { user(id: ID!): User }"#,
    )
    .expect("write messy schema");
    fs::write(
        &ops_path,
        r#"fragment   U  on  User { id, name } query  GetU($id:ID!){ user(id:$id){ ...U } }"#,
    )
    .expect("write messy ops");

    // 1. `--check` fails on unformatted files
    let check_fail = Command::new(bin)
        .current_dir(&dir)
        .args(["fmt", "--check", "schema.graphql", "ops.graphql"])
        .output()
        .expect("run fmt --check");
    assert!(
        !check_fail.status.success(),
        "fmt --check must exit non-zero on unformatted files"
    );
    let stderr = String::from_utf8_lossy(&check_fail.stderr);
    assert!(stderr.contains("schema.graphql") && stderr.contains("ops.graphql"));

    // 2. `fmt` formats in place
    let fmt_ok = Command::new(bin)
        .current_dir(&dir)
        .args(["fmt", "schema.graphql", "ops.graphql"])
        .output()
        .expect("run fmt");
    assert!(
        fmt_ok.status.success(),
        "fmt failed: {}",
        String::from_utf8_lossy(&fmt_ok.stderr)
    );
    let formatted_schema = fs::read_to_string(&schema_path).expect("read formatted schema");
    assert!(formatted_schema.contains("\"\"\"User account\"\"\""));
    assert!(formatted_schema.contains("@key(fields: \"id\")"));
    assert!(formatted_schema.contains("@deprecated(reason: \"Use displayName\")"));

    // 3. `--check` now passes with exit 0
    let check_pass = Command::new(bin)
        .current_dir(&dir)
        .args(["fmt", "--check"])
        .output()
        .expect("run fmt --check after formatting");
    assert!(
        check_pass.status.success(),
        "fmt --check should pass after formatting: {}",
        String::from_utf8_lossy(&check_pass.stderr)
    );

    // 4. `--stdin` formats piped input cleanly
    let mut child = Command::new(bin)
        .args(["fmt", "--stdin"])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()
        .expect("spawn fmt --stdin");
    if let Some(mut stdin) = child.stdin.take() {
        stdin
            .write_all(b"type  Query {  ping : String!  }")
            .expect("write stdin");
    }
    let out = child.wait_with_output().expect("wait stdin");
    assert!(out.status.success());
    assert_eq!(
        String::from_utf8_lossy(&out.stdout),
        "type Query {\n  ping: String!\n}\n"
    );

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_audit_reports_unused_fragments_deprecations_depth_and_unmapped_scalars_in_json() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("audit");

    fs::write(
        dir.join("schema.graphql"),
        r#"
scalar DateTime
scalar UnmappedMoney

type Node {
  id: ID!
  oldTitle: String @deprecated(reason: "Switch to title")
  title: String!
  createdAt: DateTime!
  amount: UnmappedMoney!
  parent: Node
}

type Query {
  node(id: ID!): Node
}
"#,
    )
    .expect("write schema");

    fs::write(
        dir.join("ops.ts"),
        r#"
import { gql } from 'graphql-tag';

export const UNUSED = gql`
  fragment OrphanFields on Node {
    id
    title
  }
`;

export const QUERY = gql`
  query DeepNode($id: ID!) {
    node(id: $id) {
      id
      oldTitle
      parent {
        parent {
          parent {
            id
          }
        }
      }
    }
  }
`;
"#,
    )
    .expect("write ops.ts");

    fs::write(
        dir.join("codegen.yml"),
        r#"
schema: schema.graphql
documents: ops.ts
generates:
  out.ts:
    plugins:
      - typescript
      - typescript-operations
    config:
      scalars:
        DateTime: string
"#,
    )
    .expect("write codegen.yml");

    // 1. JSON output mode
    let out = Command::new(bin)
        .current_dir(&dir)
        .args(["audit", "codegen.yml", "--max-depth", "3", "--json"])
        .output()
        .expect("run audit --json");
    assert!(
        out.status.success(),
        "audit --json failed: {}",
        String::from_utf8_lossy(&out.stderr)
    );
    let parsed: serde_json::Value =
        serde_json::from_slice(&out.stdout).expect("audit --json must emit valid JSON");
    assert_eq!(parsed["summary"]["unused_fragments"], 1);
    assert_eq!(parsed["summary"]["deprecated_usages"], 1);
    assert_eq!(parsed["summary"]["excessive_depth"], 1);
    assert_eq!(parsed["summary"]["unmapped_scalars"], 1);
    assert_eq!(parsed["summary"]["total"], 4);

    let findings = parsed["findings"].as_array().expect("findings array");
    let dep = findings
        .iter()
        .find(|f| f["rule"] == "DeprecatedFieldUsage")
        .expect("deprecated finding");
    assert_eq!(dep["reason"], "Switch to title");
    assert!(
        dep["location"]["file"]
            .as_str()
            .unwrap_or("")
            .ends_with("ops.ts"),
        "expected ops.ts location, got {:?}",
        dep["location"]["file"]
    );
    assert!(dep["location"]["line"].as_u64().unwrap_or(0) >= 12);

    // 2. `--strict` exits non-zero when findings exist
    let strict_out = Command::new(bin)
        .current_dir(&dir)
        .args(["audit", "codegen.yml", "--max-depth", "3", "--strict"])
        .output()
        .expect("run audit --strict");
    assert!(
        !strict_out.status.success(),
        "audit --strict must exit non-zero on findings"
    );
    let stdout = String::from_utf8_lossy(&strict_out.stdout);
    assert!(stdout.contains("DeprecatedFieldUsage"));
    assert!(stdout.contains("Switch to title"));
    assert!(stdout.contains("UnmappedCustomScalar"));
    assert!(stdout.contains("UnmappedMoney"));
    assert!(!stdout.contains("DateTime"));

    // 3. `--format sarif` emits valid OASIS SARIF 2.1.0 ready for GitHub Code Scanning / GitLab Security
    let sarif_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "audit",
            "codegen.yml",
            "--max-depth",
            "3",
            "--format",
            "sarif",
        ])
        .output()
        .expect("run audit --format sarif");
    assert!(
        sarif_out.status.success(),
        "audit --format sarif failed: {}",
        String::from_utf8_lossy(&sarif_out.stderr)
    );
    let sarif: serde_json::Value = serde_json::from_slice(&sarif_out.stdout)
        .expect("audit --format sarif must emit valid JSON");
    assert_eq!(
        sarif["$schema"],
        "https://json.schemastore.org/sarif-2.1.0.json"
    );
    assert_eq!(sarif["version"], "2.1.0");
    let run = &sarif["runs"][0];
    assert_eq!(run["tool"]["driver"]["name"], "graphql-codegen-rs");
    let rules = run["tool"]["driver"]["rules"]
        .as_array()
        .expect("sarif rules");
    assert_eq!(rules.len(), 4);
    let results = run["results"].as_array().expect("sarif results");
    assert_eq!(results.len(), 4);
    for r in results {
        let idx = r["ruleIndex"].as_u64().expect("ruleIndex") as usize;
        assert_eq!(rules[idx]["id"], r["ruleId"]);
        let phys = &r["locations"][0]["physicalLocation"];
        let uri = phys["artifactLocation"]["uri"].as_str().expect("uri");
        assert!(!uri.is_empty() && !uri.starts_with("./"));
        assert!(phys["region"]["startLine"].as_u64().unwrap_or(0) >= 1);
        assert!(phys["region"]["startColumn"].as_u64().unwrap_or(0) >= 1);
        assert!(r["partialFingerprints"]["primaryLocationLineHash"]
            .as_str()
            .is_some_and(|h| h.len() == 32));
    }
    let unmapped = results
        .iter()
        .find(|r| r["ruleId"] == "UnmappedCustomScalar")
        .expect("UnmappedCustomScalar result");
    assert_eq!(
        unmapped["locations"][0]["physicalLocation"]["artifactLocation"]["uri"],
        "schema.graphql"
    );
    assert_eq!(
        unmapped["locations"][0]["physicalLocation"]["region"]["startLine"],
        3
    );

    // 4. `--format sarif --strict` still exits non-zero when findings exist while printing SARIF
    let sarif_strict = Command::new(bin)
        .current_dir(&dir)
        .args([
            "audit",
            "codegen.yml",
            "--max-depth",
            "3",
            "--format",
            "sarif",
            "--strict",
        ])
        .output()
        .expect("run audit --format sarif --strict");
    assert!(!sarif_strict.status.success());
    let sarif_strict_json: serde_json::Value =
        serde_json::from_slice(&sarif_strict.stdout).expect("valid sarif under --strict");
    assert_eq!(sarif_strict_json["version"], "2.1.0");

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_diff_emits_valid_sarif_2_1_0_with_levels_and_sdl_locations() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("diff_sarif");

    fs::write(
        dir.join("old.graphql"),
        "enum Status {\n  ACTIVE\n  ARCHIVED\n}\ntype User {\n  id: ID!\n  email: String!\n  legacyCode: String\n}\ntype Query {\n  user(id: ID!): User\n}\n",
    )
    .expect("write old.graphql");
    fs::write(
        dir.join("new.graphql"),
        "enum Status {\n  ACTIVE\n  ARCHIVED\n  PENDING\n}\ntype User {\n  id: ID!\n  email: String\n  displayName: String\n}\ntype Query {\n  user(id: ID!): User\n}\n",
    )
    .expect("write new.graphql");

    let out = Command::new(bin)
        .current_dir(&dir)
        .args(["diff", "old.graphql", "new.graphql", "--format", "sarif"])
        .output()
        .expect("run diff --format sarif");
    assert!(
        !out.status.success(),
        "diff with breaking changes must exit non-zero"
    );

    let sarif: serde_json::Value =
        serde_json::from_slice(&out.stdout).expect("diff --format sarif must emit valid JSON");
    assert_eq!(
        sarif["$schema"],
        "https://json.schemastore.org/sarif-2.1.0.json"
    );
    assert_eq!(sarif["version"], "2.1.0");
    let run = &sarif["runs"][0];
    assert_eq!(run["tool"]["driver"]["name"], "graphql-codegen-rs");
    let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
    let results = run["results"].as_array().expect("results");
    assert!(
        results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_REMOVED" && r["level"] == "error"),
        "expected breaking FIELD_REMOVED error, got {results:?}"
    );
    assert!(
        results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_TYPE_CHANGED" && r["level"] == "error"),
        "expected breaking FIELD_TYPE_CHANGED error"
    );
    assert!(
        results
            .iter()
            .any(|r| r["ruleId"] == "ENUM_VALUE_ADDED" && r["level"] == "warning"),
        "expected dangerous ENUM_VALUE_ADDED warning"
    );
    assert!(
        results
            .iter()
            .any(|r| r["ruleId"] == "FIELD_ADDED" && r["level"] == "note"),
        "expected safe FIELD_ADDED note"
    );
    for r in results {
        let idx = r["ruleIndex"].as_u64().expect("ruleIndex") as usize;
        assert_eq!(rules[idx]["id"], r["ruleId"]);
        let phys = &r["locations"][0]["physicalLocation"];
        assert_eq!(phys["artifactLocation"]["uri"], "new.graphql");
        assert!(phys["region"]["startLine"].as_u64().unwrap_or(0) >= 1);
        assert!(phys["region"]["startColumn"].as_u64().unwrap_or(0) >= 1);
    }

    // Identical schema diff emits empty SARIF results and exits 0
    let clean = Command::new(bin)
        .current_dir(&dir)
        .args(["diff", "new.graphql", "new.graphql", "--format", "sarif"])
        .output()
        .expect("run identical diff --format sarif");
    assert!(clean.status.success());
    let clean_sarif: serde_json::Value =
        serde_json::from_slice(&clean.stdout).expect("valid empty sarif");
    assert_eq!(clean_sarif["version"], "2.1.0");
    assert_eq!(
        clean_sarif["runs"][0]["results"]
            .as_array()
            .expect("results")
            .len(),
        0
    );

    let _ = fs::remove_dir_all(&dir);
}
