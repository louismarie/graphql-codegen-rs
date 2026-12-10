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

fn resolve_oracle_tsc(repo_root: &Path) -> Option<(PathBuf, PathBuf, PathBuf)> {
    let oracle_tsc = repo_root.join("oracle/node_modules/.bin/tsc");
    let graphql_types = repo_root.join("oracle/node_modules/graphql/index.d.ts");
    let graphql_tag_types = repo_root.join("oracle/node_modules/graphql-tag/lib/index.d.ts");

    if oracle_tsc.exists() {
        return Some((oracle_tsc, graphql_types, graphql_tag_types));
    }

    if graphql_types.exists() && graphql_tag_types.exists() {
        if let Some(path_tsc) = find_tsc_on_path() {
            return Some((path_tsc, graphql_types, graphql_tag_types));
        }
    }

    None
}

fn temp_dir(tag: &str) -> PathBuf {
    let mut p = std::env::temp_dir();
    p.push(format!(
        "graphql_codegen_rs_generic_sdk_{}_{}_{}",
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
fn generic_sdk_strict_tsc_and_live_node_http_execution() {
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

input CreateUserInput {
  name: String!
  email: String!
}

type User {
  id: ID!
  name: String!
  email: String!
  createdAt: DateTime!
}

type Query {
  user(id: ID!): User
  users(limit: Int = 10): [User!]!
}

type Mutation {
  createUser(input: CreateUserInput!): User!
}

type Subscription {
  userCreated: User!
}
"#,
    )
    .expect("write schema");

    fs::write(
        dir.join("operations.graphql"),
        r#"
fragment UserCard on User {
  id
  name
  email
}

query GetUser($id: ID!) {
  user(id: $id) {
    ...UserCard
    createdAt
  }
}

query ListUsers($limit: Int = 10) {
  users(limit: $limit) {
    ...UserCard
  }
}

mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    ...UserCard
    createdAt
  }
}

subscription OnUserCreated {
  userCreated {
    ...UserCard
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
      - typescript-generic-sdk
    config:
      documentMode: plainString
      scalars:
        DateTime: string
  sdk-raw.ts:
    plugins:
      - typescript-operations
      - typescript-generic-sdk
    config:
      documentMode: plainString
      rawRequest: true
      useTypeImports: true
      scalars:
        DateTime: string
  sdk-gql.ts:
    plugins:
      - typescript-operations
      - typescript-generic-sdk
    config:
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

    // Verify generated artifacts exist and contain expected SDK exports
    let sdk_ts = fs::read_to_string(dir.join("sdk.ts")).expect("read sdk.ts");
    let sdk_raw_ts = fs::read_to_string(dir.join("sdk-raw.ts")).expect("read sdk-raw.ts");
    let sdk_gql_ts = fs::read_to_string(dir.join("sdk-gql.ts")).expect("read sdk-gql.ts");
    assert!(sdk_ts.contains("export type Requester<C = {}>"));
    assert!(sdk_ts.contains("export function getSdk<C>(requester: Requester<C>)"));
    assert!(sdk_ts.contains("export type Sdk = ReturnType<typeof getSdk>;"));
    assert!(sdk_raw_ts.contains("export type Requester<C = {}, E = unknown>"));
    assert!(sdk_raw_ts.contains("ExecutionResult<GetUserQuery, E>"));
    assert!(sdk_gql_ts.contains("import gql from 'graphql-tag';"));

    let require_live_oracle =
        env_flag_enabled("CI_LIVE_ORACLE") || env_flag_enabled("REQUIRE_LIVE_ORACLE");
    let Some((tsc_bin, graphql_types, graphql_tag_types)) = resolve_oracle_tsc(&repo_root) else {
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
        graphql_types.exists(),
        "graphql types must exist at {}",
        graphql_types.display()
    );
    assert!(
        graphql_tag_types.exists(),
        "graphql-tag types must exist at {}",
        graphql_tag_types.display()
    );

    // Write a strictly-typed TypeScript consumer that boots a live local HTTP GraphQL server
    // and executes generated SDK queries & mutations end-to-end.
    fs::write(
        dir.join("runner.ts"),
        r#"
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { getSdk, type Requester, type GetUserQuery } from './sdk.js';
import { getSdk as getRawSdk, type Requester as RawRequester } from './sdk-raw.js';

interface RequestOptions {
  authToken?: string;
}

interface TraceExtensions {
  traceId: string;
  operation: string;
}

const server = createServer((req, res) => {
  const chunks: Buffer[] = [];
  req.on('data', (c: Buffer) => chunks.push(c));
  req.on('end', () => {
    const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as {
      query: string;
      variables?: Record<string, unknown>;
    };
    const auth = req.headers['authorization'];
    if (body.query.includes('query GetUser')) {
      assert.equal(auth, 'Bearer secret-42');
      assert.ok(body.query.includes('fragment UserCard on User'), 'fragment must be inlined');
      const id = String(body.variables?.id ?? '');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          user: {
            id,
            name: 'Ada Lovelace',
            email: 'ada@example.com',
            createdAt: '2026-01-01T00:00:00Z',
          },
        },
        extensions: { traceId: 'trace-99', operation: 'GetUser' },
      }));
      return;
    }
    if (body.query.includes('query ListUsers')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          users: [
            { id: 'u1', name: 'Ada Lovelace', email: 'ada@example.com' },
            { id: 'u2', name: 'Grace Hopper', email: 'grace@example.com' },
          ],
        },
      }));
      return;
    }
    if (body.query.includes('mutation CreateUser')) {
      const input = body.variables?.input as { name: string; email: string };
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          createUser: {
            id: 'u3',
            name: input.name,
            email: input.email,
            createdAt: '2026-06-15T12:00:00Z',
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
  const httpRequester: Requester<RequestOptions> = async <R, V>(
    doc: string,
    vars?: V,
    options?: RequestOptions,
  ): Promise<R> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (options?.authToken) {
      headers['Authorization'] = `Bearer ${options.authToken}`;
    }
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: doc, variables: vars }),
    });
    const json = (await resp.json()) as { data: R; errors?: Array<{ message: string }> };
    if (json.errors?.length) {
      throw new Error(json.errors[0].message);
    }
    return json.data;
  };

  const rawRequester: RawRequester<RequestOptions, TraceExtensions> = async <R, V>(
    doc: string,
    vars?: V,
    options?: RequestOptions,
  ) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (options?.authToken) {
      headers['Authorization'] = `Bearer ${options.authToken}`;
    }
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: doc, variables: vars }),
    });
    return (await resp.json()) as { data?: R; extensions?: TraceExtensions };
  };

  const sdk = getSdk(httpRequester);
  const rawSdk = getRawSdk(rawRequester);

  // 1. Typed Query with required variable + custom options
  const userRes: GetUserQuery = await sdk.GetUser({ id: 'u1' }, { authToken: 'secret-42' });
  assert.equal(userRes.user?.id, 'u1');
  assert.equal(userRes.user?.name, 'Ada Lovelace');
  assert.equal(userRes.user?.createdAt, '2026-01-01T00:00:00Z');

  // 2. Typed Query with optional variables omitted
  const listRes = await sdk.ListUsers();
  assert.equal(listRes.users.length, 2);
  assert.equal(listRes.users[1].name, 'Grace Hopper');

  // 3. Typed Mutation with InputObject
  const created = await sdk.CreateUser({
    input: { name: 'Katherine Johnson', email: 'katherine@example.com' },
  });
  assert.equal(created.createUser.id, 'u3');
  assert.equal(created.createUser.name, 'Katherine Johnson');

  // 4. Raw Request SDK returning ExecutionResult<GetUserQuery, TraceExtensions>
  const rawRes = await rawSdk.GetUser({ id: 'u1' }, { authToken: 'secret-42' });
  assert.equal(rawRes.data?.user?.email, 'ada@example.com');
  assert.equal(rawRes.extensions?.traceId, 'trace-99');
  assert.equal(rawRes.extensions?.operation, 'GetUser');

  console.log('LIVE_SDK_HTTP_OK');
} finally {
  await new Promise<void>(resolve => server.close(() => resolve()));
}
"#,
    )
    .expect("write runner.ts");

    fs::write(dir.join("package.json"), r#"{"type":"module"}"#).expect("write package.json");

    // 1. Strict `tsc --noEmit` across all generated SDKs (`sdk.ts`, `sdk-raw.ts`, `sdk-gql.ts`)
    let tsconfig_check = serde_json::json!({
        "compilerOptions": {
            "strict": true,
            "noEmit": true,
            "target": "ES2022",
            "module": "ESNext",
            "moduleResolution": "bundler",
            "skipLibCheck": true,
            "paths": {
                "graphql": [graphql_types.to_string_lossy()],
                "graphql-tag": [graphql_tag_types.to_string_lossy()],
            }
        },
        "include": ["sdk.ts", "sdk-raw.ts", "sdk-gql.ts"]
    });
    fs::write(
        dir.join("tsconfig.check.json"),
        serde_json::to_string_pretty(&tsconfig_check).expect("json"),
    )
    .expect("write tsconfig.check.json");

    let check = Command::new(&tsc_bin)
        .arg("-p")
        .arg(dir.join("tsconfig.check.json"))
        .arg("--pretty")
        .arg("false")
        .output()
        .expect("run tsc strict check");
    assert!(
        check.status.success(),
        "tsc --strict failed on generated SDKs:\nstdout: {}\nstderr: {}",
        String::from_utf8_lossy(&check.stdout),
        String::from_utf8_lossy(&check.stderr)
    );

    // 2. Compile `sdk.ts`, `sdk-raw.ts`, and `runner.ts` to ES modules and run against live HTTP server!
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
                "graphql": [graphql_types.to_string_lossy()],
            }
        },
        "include": ["sdk.ts", "sdk-raw.ts", "runner.ts"]
    });
    // Include minimal node ambient types for runner.ts so `tsc --strict` compiles cleanly without @types/node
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
declare function fetch(url: string, init?: { method?: string; headers?: Record<string, string>; body?: string }): Promise<{ json(): Promise<unknown> }>;
declare const console: { log(...args: unknown[]): void };
"#,
    )
    .expect("write node-env.d.ts");

    let mut build_cfg = tsconfig_build;
    if let Some(inc) = build_cfg.get_mut("include").and_then(|v| v.as_array_mut()) {
        inc.push(serde_json::json!("node-env.d.ts"));
    }
    fs::write(
        dir.join("tsconfig.build.json"),
        serde_json::to_string_pretty(&build_cfg).expect("json"),
    )
    .expect("write tsconfig.build.json");

    let build = Command::new(&tsc_bin)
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
        .expect("run compiled SDK against live HTTP server");
    assert!(
        run.status.success(),
        "live Node HTTP SDK execution failed:\nstdout: {}\nstderr: {}",
        String::from_utf8_lossy(&run.stdout),
        String::from_utf8_lossy(&run.stderr)
    );
    let stdout = String::from_utf8_lossy(&run.stdout);
    assert!(
        stdout.contains("LIVE_SDK_HTTP_OK"),
        "expected LIVE_SDK_HTTP_OK, got: {stdout}"
    );

    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn resolve_oracle_tsc_returns_none_when_oracle_deps_absent() {
    let dir = temp_dir("missing_oracle");
    assert!(resolve_oracle_tsc(&dir).is_none());
    let _ = fs::remove_dir_all(&dir);
}
