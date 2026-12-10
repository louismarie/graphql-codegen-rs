#![forbid(unsafe_code)]

use serde_json::Value;
use std::collections::BTreeSet;
use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_compose_verify_{}_{}_{}",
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

fn env_flag_enabled(name: &str) -> bool {
    std::env::var(name).is_ok_and(|v| {
        matches!(
            v.trim().to_ascii_lowercase().as_str(),
            "1" | "true" | "yes" | "on"
        )
    })
}

fn resolve_oracle_tsc(repo_root: &Path) -> Option<PathBuf> {
    let tsc = repo_root.join("oracle/node_modules/.bin/tsc");
    if tsc.is_file() {
        Some(tsc)
    } else {
        None
    }
}

#[test]
fn cli_compose_merges_multi_subgraph_federation_v2_and_feeds_codegen() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let repo_root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .expect("repo root");
    let dir = temp_dir("compose_ok");
    fs::create_dir_all(dir.join("subgraphs")).expect("mkdir subgraphs");

    fs::write(
        dir.join("subgraphs/accounts.graphql"),
        r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key", "@shareable", "@inaccessible"])

scalar DateTime

type User @key(fields: "id") {
  id: ID!
  handle: String! @shareable
  createdAt: DateTime!
  ssnLast4: String! @inaccessible
}

type InternalComplianceNote @inaccessible {
  id: ID!
  body: String!
}

type Query {
  user(id: ID!): User
  _service: _Service!
}
"#,
    )
    .expect("write accounts");

    fs::write(
        dir.join("subgraphs/catalog.graphql"),
        r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key", "@shareable"])

type Product @key(fields: "sku") {
  sku: String!
  name: String! @shareable
  weightGrams: Int!
  basePriceCents: Int!
}

type Query {
  product(sku: String!): Product
}
"#,
    )
    .expect("write catalog");

    fs::write(
        dir.join("subgraphs/pricing.graphql"),
        r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key", "@external", "@requires", "@override", "@shareable"])

type Product @key(fields: "sku") {
  sku: String!
  name: String! @shareable
  weightGrams: Int! @external
  basePriceCents: Int! @override(from: "catalog")
  shippingCostCents: Int! @requires(fields: "weightGrams")
}
"#,
    )
    .expect("write pricing");

    fs::write(
        dir.join("subgraphs/reviews.graphql"),
        r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.5", import: ["@key", "@shareable", "@provides"])

type User @key(fields: "id") {
  id: ID!
  handle: String! @shareable
  reviews: [Review!]!
}

type Product @key(fields: "sku") {
  sku: String!
  name: String! @shareable
  reviews: [Review!]!
}

type Review @key(fields: "id") {
  id: ID!
  rating: Int!
  comment: String!
  author: User! @provides(fields: "handle")
  product: Product! @provides(fields: "name")
}

type Query {
  recentReviews(limit: Int = 5): [Review!]!
}
"#,
    )
    .expect("write reviews");

    // 1. Compose into public API SDL + JSON report
    let out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "compose",
            "subgraphs/accounts.graphql",
            "subgraphs/catalog.graphql",
            "subgraphs/pricing.graphql",
            "subgraphs/reviews.graphql",
            "--output",
            "composed-api.graphql",
            "--json",
        ])
        .output()
        .expect("run compose");
    assert!(
        out.status.success(),
        "compose failed: {}",
        String::from_utf8_lossy(&out.stderr)
    );
    let report: Value = serde_json::from_slice(&out.stdout).expect("parse compose json");
    assert_eq!(report["ok"], true);
    assert_eq!(report["summary"]["subgraphs"], 4);
    assert_eq!(report["summary"]["entities"], 3);
    assert_eq!(report["summary"]["inaccessible_stripped"], 2);
    assert_eq!(report["summary"]["errors"], 0);

    let api_sdl = fs::read_to_string(dir.join("composed-api.graphql")).expect("read api sdl");
    assert!(api_sdl.contains("type Product"));
    assert!(api_sdl.contains("shippingCostCents: Int!"));
    assert!(api_sdl.contains("basePriceCents: Int!"));
    assert!(api_sdl.contains("recentReviews(limit: Int = 5): [Review!]!"));
    assert!(!api_sdl.contains("ssnLast4"));
    assert!(!api_sdl.contains("InternalComplianceNote"));
    assert!(!api_sdl.contains("_service"));

    // 2. Compose in `--supergraph` mode
    let sg_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "compose",
            "subgraphs/*.graphql",
            "--supergraph",
            "--output",
            "supergraph.graphql",
        ])
        .output()
        .expect("run compose --supergraph");
    assert!(
        sg_out.status.success(),
        "compose --supergraph failed: {}",
        String::from_utf8_lossy(&sg_out.stderr)
    );
    let sg_sdl = fs::read_to_string(dir.join("supergraph.graphql")).expect("read supergraph");
    assert!(sg_sdl.contains("enum join__Graph"));
    assert!(sg_sdl.contains("@join__type(graph: CATALOG, key: \"sku\")"));
    assert!(sg_sdl.contains("override: \"catalog\""));
    assert!(sg_sdl.contains("requires: \"weightGrams\""));

    // 3. Feed composed public API schema into `graphql-codegen-rs generate`
    fs::write(
        dir.join("ops.graphql"),
        r#"
query ProductOverview($sku: String!, $limit: Int = 5) {
  product(sku: $sku) {
    sku
    name
    basePriceCents
    shippingCostCents
    reviews {
      id
      rating
      author {
        id
        handle
      }
    }
  }
  recentReviews(limit: $limit) {
    id
    rating
    comment
  }
}
"#,
    )
    .expect("write ops");

    let gen = Command::new(bin)
        .current_dir(&dir)
        .args([
            "generate",
            "--schema",
            "composed-api.graphql",
            "--documents",
            "ops.graphql",
            "--plugin",
            "typescript",
            "--plugin",
            "typescript-operations",
            "--plugin",
            "named-operations-object",
            "--scalar",
            "DateTime=string",
            "--output",
            "generated.ts",
        ])
        .output()
        .expect("run generate on composed schema");
    assert!(
        gen.status.success(),
        "generate on composed schema failed: {}",
        String::from_utf8_lossy(&gen.stderr)
    );
    let generated_ts = fs::read_to_string(dir.join("generated.ts")).expect("read generated.ts");
    assert!(generated_ts.contains("export type ProductOverviewQuery"));
    assert!(generated_ts.contains("shippingCostCents"));
    assert!(!generated_ts.contains("ssnLast4"));

    // 4. Strict tsc verification (guarded behind CI_LIVE_ORACLE for non-oracle Ubuntu CI!)
    let require_live_oracle =
        env_flag_enabled("CI_LIVE_ORACLE") || env_flag_enabled("REQUIRE_LIVE_ORACLE");
    if let Some(tsc_bin) = resolve_oracle_tsc(&repo_root) {
        let tsc = Command::new(&tsc_bin)
            .current_dir(&dir)
            .args([
                "--noEmit",
                "--strict",
                "--target",
                "es2022",
                "--module",
                "esnext",
                "--moduleResolution",
                "bundler",
                "generated.ts",
            ])
            .output()
            .expect("run tsc");
        assert!(
            tsc.status.success(),
            "tsc failed on composed schema codegen:\n{}\n{}",
            String::from_utf8_lossy(&tsc.stdout),
            String::from_utf8_lossy(&tsc.stderr)
        );
    } else if require_live_oracle {
        panic!("oracle/node_modules/.bin/tsc must exist when CI_LIVE_ORACLE is set");
    }

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_compose_emits_structured_json_and_sarif_on_conflicts_and_confines_paths() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("compose_conflicts");

    fs::write(
        dir.join("sub_a.graphql"),
        r#"
type Secret @inaccessible {
  code: String!
}

type Product @key(fields: "sku") {
  sku: String!
  title: String!
  price: Float! @shareable
  leaked: Secret
}
"#,
    )
    .expect("write sub_a");

    fs::write(
        dir.join("sub_b.graphql"),
        r#"
type Product @key(fields: "sku") {
  sku: String!
  title: String! @shareable
  price: Float @shareable
  orphan: String! @external
  broken: Int! @requires(fields: "doesNotExist")
  badOverride: String! @override(from: "missing-subgraph")
}
"#,
    )
    .expect("write sub_b");

    // 1. JSON diagnostics + non-zero exit code
    let json_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "compose",
            "alpha=sub_a.graphql",
            "beta=sub_b.graphql",
            "--json",
        ])
        .output()
        .expect("run compose --json");
    assert!(
        !json_out.status.success(),
        "conflicting compose must exit non-zero"
    );
    let report: Value = serde_json::from_slice(&json_out.stdout).expect("parse json");
    assert_eq!(report["ok"], false);
    let codes: BTreeSet<&str> = report["diagnostics"]
        .as_array()
        .expect("diagnostics array")
        .iter()
        .filter_map(|d| d["code"].as_str())
        .collect();
    assert!(codes.contains("NON_SHAREABLE_FIELD_CONFLICT"), "{codes:?}");
    assert!(codes.contains("FIELD_TYPE_MISMATCH"), "{codes:?}");
    assert!(codes.contains("EXTERNAL_MISSING_ON_BASE"), "{codes:?}");
    assert!(codes.contains("REQUIRES_UNKNOWN_FIELD"), "{codes:?}");
    assert!(codes.contains("OVERRIDE_UNKNOWN_SUBGRAPH"), "{codes:?}");
    assert!(codes.contains("REFERENCED_INACCESSIBLE"), "{codes:?}");

    // 2. SARIF 2.1.0 output
    let sarif_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "compose",
            "alpha=sub_a.graphql",
            "beta=sub_b.graphql",
            "--format",
            "sarif",
        ])
        .output()
        .expect("run compose --format sarif");
    assert!(!sarif_out.status.success());
    let sarif: Value = serde_json::from_slice(&sarif_out.stdout).expect("parse sarif");
    assert_eq!(sarif["version"], "2.1.0");
    assert_eq!(
        sarif["$schema"],
        "https://json.schemastore.org/sarif-2.1.0.json"
    );
    let run = &sarif["runs"][0];
    let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
    let results = run["results"].as_array().expect("results");
    assert!(results.len() >= 6);
    for r in results {
        let ridx = r["ruleIndex"].as_u64().expect("ruleIndex") as usize;
        assert_eq!(rules[ridx]["id"], r["ruleId"]);
        assert!(
            r["locations"][0]["physicalLocation"]["region"]["startLine"]
                .as_u64()
                .unwrap_or(0)
                >= 1
        );
    }

    // 3. Path confinement rejects escaping output paths
    let escape = Command::new(bin)
        .current_dir(&dir)
        .args(["compose", "sub_a.graphql", "--output", "../escape.graphql"])
        .output()
        .expect("run escape compose");
    assert!(!escape.status.success());

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_verify_query_allowlist_gate_end_to_end_with_manifest() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("verify_query");

    fs::write(
        dir.join("schema.graphql"),
        r#"
type Comment {
  id: ID!
  body: String!
}
type Post {
  id: ID!
  title: String!
  comments(first: Int = 5): [Comment!]!
}
type User {
  id: ID!
  name: String!
  posts(limit: Int = 10): [Post!]!
}
type Query {
  user(id: ID!): User
  health: String!
}
"#,
    )
    .expect("write schema");

    fs::write(
        dir.join("ops.graphql"),
        r#"
fragment PostSummary on Post {
  id
  title
}

query GetUserPosts($id: ID!) {
  user(id: $id) {
    id
    name
    posts(limit: 4) {
      ...PostSummary
      comments(first: 2) {
        id
        body
      }
    }
  }
}

query HealthCheck {
  health
}
"#,
    )
    .expect("write ops");

    // 1. Generate APQ manifest using `graphql-codegen-rs manifest`
    let m_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "manifest",
            "--schema",
            "schema.graphql",
            "--documents",
            "ops.graphql",
            "--output",
            "manifest.json",
        ])
        .output()
        .expect("run manifest");
    assert!(
        m_out.status.success(),
        "manifest failed: {}",
        String::from_utf8_lossy(&m_out.stderr)
    );
    let manifest: Value = serde_json::from_str(
        &fs::read_to_string(dir.join("manifest.json")).expect("read manifest"),
    )
    .expect("parse manifest");
    let manifest_obj = manifest.as_object().expect("manifest object");
    assert_eq!(manifest_obj.len(), 2);

    let health_hash = manifest_obj
        .iter()
        .find(|(_, v)| v.as_str().unwrap_or("").contains("HealthCheck"))
        .map(|(k, _)| k.clone())
        .expect("health hash");
    let user_posts_hash = manifest_obj
        .iter()
        .find(|(_, v)| v.as_str().unwrap_or("").contains("GetUserPosts"))
        .map(|(k, _)| k.clone())
        .expect("user posts hash");

    // 2. Incoming messy/commented GraphQL query via `--stdin` -> ALLOW (exit 0)
    let messy_incoming = r#"
# Client mobile query v2.1
fragment   PostSummary   on   Post {
  # summary fields
  id,
  title
}

query   GetUserPosts(  $id : ID!  ) {
  user( id: $id ) {
    id
    name
    posts( limit: 4 ) {
      ...PostSummary
      comments( first: 2 ) {
        id
        body
      }
    }
  }
}
"#;
    let mut child = Command::new(bin)
        .current_dir(&dir)
        .args([
            "verify-query",
            "--manifest",
            "manifest.json",
            "--schema",
            "schema.graphql",
            "--stdin",
            "--max-depth",
            "4",
            "--max-complexity",
            "60",
            "--json",
        ])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .expect("spawn verify-query stdin");
    if let Some(mut stdin) = child.stdin.take() {
        stdin
            .write_all(messy_incoming.as_bytes())
            .expect("write stdin");
    }
    let allow_out = child.wait_with_output().expect("wait verify-query");
    assert!(
        allow_out.status.success(),
        "expected ALLOW, got stderr: {}\nstdout: {}",
        String::from_utf8_lossy(&allow_out.stderr),
        String::from_utf8_lossy(&allow_out.stdout)
    );
    let allow_json: Value = serde_json::from_slice(&allow_out.stdout).expect("parse allow json");
    assert_eq!(allow_json["allowed"], true);
    assert_eq!(allow_json["verdict"], "ALLOW");
    assert_eq!(allow_json["in_allowlist"], true);
    assert_eq!(allow_json["matched_hash"], user_posts_hash);
    assert_eq!(allow_json["metrics"]["depth"], 4);
    // Complexity: user(1) + id(1) + name(1) + posts(1 + 4 * (id(1) + title(1) + comments(1 + 2*(1+1)=5) = 7) = 29) = 32
    assert_eq!(allow_json["metrics"]["complexity"], 32);

    // 3. Hash-only lookup (bare SHA-256 hex without `sha256:` prefix) -> ALLOW
    let bare_health_hash = health_hash.strip_prefix("sha256:").unwrap_or(&health_hash);
    let hash_ok = Command::new(bin)
        .current_dir(&dir)
        .args([
            "verify-query",
            "--manifest",
            "manifest.json",
            "--hash",
            bare_health_hash,
            "--json",
        ])
        .output()
        .expect("run verify-query --hash");
    assert!(hash_ok.status.success());
    let hash_json: Value = serde_json::from_slice(&hash_ok.stdout).expect("parse hash json");
    assert_eq!(hash_json["allowed"], true);
    assert_eq!(hash_json["matched_hash"], health_hash);

    // 4. Budget violation on allowlisted query (`--max-depth 3`, `--max-complexity 20`) -> DENY (exit 1)
    let budget_deny = Command::new(bin)
        .current_dir(&dir)
        .args([
            "verify-query",
            "--manifest",
            "manifest.json",
            "--hash",
            &user_posts_hash,
            "--max-depth",
            "3",
            "--max-complexity",
            "20",
            "--json",
        ])
        .output()
        .expect("run verify-query budget deny");
    assert!(
        !budget_deny.status.success(),
        "budget violation must exit 1"
    );
    let deny_json: Value = serde_json::from_slice(&budget_deny.stdout).expect("parse deny json");
    assert_eq!(deny_json["allowed"], false);
    assert_eq!(deny_json["verdict"], "DENY");
    assert_eq!(deny_json["in_allowlist"], true);
    let reason_codes: BTreeSet<&str> = deny_json["reasons"]
        .as_array()
        .expect("reasons")
        .iter()
        .filter_map(|r| r["code"].as_str())
        .collect();
    assert!(reason_codes.contains("MAX_DEPTH_EXCEEDED"));
    assert!(reason_codes.contains("MAX_COMPLEXITY_EXCEEDED"));

    // 5. Unlisted ad-hoc query -> DENY (exit 1)
    let unlisted = Command::new(bin)
        .current_dir(&dir)
        .args([
            "verify-query",
            "--manifest",
            "manifest.json",
            "--query",
            "query AdHoc { user(id: \"1\") { id } }",
            "--json",
        ])
        .output()
        .expect("run unlisted verify-query");
    assert!(!unlisted.status.success());
    let unlisted_json: Value = serde_json::from_slice(&unlisted.stdout).expect("parse json");
    assert_eq!(unlisted_json["allowed"], false);
    assert_eq!(unlisted_json["in_allowlist"], false);
    assert_eq!(
        unlisted_json["reasons"][0]["code"],
        "QUERY_NOT_IN_ALLOWLIST"
    );

    // 6. Paired hash + mismatched query -> DENY (`HASH_QUERY_MISMATCH`)
    let mismatch = Command::new(bin)
        .current_dir(&dir)
        .args([
            "verify-query",
            "--manifest",
            "manifest.json",
            "--hash",
            &health_hash,
            "--query",
            "query WrongOp { health user(id: \"1\") { id } }",
            "--json",
        ])
        .output()
        .expect("run mismatch verify-query");
    assert!(!mismatch.status.success());
    let mismatch_json: Value = serde_json::from_slice(&mismatch.stdout).expect("parse json");
    assert_eq!(mismatch_json["allowed"], false);
    let m_codes: BTreeSet<&str> = mismatch_json["reasons"]
        .as_array()
        .expect("reasons")
        .iter()
        .filter_map(|r| r["code"].as_str())
        .collect();
    assert!(m_codes.contains("HASH_QUERY_MISMATCH"));

    let _ = fs::remove_dir_all(&dir);
}
