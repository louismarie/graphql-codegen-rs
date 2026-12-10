#![forbid(unsafe_code)]

use serde_json::Value;
use std::collections::BTreeSet;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_cost_migrate_{}_{}_{}",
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
fn cli_cost_honors_cost_list_size_worst_branch_and_blocks_alias_bombing_with_sarif() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let repo_root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .expect("repo root");
    let dir = temp_dir("cost_cli");
    fs::create_dir_all(dir.join("src")).expect("mkdir src");

    fs::write(
        dir.join("schema.graphql"),
        r#"
directive @cost(weight: String!) on ARGUMENT_DEFINITION | ENUM | FIELD_DEFINITION | INPUT_FIELD_DEFINITION | OBJECT | SCALAR
directive @listSize(
  assumedSize: Int
  slicingArguments: [String!]
  sizedFields: [String!]
  requireOneSlicingArgument: Boolean = true
  slicingArgumentDefaultValue: Int
) on FIELD_DEFINITION

type PageInfo {
  hasNextPage: Boolean!
  endCursor: String
}

type Product {
  id: ID!
  sku: String!
  name: String!
  reviews(limit: Int): [Review!]! @cost(weight: "2") @listSize(assumedSize: 25, slicingArguments: ["limit"])
}

type Review {
  id: ID!
  rating: Int!
  comment: String!
}

type ProductEdge {
  cursor: String!
  node: Product!
}

type ProductConnection {
  totalCount: Int!
  pageInfo: PageInfo!
  edges: [ProductEdge!]!
  nodes: [Product!]!
}

type QuickSummary {
  id: ID!
  title: String!
}

type DeepAuditLog @cost(weight: "15") {
  id: ID!
  entries(first: Int): [Review!]! @listSize(assumedSize: 40, slicingArguments: ["first"])
}

union SearchHit = QuickSummary | DeepAuditLog

type Query {
  products(first: Int, last: Int): ProductConnection!
    @cost(weight: "4")
    @listSize(assumedSize: 50, slicingArguments: ["first", "last"], sizedFields: ["edges", "nodes"])
  search(query: String!, limit: Int): [SearchHit!]!
    @listSize(assumedSize: 10, slicingArguments: ["limit"])
}
"#,
    )
    .expect("write schema");

    // 1. Healthy Relay + polymorphic query embedded in a TSX file
    fs::write(
        dir.join("src/Catalog.tsx"),
        r#"
import { gql } from '@apollo/client';

export const LIST_PRODUCTS = gql`
  query ListProducts {
    products(first: 5) {
      totalCount
      pageInfo {
        hasNextPage
      }
      edges {
        cursor
        node {
          id
          sku
          name
        }
      }
    }
  }
`;

export const SEARCH_HITS = gql`
  query SearchCatalog($q: String!) {
    search(query: $q, limit: 2) {
      __typename
      ... on QuickSummary {
        id
        title
      }
      ... on DeepAuditLog {
        id
        entries(first: 3) {
          id
          rating
        }
      }
    }
  }
`;
"#,
    )
    .expect("write Catalog.tsx");

    // Run `cost --json` with generous budget -> exits 0
    let ok_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "cost",
            "--schema",
            "schema.graphql",
            "--documents",
            "src/**/*.tsx",
            "--max-cost",
            "200",
            "--max-depth",
            "8",
            "--max-aliases",
            "10",
            "--json",
        ])
        .output()
        .expect("run cost ok");
    assert!(
        ok_out.status.success(),
        "expected healthy workspace to pass cost gate: {}",
        String::from_utf8_lossy(&ok_out.stderr)
    );
    let ok_json: Value = serde_json::from_slice(&ok_out.stdout).expect("parse cost json");
    assert_eq!(ok_json["ok"], true);
    assert_eq!(ok_json["summary"]["totalOperations"], 2);

    let ops = ok_json["operations"].as_array().expect("operations");
    let list_products = ops
        .iter()
        .find(|o| o["operationName"] == "ListProducts")
        .expect("ListProducts");
    // products(@cost 4) + totalCount(1) + pageInfo(1 + 1) + edges(1 + 5*(cursor(1) + node(1 + id(1)+sku(1)+name(1))))
    // = 4 + 1 + 2 + (1 + 5 * 5) = 33
    assert_eq!(list_products["cost"], 33);

    let search_hits = ops
        .iter()
        .find(|o| o["operationName"] == "SearchCatalog")
        .expect("SearchCatalog");
    // search(1) + 2 * worst_branch(DeepAuditLog: type @cost(15) + id(1) + entries(1 + 3*(id(1)+rating(1)) = 7) = 23) = 1 + 46 = 47
    assert_eq!(search_hits["cost"], 47);

    // 2. Add an alias-bombing DoS query and verify non-zero exit + SARIF 2.1.0 output!
    let mut alias_bomb = String::from("query AliasBomb($n: Int) {\n");
    for i in 0..12 {
        alias_bomb.push_str(&format!(
            "  a{i}: products(first: $n) {{ edges {{ node {{ id reviews {{ id comment }} }} }} }}\n"
        ));
    }
    alias_bomb.push_str("}\n");
    fs::write(dir.join("src/bomb.graphql"), alias_bomb).expect("write bomb");

    let sarif_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "cost",
            "--schema",
            "schema.graphql",
            "--documents",
            "src/**/*.{tsx,graphql}",
            "--max-cost",
            "100",
            "--max-depth",
            "4",
            "--max-aliases",
            "5",
            "--format",
            "sarif",
        ])
        .output()
        .expect("run cost --format sarif");
    assert!(
        !sarif_out.status.success(),
        "alias-bombing query must fail CI cost gate"
    );
    let sarif: Value = serde_json::from_slice(&sarif_out.stdout).expect("parse cost sarif");
    assert_eq!(sarif["version"], "2.1.0");
    assert_eq!(
        sarif["$schema"],
        "https://json.schemastore.org/sarif-2.1.0.json"
    );
    let run = &sarif["runs"][0];
    let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
    let results = run["results"].as_array().expect("results");
    let rule_ids: BTreeSet<&str> = results
        .iter()
        .filter_map(|r| r["ruleId"].as_str())
        .collect();
    assert!(rule_ids.contains("MaxCostExceeded"), "{rule_ids:?}");
    assert!(rule_ids.contains("MaxDepthExceeded"), "{rule_ids:?}");
    assert!(rule_ids.contains("MaxAliasesExceeded"), "{rule_ids:?}");
    for r in results {
        let idx = r["ruleIndex"].as_u64().expect("ruleIndex") as usize;
        assert_eq!(rules[idx]["id"], r["ruleId"]);
        assert!(
            r["locations"][0]["physicalLocation"]["region"]["startLine"]
                .as_u64()
                .unwrap_or(0)
                >= 1
        );
    }

    // 3. Also verify codegen succeeds cleanly on the @cost/@listSize schema and passes strict tsc (guarded behind CI_LIVE_ORACLE)
    let gen = Command::new(bin)
        .current_dir(&dir)
        .args([
            "generate",
            "--schema",
            "schema.graphql",
            "--documents",
            "src/Catalog.tsx",
            "--plugin",
            "typescript",
            "--plugin",
            "typescript-operations",
            "--output",
            "generated.ts",
        ])
        .output()
        .expect("run generate on cost schema");
    assert!(
        gen.status.success(),
        "generate failed: {}",
        String::from_utf8_lossy(&gen.stderr)
    );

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
            "tsc failed on @cost/@listSize generated.ts:\n{}\n{}",
            String::from_utf8_lossy(&tsc.stdout),
            String::from_utf8_lossy(&tsc.stderr)
        );
    } else if require_live_oracle {
        panic!("oracle/node_modules/.bin/tsc must exist when CI_LIVE_ORACLE is set");
    }

    // 4. Path confinement rejects escaping output paths
    let escape = Command::new(bin)
        .current_dir(&dir)
        .args([
            "cost",
            "--schema",
            "schema.graphql",
            "--documents",
            "src/Catalog.tsx",
            "--output",
            "../escaped-cost.json",
            "--json",
        ])
        .output()
        .expect("run cost path escape");
    assert!(!escape.status.success());

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn cli_migrate_plan_emits_phased_plan_json_markdown_sarif_and_ci_gates() {
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");
    let dir = temp_dir("migrate_plan_cli");
    fs::create_dir_all(dir.join("src/components")).expect("mkdir src/components");

    fs::write(
        dir.join("old.graphql"),
        r#"
enum PlanTier {
  FREE
  PRO
  LEGACY_ENTERPRISE
}

input UpdateProfileInput {
  bio: String
  websiteUrl: String
}

type Account {
  id: ID!
  legacyHandle: String!
  tier: PlanTier!
}

type Query {
  account(id: ID!, includeArchived: Boolean = false): Account
}

type Mutation {
  updateProfile(input: UpdateProfileInput!): Account!
}
"#,
    )
    .expect("write old.graphql");

    fs::write(
        dir.join("new.graphql"),
        r#"
enum PlanTier {
  FREE
  PRO
  SCALE
}

input UpdateProfileInput {
  bio: String
  handle: String!
}

type Account {
  id: ID!
  username: String!
  tier: PlanTier!
}

type Query {
  account(id: ID!, orgId: ID!): Account
}

type Mutation {
  updateProfile(input: UpdateProfileInput!): Account!
}
"#,
    )
    .expect("write new.graphql");

    fs::write(
        dir.join("src/fragments.graphql"),
        "fragment AccountCore on Account {\n  id\n  legacyHandle\n  tier\n}\n",
    )
    .expect("write fragments");

    fs::write(
        dir.join("src/components/AccountCard.vue"),
        r#"<script setup lang="ts">
import { gql } from 'graphql-tag';

const ACCOUNT_QUERY = gql`
  query GetAccount($id: ID!) {
    account(id: $id, includeArchived: true) {
      ...AccountCore
    }
  }
`;

const UPDATE_PROFILE = gql`
  mutation SaveProfile($input: UpdateProfileInput!) {
    updateProfile(input: $input) {
      id
    }
  }
`;
</script>
<template><div /></template>
"#,
    )
    .expect("write AccountCard.vue");

    // 1. JSON output (default exit 0 as planner)
    let json_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "migrate-plan",
            "old.graphql",
            "new.graphql",
            "--documents",
            "src/**/*.{graphql,vue}",
            "--json",
        ])
        .output()
        .expect("run migrate-plan --json");
    assert!(
        json_out.status.success(),
        "migrate-plan failed: {}",
        String::from_utf8_lossy(&json_out.stderr)
    );
    let plan: Value = serde_json::from_slice(&json_out.stdout).expect("parse plan json");
    assert_eq!(plan["summary"]["zeroDowntimeSafeDirectDeploy"], false);
    assert!(plan["summary"]["breakingChanges"].as_u64().unwrap_or(0) >= 4);
    assert!(plan["summary"]["affectedOperations"].as_u64().unwrap_or(0) >= 2);
    let phases = plan["phases"].as_array().expect("phases");
    assert_eq!(phases.len(), 4);
    assert_eq!(phases[0]["phase"], "EXPAND");
    assert_eq!(phases[1]["phase"], "DUAL_SUPPORT");
    assert_eq!(phases[2]["phase"], "DEPRECATE");
    assert_eq!(phases[3]["phase"], "CONTRACT");

    // Verify exact mapping of Account.legacyHandle removal -> GetAccount via AccountCore at src/fragments.graphql:3
    let impacts = plan["impacts"].as_array().expect("impacts");
    let legacy_impact = impacts
        .iter()
        .find(|i| i["change"]["path"] == "Account.legacyHandle")
        .expect("Account.legacyHandle impact");
    let ops = legacy_impact["affectedOperations"]
        .as_array()
        .expect("affectedOperations");
    assert_eq!(ops.len(), 1);
    assert_eq!(ops[0]["operationName"], "GetAccount");
    assert_eq!(ops[0]["location"]["file"], "src/fragments.graphql");
    assert_eq!(ops[0]["location"]["line"], 3);
    assert_eq!(ops[0]["viaFragment"], "AccountCore");
    assert!(legacy_impact["recommendedAction"]
        .as_str()
        .unwrap_or("")
        .contains("username"));

    // 2. Markdown output written to file
    let md_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "migrate-plan",
            "old.graphql",
            "new.graphql",
            "--documents",
            "src/**/*.{graphql,vue}",
            "--format",
            "markdown",
            "--output",
            "MIGRATION.md",
        ])
        .output()
        .expect("run migrate-plan --format markdown");
    assert!(md_out.status.success());
    let md_body = fs::read_to_string(dir.join("MIGRATION.md")).expect("read MIGRATION.md");
    assert!(md_body.contains("## Phase 1: EXPAND"));
    assert!(md_body.contains("## Phase 2: DUAL-SUPPORT"));
    assert!(md_body.contains("## Phase 3: DEPRECATE"));
    assert!(md_body.contains("## Phase 4: CONTRACT"));
    assert!(md_body.contains("GetAccount"));
    assert!(md_body.contains("src/fragments.graphql:3:"));

    // 3. SARIF 2.1.0 + `--fail-on-impact` CI gate (must exit non-zero because workspace clients are hit!)
    let sarif_out = Command::new(bin)
        .current_dir(&dir)
        .args([
            "migrate-plan",
            "old.graphql",
            "new.graphql",
            "--documents",
            "src/**/*.{graphql,vue}",
            "--format",
            "sarif",
            "--fail-on-impact",
        ])
        .output()
        .expect("run migrate-plan --format sarif --fail-on-impact");
    assert!(
        !sarif_out.status.success(),
        "--fail-on-impact must fail when client operations are impacted"
    );
    let sarif: Value = serde_json::from_slice(&sarif_out.stdout).expect("parse sarif");
    assert_eq!(sarif["version"], "2.1.0");
    let run = &sarif["runs"][0];
    let rules = run["tool"]["driver"]["rules"].as_array().expect("rules");
    let results = run["results"].as_array().expect("results");
    assert!(results.len() >= 4);
    for r in results {
        let idx = r["ruleIndex"].as_u64().expect("ruleIndex") as usize;
        assert_eq!(rules[idx]["id"], r["ruleId"]);
    }
    assert!(results.iter().any(|r| {
        r["ruleId"] == "FIELD_REMOVED"
            && r["locations"][0]["physicalLocation"]["artifactLocation"]["uri"]
                == "src/fragments.graphql"
            && r["locations"][0]["physicalLocation"]["region"]["startLine"] == 3
    }));

    // 4. `--fail-on-impact` passes (exit 0) when a breaking change hits ZERO workspace operations!
    fs::write(
        dir.join("unused_old.graphql"),
        "type Account { id: ID! unusedLegacy: String }\ntype Query { account: Account }\n",
    )
    .expect("write unused_old");
    fs::write(
        dir.join("unused_new.graphql"),
        "type Account { id: ID! }\ntype Query { account: Account }\n",
    )
    .expect("write unused_new");
    fs::write(
        dir.join("src/clean.graphql"),
        "query Clean { account { id } }\n",
    )
    .expect("write clean.graphql");
    let zero_impact = Command::new(bin)
        .current_dir(&dir)
        .args([
            "migrate-plan",
            "unused_old.graphql",
            "unused_new.graphql",
            "--documents",
            "src/clean.graphql",
            "--fail-on-impact",
        ])
        .output()
        .expect("run migrate-plan zero impact");
    assert!(
        zero_impact.status.success(),
        "--fail-on-impact should pass when 0 workspace operations use the removed field: {}",
        String::from_utf8_lossy(&zero_impact.stderr)
    );

    let _ = fs::remove_dir_all(&dir);
}
