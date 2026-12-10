#![forbid(unsafe_code)]

use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

fn env_flag_enabled(name: &str) -> bool {
    std::env::var(name)
        .map(|v| {
            let trimmed = v.trim();
            !trimmed.is_empty() && trimmed != "0" && !trimmed.eq_ignore_ascii_case("false")
        })
        .unwrap_or(false)
}

fn find_tsc_on_path() -> Option<PathBuf> {
    let path_var = std::env::var_os("PATH")?;
    for dir in std::env::split_paths(&path_var) {
        let candidate = dir.join("tsc");
        if candidate.is_file() {
            return Some(candidate);
        }
        #[cfg(windows)]
        {
            let cmd_candidate = dir.join("tsc.cmd");
            if cmd_candidate.is_file() {
                return Some(cmd_candidate);
            }
        }
    }
    None
}

struct OraclePaths {
    tsc_bin: PathBuf,
    node_modules: PathBuf,
    graphql_types: PathBuf,
    graphql_tag_types: PathBuf,
    graphql_request_types: PathBuf,
    tdn_types: PathBuf,
}

fn resolve_oracle_paths(repo_root: &Path) -> Option<OraclePaths> {
    let node_modules = repo_root.join("oracle/node_modules");
    let oracle_tsc = node_modules.join(".bin/tsc");
    let graphql_types = node_modules.join("graphql/index.d.ts");
    let graphql_tag_types = node_modules.join("graphql-tag/lib/index.d.ts");
    let graphql_request_types = node_modules.join("graphql-request/build/entrypoints/main.d.ts");
    let tdn_types = node_modules.join("@graphql-typed-document-node/core/typings/index.d.ts");

    if oracle_tsc.exists() {
        return Some(OraclePaths {
            tsc_bin: oracle_tsc,
            node_modules,
            graphql_types,
            graphql_tag_types,
            graphql_request_types,
            tdn_types,
        });
    }

    if graphql_types.exists() && graphql_tag_types.exists() && graphql_request_types.exists() {
        if let Some(path_tsc) = find_tsc_on_path() {
            return Some(OraclePaths {
                tsc_bin: path_tsc,
                node_modules,
                graphql_types,
                graphql_tag_types,
                graphql_request_types,
                tdn_types,
            });
        }
    }

    None
}

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_graphql_request_{}_{}_{}",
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
fn graphql_request_sdk_strict_tsc_and_live_node_http_execution() {
    let repo_root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .expect("resolve repo root");
    let bin = env!("CARGO_BIN_EXE_graphql-codegen-rs");

    let dir = temp_dir("http_e2e");
    fs::write(
        dir.join("schema.graphql"),
        r#"
scalar DateTime

enum Role {
  ADMIN
  MEMBER
  VIEWER
}

input CreateAccountInput {
  name: String!
  email: String!
  role: Role = MEMBER
}

type Account {
  id: ID!
  name: String!
  email: String!
  role: Role!
  createdAt: DateTime!
}

type Query {
  account(id: ID!): Account
  accounts(limit: Int = 10): [Account!]!
}

type Mutation {
  createAccount(input: CreateAccountInput!): Account!
}
"#,
    )
    .expect("write schema");

    fs::write(
        dir.join("operations.graphql"),
        r#"
fragment AccountSummary on Account {
  id
  name
  role
}

query GetAccount($id: ID!) {
  account(id: $id) {
    ...AccountSummary
    email
    createdAt
  }
}

query ListAccounts($limit: Int = 10) {
  accounts(limit: $limit) {
    ...AccountSummary
  }
}

mutation CreateAccount($input: CreateAccountInput!) {
  createAccount(input: $input) {
    ...AccountSummary
    email
    createdAt
  }
}
"#,
    )
    .expect("write operations");

    fs::write(
        dir.join("codegen.yml"),
        r#"
schema: schema.graphql
documents: operations.graphql
generates:
  sdk.ts:
    plugins:
      - typescript-operations
      - typescript-graphql-request
    config:
      documentMode: plainString
      scalars:
        DateTime: string
  sdk-raw.ts:
    plugins:
      - typescript-operations
      - typescript-graphql-request
    config:
      documentMode: plainString
      rawRequest: true
      extensionsType: unknown
      useTypeImports: true
      scalars:
        DateTime: string
  sdk-gql.ts:
    plugins:
      - typescript-operations
      - typescript-graphql-request
    config:
      scalars:
        DateTime: string
  sdk-docnode.ts:
    plugins:
      - typescript-operations
      - typescript-graphql-request
    config:
      documentMode: documentNode
      rawRequest: true
      useTypeImports: true
      scalars:
        DateTime: string
"#,
    )
    .expect("write codegen.yml");

    let gen = Command::new(bin)
        .arg("--config")
        .arg(dir.join("codegen.yml"))
        .output()
        .expect("run graphql-codegen-rs");
    assert!(
        gen.status.success(),
        "codegen failed:\nstdout: {}\nstderr: {}",
        String::from_utf8_lossy(&gen.stdout),
        String::from_utf8_lossy(&gen.stderr)
    );

    let sdk_ts = fs::read_to_string(dir.join("sdk.ts")).expect("read sdk.ts");
    let sdk_raw_ts = fs::read_to_string(dir.join("sdk-raw.ts")).expect("read sdk-raw.ts");
    let sdk_gql_ts = fs::read_to_string(dir.join("sdk-gql.ts")).expect("read sdk-gql.ts");
    let sdk_docnode_ts =
        fs::read_to_string(dir.join("sdk-docnode.ts")).expect("read sdk-docnode.ts");

    assert!(sdk_ts.contains("export type SdkFunctionWrapper"));
    assert!(sdk_ts.contains("const defaultWrapper: SdkFunctionWrapper"));
    assert!(sdk_ts.contains(
        "export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper)"
    ));
    assert!(sdk_ts.contains("export type Sdk = ReturnType<typeof getSdk>;"));
    assert!(sdk_raw_ts
        .contains("import { type GraphQLClient, type RequestOptions } from 'graphql-request';"));
    assert!(sdk_raw_ts.contains("extensions?: unknown;"));
    assert!(sdk_raw_ts.contains("client.rawRequest<GetAccountQuery>"));
    assert!(sdk_gql_ts.contains("import gql from 'graphql-tag';"));
    assert!(sdk_docnode_ts.contains("import { GraphQLError, print } from 'graphql'"));
    assert!(sdk_docnode_ts.contains("const GetAccountDocumentString = print(GetAccountDocument);"));

    let require_live_oracle =
        env_flag_enabled("CI_LIVE_ORACLE") || env_flag_enabled("REQUIRE_LIVE_ORACLE");
    let Some(oracle) = resolve_oracle_paths(&repo_root) else {
        let expected_tsc = repo_root.join("oracle/node_modules/.bin/tsc");
        let _ = fs::remove_dir_all(&dir);
        if require_live_oracle {
            panic!(
                "tsc binary must exist at {} when CI_LIVE_ORACLE or REQUIRE_LIVE_ORACLE is set",
                expected_tsc.display()
            );
        }
        eprintln!(
            "skipping strict tsc & live Node HTTP execution: {} not found (run `npm --prefix oracle ci` or set CI_LIVE_ORACLE=1 to require it)",
            expected_tsc.display()
        );
        return;
    };
    assert!(
        oracle.graphql_types.exists(),
        "graphql types must exist at {}",
        oracle.graphql_types.display()
    );
    assert!(
        oracle.graphql_tag_types.exists(),
        "graphql-tag types must exist at {}",
        oracle.graphql_tag_types.display()
    );
    assert!(
        oracle.graphql_request_types.exists(),
        "graphql-request types must exist at {}",
        oracle.graphql_request_types.display()
    );
    assert!(
        oracle.tdn_types.exists(),
        "@graphql-typed-document-node/core types must exist at {}",
        oracle.tdn_types.display()
    );

    // Symlink oracle/node_modules into temp dir so Node ESM resolves `graphql-request` & `graphql`.
    #[cfg(unix)]
    std::os::unix::fs::symlink(&oracle.node_modules, dir.join("node_modules"))
        .expect("symlink oracle/node_modules");

    fs::write(dir.join("package.json"), r#"{"type":"module"}"#).expect("write package.json");

    // 1. Strict `tsc --noEmit` across all 4 generated SDK variants
    let tsconfig_check = serde_json::json!({
        "compilerOptions": {
            "strict": true,
            "noEmit": true,
            "target": "ES2022",
            "module": "ESNext",
            "moduleResolution": "bundler",
            "skipLibCheck": true,
            "paths": {
                "graphql": [oracle.graphql_types.to_string_lossy()],
                "graphql-tag": [oracle.graphql_tag_types.to_string_lossy()],
                "graphql-request": [oracle.graphql_request_types.to_string_lossy()],
                "@graphql-typed-document-node/core": [oracle.tdn_types.to_string_lossy()],
            }
        },
        "include": ["sdk.ts", "sdk-raw.ts", "sdk-gql.ts", "sdk-docnode.ts"]
    });
    fs::write(
        dir.join("tsconfig.check.json"),
        serde_json::to_string_pretty(&tsconfig_check).expect("json"),
    )
    .expect("write tsconfig.check.json");

    let check = Command::new(&oracle.tsc_bin)
        .arg("-p")
        .arg(dir.join("tsconfig.check.json"))
        .arg("--pretty")
        .arg("false")
        .output()
        .expect("run tsc strict check");
    assert!(
        check.status.success(),
        "tsc --strict failed on generated graphql-request SDKs:\nstdout: {}\nstderr: {}",
        String::from_utf8_lossy(&check.stdout),
        String::from_utf8_lossy(&check.stderr)
    );

    // 2. Write strictly-typed TypeScript consumer using REAL `GraphQLClient` from `graphql-request`
    // against a live in-process HTTP GraphQL server and execute all SDK operations end-to-end!
    fs::write(
        dir.join("runner.ts"),
        r#"
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { GraphQLClient } from 'graphql-request';
import { getSdk, type GetAccountQuery, type SdkFunctionWrapper } from './sdk.js';
import { getSdk as getRawSdk } from './sdk-raw.js';
import { getSdk as getDocNodeRawSdk } from './sdk-docnode.js';

const server = createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on('data', (c: Buffer) => chunks.push(c));
  req.on('end', () => {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
      query: string;
      variables?: Record<string, unknown>;
    };
    const auth = req.headers['authorization'];
    const opHeader = req.headers['x-sdk-operation'];
    if (body.query.includes('query GetAccount')) {
      assert.equal(auth, 'Bearer req-token-99');
      assert.equal(opHeader, 'GetAccount:query');
      assert.ok(body.query.includes('fragment AccountSummary on Account'), 'fragment must be inlined');
      const id = String(body.variables?.id ?? '');
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'x-trace-id': 'gql-req-trace-42',
      });
      res.end(JSON.stringify({
        data: {
          account: {
            id,
            name: 'Alan Turing',
            role: 'ADMIN',
            email: 'alan@example.com',
            createdAt: '2026-03-14T00:00:00Z',
          },
        },
        extensions: { traceId: 'gql-req-trace-42', cached: false },
      }));
      return;
    }
    if (body.query.includes('query ListAccounts')) {
      assert.equal(opHeader, 'ListAccounts:query');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          accounts: [
            { id: 'a1', name: 'Alan Turing', role: 'ADMIN' },
            { id: 'a2', name: 'Barbara Liskov', role: 'MEMBER' },
          ],
        },
      }));
      return;
    }
    if (body.query.includes('mutation CreateAccount')) {
      assert.equal(opHeader, 'CreateAccount:mutation');
      const input = body.variables?.input as { name: string; email: string; role?: string };
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          createAccount: {
            id: 'a3',
            name: input.name,
            email: input.email,
            role: input.role ?? 'MEMBER',
            createdAt: '2026-07-01T08:30:00Z',
          },
        },
      }));
      return;
    }
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ errors: [{ message: 'unexpected query' }] }));
  });
});

await new Promise<void>(resolve => server.listen(0, '127.0.0.1', () => resolve()));
const addr = server.address();
assert.ok(addr && typeof addr === 'object');
const endpoint = `http://127.0.0.1:${addr.port}/graphql`;

try {
  const client = new GraphQLClient(endpoint);
  const seenOps: string[] = [];
  const tracingWrapper: SdkFunctionWrapper = (action, operationName, operationType) => {
    const tag = `${operationName}:${operationType ?? ''}`;
    seenOps.push(tag);
    return action({ 'x-sdk-operation': tag });
  };

  const sdk = getSdk(client, tracingWrapper);
  const rawSdk = getRawSdk(client, tracingWrapper);
  const docNodeRawSdk = getDocNodeRawSdk(client, tracingWrapper);

  // 1. Typed Query with required variable + per-request Authorization header + custom wrapper
  const accountRes: GetAccountQuery = await sdk.GetAccount(
    { id: 'a1' },
    { Authorization: 'Bearer req-token-99' },
  );
  assert.equal(accountRes.account?.id, 'a1');
  assert.equal(accountRes.account?.name, 'Alan Turing');
  assert.equal(accountRes.account?.role, 'ADMIN');
  assert.equal(accountRes.account?.createdAt, '2026-03-14T00:00:00Z');

  // 2. Typed Query with optional variables omitted
  const listRes = await sdk.ListAccounts();
  assert.equal(listRes.accounts.length, 2);
  assert.equal(listRes.accounts[1].name, 'Barbara Liskov');

  // 3. Typed Mutation with InputObject + Enum
  const created = await sdk.CreateAccount({
    input: { name: 'Donald Knuth', email: 'donald@example.com', role: 'ADMIN' },
  });
  assert.equal(created.createAccount.id, 'a3');
  assert.equal(created.createAccount.role, 'ADMIN');

  // 4. Raw Request SDK (plainString) returning { data, headers, status, extensions }
  const rawRes = await rawSdk.GetAccount(
    { id: 'a1' },
    { Authorization: 'Bearer req-token-99' },
  );
  assert.equal(rawRes.status, 200);
  assert.equal(rawRes.headers.get('x-trace-id'), 'gql-req-trace-42');
  assert.equal(rawRes.data.account?.email, 'alan@example.com');
  const ext = rawRes.extensions as { traceId: string; cached: boolean };
  assert.equal(ext.traceId, 'gql-req-trace-42');
  assert.equal(ext.cached, false);

  // 5. Raw Request SDK (documentNode + print()) executing AST-printed GraphQL over HTTP
  const docNodeRes = await docNodeRawSdk.GetAccount(
    { id: 'a1' },
    { Authorization: 'Bearer req-token-99' },
  );
  assert.equal(docNodeRes.status, 200);
  assert.equal(docNodeRes.data.account?.name, 'Alan Turing');

  assert.equal(seenOps.length, 5);
  console.log('LIVE_GRAPHQL_REQUEST_HTTP_OK');
} finally {
  await new Promise<void>(resolve => server.close(() => resolve()));
}
"#,
    )
    .expect("write runner.ts");

    fs::write(
        dir.join("node-env.d.ts"),
        r#"
declare module 'node:http' {
  export interface IncomingMessage {
    headers: Record<string, string | string[] | undefined>;
    on(event: 'data', cb: (chunk: Buffer) => void): void;
    on(event: 'end', cb: () => void): void;
  }
  export interface ServerResponse {
    writeHead(status: number, headers?: Record<string, string>): void;
    end(body?: string): void;
  }
  export interface Server {
    listen(port: number, host: string, cb: () => void): void;
    address(): { port: number } | string | null;
    close(cb: () => void): void;
  }
  export function createServer(handler: (req: IncomingMessage, res: ServerResponse) => void): Server;
}
declare module 'node:assert/strict' {
  const assert: {
    equal<T>(actual: T, expected: T, message?: string): void;
    ok(value: unknown, message?: string): asserts value;
  };
  export default assert;
}
declare class Buffer extends Uint8Array {
  static concat(list: Uint8Array[]): Buffer;
  toString(encoding?: string): string;
}
declare const console: { log(...args: unknown[]): void };
"#,
    )
    .expect("write node-env.d.ts");

    let tsconfig_build = serde_json::json!({
        "compilerOptions": {
            "strict": true,
            "outDir": "./dist",
            "target": "ES2022",
            "module": "ESNext",
            "moduleResolution": "bundler",
            "skipLibCheck": true,
            "types": [],
            "paths": {
                "graphql": [oracle.graphql_types.to_string_lossy()],
                "graphql-request": [oracle.graphql_request_types.to_string_lossy()],
                "@graphql-typed-document-node/core": [oracle.tdn_types.to_string_lossy()],
            }
        },
        "include": ["sdk.ts", "sdk-raw.ts", "sdk-docnode.ts", "runner.ts", "node-env.d.ts"]
    });
    fs::write(
        dir.join("tsconfig.build.json"),
        serde_json::to_string_pretty(&tsconfig_build).expect("json"),
    )
    .expect("write tsconfig.build.json");

    let build = Command::new(&oracle.tsc_bin)
        .arg("-p")
        .arg(dir.join("tsconfig.build.json"))
        .arg("--pretty")
        .arg("false")
        .output()
        .expect("run tsc build");
    assert!(
        build.status.success(),
        "tsc build failed:\nstdout: {}\nstderr: {}",
        String::from_utf8_lossy(&build.stdout),
        String::from_utf8_lossy(&build.stderr)
    );

    let run = Command::new("node")
        .arg(dir.join("dist/runner.js"))
        .output()
        .expect("run compiled graphql-request SDK against live HTTP server");
    assert!(
        run.status.success(),
        "live Node HTTP graphql-request SDK execution failed:\nstdout: {}\nstderr: {}",
        String::from_utf8_lossy(&run.stdout),
        String::from_utf8_lossy(&run.stderr)
    );
    let stdout = String::from_utf8_lossy(&run.stdout);
    assert!(
        stdout.contains("LIVE_GRAPHQL_REQUEST_HTTP_OK"),
        "expected LIVE_GRAPHQL_REQUEST_HTTP_OK, got: {stdout}"
    );

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn resolve_oracle_paths_returns_none_when_oracle_deps_absent() {
    let dir = temp_dir("missing_oracle");
    assert!(resolve_oracle_paths(&dir).is_none());
    let _ = fs::remove_dir_all(&dir);
}
