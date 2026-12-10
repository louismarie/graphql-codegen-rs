#!/usr/bin/env node
// Differential oracle for graphql-codegen-rs.
//
// Runs the OFFICIAL upstream `@graphql-codegen/cli` (with `typescript`,
// `typescript-operations`, `client-preset`, and `near-operation-file-preset`)
// programmatically on parity fixtures, and validates generated TypeScript with
// the official `tsc --noEmit --strict`.
//
// Supported fixture layouts (configured via optional fixture.json):
//   1. Default ("standard"):
//      - schema.graphql
//      - operations.graphql OR documents/**/*.{graphql,gql,ts,tsx,js,jsx,vue}
//      - config.json
//      Outputs: expected/types.ts, expected/operations.ts
//   2. "client-preset":
//      - schema.graphql
//      - operations.graphql OR documents/**/*.{graphql,gql,ts,tsx,js,jsx,vue}
//      - config.json, optional preset-config.json
//      - optional consumer.ts (type-checked with generated dir via tsc --noEmit --strict)
//      Outputs: expected/graphql.ts, expected/gql.ts, expected/fragment-masking.ts, expected/index.ts
//   3. "near-operation-file":
//      - schema.graphql
//      - documents/**/*.graphql (or .ts/.tsx/.vue)
//      - config.json, optional preset-config.json
//      Outputs: expected/types.ts + expected/<relative sibling>.generated.ts
//
// Commands:
//   node oracle/run-oracle.mjs record [--fixtures parity/fixtures] [id...]
//   node oracle/run-oracle.mjs live --out <dir> [--fixtures parity/fixtures] [--repeat N] [id...]
//   node oracle/run-oracle.mjs tsc <file.ts>...
//   node oracle/run-oracle.mjs tsc-dir <dir>...
//   node oracle/run-oracle.mjs versions

import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ORACLE_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(ORACLE_DIR, '..');
const require = createRequire(import.meta.url);

const UPSTREAM_PACKAGES = [
  '@graphql-codegen/add',
  '@graphql-codegen/cli',
  '@graphql-codegen/typescript',
  '@graphql-codegen/typescript-operations',
  '@graphql-codegen/typescript-resolvers',
  '@graphql-codegen/typescript-generic-sdk',
  '@graphql-codegen/typescript-graphql-request',
  '@graphql-codegen/typed-document-node',
  '@graphql-codegen/typescript-apollo-client-helpers',
  '@graphql-codegen/typescript-document-nodes',
  '@graphql-codegen/fragment-matcher',
  '@graphql-codegen/introspection',
  '@graphql-codegen/named-operations-object',
  '@graphql-codegen/schema-ast',
  '@graphql-codegen/client-preset',
  '@graphql-codegen/near-operation-file-preset',
  '@vue/compiler-sfc',
  'graphql',
  'graphql-request',
  'typescript',
];

function versions() {
  const out = {};
  for (const name of UPSTREAM_PACKAGES) {
    const pkgPath = join(ORACLE_DIR, 'node_modules', name, 'package.json');
    out[name] = existsSync(pkgPath) ? JSON.parse(readFileSync(pkgPath, 'utf8')).version : null;
  }
  return out;
}

function parseArgs(argv) {
  const flags = {};
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        flags[key] = next;
        i++;
      } else {
        flags[key] = true;
      }
    } else {
      positional.push(a);
    }
  }
  return { flags, positional };
}

function hasFixtureSchema(dir) {
  return (
    existsSync(join(dir, 'schema.graphql')) ||
    existsSync(join(dir, 'schema.json')) ||
    existsSync(join(dir, 'schemas'))
  );
}

function listFixtures(fixturesDir, only) {
  const ids = readdirSync(fixturesDir, { withFileTypes: true })
    .filter(d => d.isDirectory() && hasFixtureSchema(join(fixturesDir, d.name)))
    .map(d => d.name)
    .sort();
  return only.length ? ids.filter(id => only.includes(id)) : ids;
}

function walkFilesSorted(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFilesSorted(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out.sort();
}

function loadFixture(dir) {
  const schemasDir = join(dir, 'schemas');
  const schemaJsonPath = join(dir, 'schema.json');
  const schemaSdlPath = join(dir, 'schema.graphql');
  const opsPath = join(dir, 'operations.graphql');
  const docsDir = join(dir, 'documents');
  const configPath = join(dir, 'config.json');
  const fixtureMetaPath = join(dir, 'fixture.json');
  const meta = existsSync(fixtureMetaPath) ? JSON.parse(readFileSync(fixtureMetaPath, 'utf8')) : {};

  let schemaPath = schemaSdlPath;
  if (existsSync(schemasDir)) {
    schemaPath = walkFilesSorted(schemasDir);
  } else if (existsSync(schemaJsonPath)) {
    schemaPath = schemaJsonPath;
  }

  let documents = null;
  if (existsSync(docsDir)) {
    const files = walkFilesSorted(docsDir).filter(f => !f.endsWith('.generated.ts'));
    if (files.length > 0) {
      documents = files;
    }
  } else if (existsSync(opsPath)) {
    documents = opsPath;
  }

  return {
    mode: meta.mode ?? 'standard',
    schemaSource: meta.schemaSource ?? 'file',
    headers: meta.headers ?? {},
    add: meta.add ?? [],
    addAfter: meta.addAfter ?? [],
    jsModule: Boolean(meta.jsModule),
    presetConfig: meta.presetConfig ?? {},
    nearOpPlugins: meta.nearOpPlugins ?? [],
    nearOpBasePlugins: meta.nearOpBasePlugins ?? [],
    namedOpsPlugins: meta.namedOpsPlugins ?? [],
    apolloHelpersPlugins: meta.apolloHelpersPlugins ?? [],
    documentNodesPlugins: meta.documentNodesPlugins ?? [],
    resolversConfig: meta.resolversConfig ?? null,
    introspectionConfig: meta.introspectionConfig ?? null,
    sdkConfig: meta.sdkConfig ?? null,
    graphqlRequestConfig: meta.graphqlRequestConfig ?? null,
    namedOperationsConfig: meta.namedOperationsConfig ?? null,
    apolloClientHelpersConfig: meta.apolloClientHelpersConfig ?? null,
    documentNodesConfig: meta.documentNodesConfig ?? null,
    includeFragmentMatcher: Boolean(meta.includeFragmentMatcher),
    includeSdk: Boolean(meta.includeSdk),
    includeGraphqlRequestSdk: Boolean(meta.includeGraphqlRequestSdk),
    includeNamedOperations: Boolean(meta.includeNamedOperations),
    includeApolloClientHelpers: Boolean(meta.includeApolloClientHelpers),
    includeDocumentNodes: Boolean(meta.includeDocumentNodes),
    expectError: Boolean(meta.expectError),
    schemaPath,
    schemaJsonPath: existsSync(schemaJsonPath) ? schemaJsonPath : null,
    documents,
    docsDir: existsSync(docsDir) ? docsDir : null,
    config: existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {},
    consumerPath: existsSync(join(dir, 'consumer.ts')) ? join(dir, 'consumer.ts') : null,
    supportDir: existsSync(join(dir, 'support')) ? join(dir, 'support') : null,
  };
}

function startMockGraphqlServer(jsonPayload, expectedHeaders) {
  return new Promise((resolveStart, rejectStart) => {
    const server = createServer((req, res) => {
      const chunks = [];
      req.on('data', c => chunks.push(c));
      req.on('end', () => {
        for (const [k, v] of Object.entries(expectedHeaders)) {
          const got = req.headers[k.toLowerCase()];
          if (got !== v) {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ errors: [{ message: `missing/invalid header ${k}` }] }));
            return;
          }
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(jsonPayload);
      });
    });
    server.on('error', rejectStart);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolveStart({
        url: `http://127.0.0.1:${addr.port}/graphql`,
        close: () => new Promise(r => server.close(r)),
      });
    });
  });
}

let generateFn = null;
async function upstreamGenerate() {
  if (!generateFn) {
    const cliEntry = require.resolve('@graphql-codegen/cli');
    const mod = await import(cliEntry);
    generateFn = mod.generate ?? mod.default?.generate;
    if (typeof generateFn !== 'function') {
      throw new Error('could not resolve generate() from @graphql-codegen/cli');
    }
  }
  return generateFn;
}

/** Runs the official CLI once and returns a map of relative output path -> content. */
async function runUpstream(fixtureDir) {
  const fx = loadFixture(fixtureDir);
  if (fx.expectError) {
    try {
      await runUpstreamInner(fixtureDir, fx);
    } catch {
      return { 'error.txt': 'REJECTED\n' };
    }
    throw new Error(`expected error fixture "${fixtureDir}" to fail, but upstream succeeded`);
  }
  return runUpstreamInner(fixtureDir, fx);
}

async function runUpstreamInner(fixtureDir, fx) {
  const generate = await upstreamGenerate();

  let mockServer = null;
  let schemaSpec = fx.schemaPath;
  if (fx.schemaSource === 'http-introspection') {
    const payload = readFileSync(fx.schemaJsonPath, 'utf8');
    mockServer = await startMockGraphqlServer(payload, fx.headers);
    schemaSpec = [{ [mockServer.url]: { headers: fx.headers } }];
  }

  try {
    if (fx.mode === 'client-preset') {
      const outDir = join(fixtureDir, '__oracle_client__') + '/';
      const config = {
        schema: schemaSpec,
        documents: fx.documents,
        generates: {
          [outDir]: {
            preset: 'client',
            presetConfig: fx.presetConfig,
            config: fx.config,
          },
        },
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const rel = relative(outDir, f.filename).replaceAll('\\', '/');
        result[rel] = f.content;
      }
      return result;
    }

    if (fx.mode === 'near-operation-file') {
      const baseDir = fx.docsDir ?? fixtureDir;
      const baseTypesPath = fx.presetConfig.baseTypesPath ?? 'types.ts';
      const basePlugins = fx.nearOpBasePlugins.length ? fx.nearOpBasePlugins : ['typescript'];
      const opPlugins = fx.nearOpPlugins.length ? fx.nearOpPlugins : ['typescript-operations'];
      const generates = {};
      if (baseTypesPath && !baseTypesPath.startsWith('~')) {
        generates[join(baseDir, baseTypesPath)] = {
          plugins: basePlugins,
          config: fx.config,
        };
      }
      const presetConfig = {
        extension: '.generated.ts',
        baseTypesPath,
        ...fx.presetConfig,
      };
      if (
        typeof presetConfig.importAllFragmentsFrom === 'string' &&
        presetConfig.importAllFragmentsFrom.length > 0 &&
        !presetConfig.importAllFragmentsFrom.startsWith('~') &&
        !presetConfig.cwd
      ) {
        presetConfig.cwd = baseDir;
      }
      generates[baseDir + '/'] = {
        preset: 'near-operation-file',
        presetConfig,
        plugins: opPlugins,
        config: fx.config,
      };
      const config = {
        schema: schemaSpec,
        documents: fx.documents,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const rel = relative(baseDir, f.filename).replaceAll('\\', '/');
        result[rel] = f.content;
      }
      return result;
    }

    if (fx.mode === 'named-operations-object') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
      const corePlugins = fx.namedOpsPlugins.length
        ? fx.namedOpsPlugins
        : ['named-operations-object'];
      const generates = {
        [join(fixtureDir, '__oracle_named__', 'named-operations.ts')]: {
          plugins: [...addPlugins, ...corePlugins, ...addAfterPlugins],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'apollo-client-helpers') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
      const corePlugins = fx.apolloHelpersPlugins.length
        ? fx.apolloHelpersPlugins
        : ['typescript-apollo-client-helpers'];
      const generates = {
        [join(fixtureDir, '__oracle_apollo_helpers__', 'apollo-helpers.ts')]: {
          plugins: [...addPlugins, ...corePlugins, ...addAfterPlugins],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'document-nodes') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
      const corePlugins = fx.documentNodesPlugins.length
        ? fx.documentNodesPlugins
        : ['typescript-document-nodes'];
      const generates = {
        [join(fixtureDir, '__oracle_doc_nodes__', 'document-nodes.ts')]: {
          plugins: [...addPlugins, ...corePlugins, ...addAfterPlugins],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'resolvers') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const generates = {
        [join(fixtureDir, '__oracle_res__', 'resolvers.ts')]: {
          plugins: [...addPlugins, 'typescript', 'typescript-resolvers'],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'schema-ast') {
      const generates = {
        [join(fixtureDir, '__oracle_sa__', 'schema.graphql')]: {
          plugins: ['schema-ast'],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'introspection') {
      const generates = {
        [join(fixtureDir, '__oracle_intro__', 'introspection.json')]: {
          plugins: ['introspection'],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'introspection-roundtrip') {
      const tmpDir = join(REPO_ROOT, 'parity', 'tmp', 'oracle-roundtrip', fixtureDir.split(/[\\/]/).pop());
      mkdirSync(tmpDir, { recursive: true });
      const introFile = join(tmpDir, 'introspection.json');
      const step1 = await generate(
        {
          schema: schemaSpec,
          generates: {
            [introFile]: {
              plugins: ['introspection'],
              config: fx.introspectionConfig ?? {},
            },
          },
          silent: true,
          cwd: ORACLE_DIR,
          pluginLoader: name => import(require.resolve(name)),
        },
        false,
      );
      const introContent = step1[0].content;
      writeFileSync(introFile, introContent);

      const step2Cfg = {
        schema: introFile,
        generates: {
          [join(tmpDir, 'types.ts')]: {
            plugins: ['typescript'],
            config: fx.config,
          },
          [join(tmpDir, 'operations.ts')]: {
            plugins: ['typescript-operations'],
            config: fx.config,
          },
        },
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        step2Cfg.documents = fx.documents;
      }
      const step2 = await generate(step2Cfg, false);
      const result = { 'introspection.json': introContent };
      for (const f of step2) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'generic-sdk') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
      const generates = {
        [join(fixtureDir, '__oracle_sdk__', 'sdk.ts')]: {
          plugins: [
            ...addPlugins,
            'typescript-operations',
            'typescript-generic-sdk',
            ...addAfterPlugins,
          ],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'graphql-request') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
      const generates = {
        [join(fixtureDir, '__oracle_gqlreq__', 'sdk.ts')]: {
          plugins: [
            ...addPlugins,
            'typescript-operations',
            'typescript-graphql-request',
            ...addAfterPlugins,
          ],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'multi-target') {
      const outRoot = join(fixtureDir, '__oracle_mt__');
      const gqlDir = join(outRoot, 'gql') + '/';
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const generates = {
        [join(outRoot, 'schema.graphql')]: {
          plugins: ['schema-ast'],
          config: {},
        },
        [join(outRoot, 'introspection.json')]: {
          plugins: ['introspection'],
          config: fx.introspectionConfig ?? {},
        },
        [gqlDir]: {
          preset: 'client',
          presetConfig: fx.presetConfig,
          config: fx.config,
        },
        [join(outRoot, 'resolvers.ts')]: {
          plugins: [...addPlugins, 'typescript', 'typescript-resolvers'],
          config: fx.resolversConfig ?? fx.config,
        },
      };
      if (fx.includeFragmentMatcher) {
        generates[join(outRoot, 'possibleTypes.ts')] = {
          plugins: [...addPlugins, 'fragment-matcher'],
          config: fx.config,
        };
        generates[join(outRoot, 'possibleTypes.json')] = {
          plugins: ['fragment-matcher'],
          config: fx.config,
        };
      }
      if (fx.includeSdk) {
        generates[join(outRoot, 'sdk.ts')] = {
          plugins: [
            ...addPlugins,
            'typescript-operations',
            'typescript-generic-sdk',
          ],
          config: fx.sdkConfig ?? fx.config,
        };
      }
      if (fx.includeGraphqlRequestSdk) {
        generates[join(outRoot, 'graphql-request-sdk.ts')] = {
          plugins: [
            ...addPlugins,
            'typescript-operations',
            'typescript-graphql-request',
          ],
          config: fx.graphqlRequestConfig ?? fx.config,
        };
      }
      if (fx.includeNamedOperations) {
        generates[join(outRoot, 'named-operations.ts')] = {
          plugins: [...addPlugins, 'named-operations-object'],
          config: fx.namedOperationsConfig ?? fx.config,
        };
      }
      if (fx.includeApolloClientHelpers) {
        generates[join(outRoot, 'apollo-helpers.ts')] = {
          plugins: [...addPlugins, 'typescript-apollo-client-helpers'],
          config: fx.apolloClientHelpersConfig ?? fx.config,
        };
      }
      if (fx.includeDocumentNodes) {
        generates[join(outRoot, 'document-nodes.ts')] = {
          plugins: [...addPlugins, 'typescript-document-nodes'],
          config: fx.documentNodesConfig ?? fx.config,
        };
      }
      const config = {
        schema: schemaSpec,
        documents: fx.documents,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const rel = relative(outRoot, f.filename).replaceAll('\\', '/');
        result[rel] = f.content;
      }
      return result;
    }

    if (fx.mode === 'fragment-matcher') {
      const generates = {
        [join(fixtureDir, '__oracle_fm__', 'possibleTypes.json')]: {
          plugins: ['fragment-matcher'],
          config: fx.config,
        },
      };
      if (fx.jsModule) {
        generates[join(fixtureDir, '__oracle_fm__', 'possibleTypes.js')] = {
          plugins: ['fragment-matcher'],
          config: fx.config,
        };
      }
      if (!fx.jsModule || fx.config.module !== 'commonjs') {
        generates[join(fixtureDir, '__oracle_fm__', 'possibleTypes.ts')] = {
          plugins: ['fragment-matcher'],
          config: fx.config,
        };
      }
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'fullstack') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const generates = {
        [join(fixtureDir, '__oracle_fs__', 'resolvers.ts')]: {
          plugins: [...addPlugins, 'typescript', 'typescript-resolvers'],
          config: fx.config,
        },
        [join(fixtureDir, '__oracle_fs__', 'operations.ts')]: {
          plugins: [...addPlugins, 'typescript-operations', 'typed-document-node'],
          config: fx.config,
        },
        [join(fixtureDir, '__oracle_fs__', 'possibleTypes.ts')]: {
          plugins: ['fragment-matcher'],
          config: fx.config,
        },
        [join(fixtureDir, '__oracle_fs__', 'possibleTypes.json')]: {
          plugins: ['fragment-matcher'],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    if (fx.mode === 'typed-document-node') {
      const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
      const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
      const generates = {
        [join(fixtureDir, '__oracle_tdn__', 'types.ts')]: {
          plugins: [...addPlugins, 'typescript', ...addAfterPlugins],
          config: fx.config,
        },
        [join(fixtureDir, '__oracle_tdn__', 'documents.ts')]: {
          plugins: [...addPlugins, 'typescript-operations', ...addAfterPlugins, 'typed-document-node'],
          config: fx.config,
        },
      };
      const config = {
        schema: schemaSpec,
        generates,
        silent: true,
        cwd: ORACLE_DIR,
        pluginLoader: name => import(require.resolve(name)),
      };
      if (fx.documents) {
        config.documents = fx.documents;
      }
      const files = await generate(config, false);
      const result = {};
      for (const f of files) {
        const base = f.filename.split(/[\\/]/).pop();
        result[base] = f.content;
      }
      return result;
    }

    const addPlugins = (fx.add ?? []).map(a => ({ add: a }));
    const addAfterPlugins = (fx.addAfter ?? []).map(a => ({ add: a }));
    const generates = {
      [join(fixtureDir, '__oracle__', 'types.ts')]: {
        plugins: [...addPlugins, 'typescript', ...addAfterPlugins],
        config: fx.config,
      },
      [join(fixtureDir, '__oracle__', 'operations.ts')]: {
        plugins: [...addPlugins, 'typescript-operations', ...addAfterPlugins],
        config: fx.config,
      },
    };
    const config = {
      schema: schemaSpec,
      generates,
      silent: true,
      cwd: ORACLE_DIR,
      pluginLoader: name => import(require.resolve(name)),
    };
    if (fx.documents) {
      config.documents = fx.documents;
    }
    const files = await generate(config, false);
    const result = {};
    for (const f of files) {
      const base = f.filename.split(/[\\/]/).pop();
      result[base] = f.content;
    }
    return result;
  } finally {
    if (mockServer) {
      await mockServer.close();
    }
  }
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function isTsFile(filePath) {
  return /\.(?:ts|tsx|mts|cts)$/i.test(filePath);
}

function sanitizeHostPaths(text, extraDirs = []) {
  let out = String(text);
  const relPrefixes = new Set();
  for (const d of [...extraDirs, REPO_ROOT]) {
    if (typeof d === 'string' && d.length > 1) {
      const resolved = resolve(d);
      relPrefixes.add(resolved);
      relPrefixes.add(resolved.replaceAll('\\', '/'));
    }
  }
  for (const prefix of [...relPrefixes].sort((a, b) => b.length - a.length)) {
    const withSlash = prefix.endsWith('/') || prefix.endsWith('\\') ? prefix : `${prefix}/`;
    const withBackslash = prefix.endsWith('/') || prefix.endsWith('\\') ? prefix : `${prefix}\\`;
    out = out.replaceAll(withSlash, '');
    out = out.replaceAll(withBackslash, '');
    out = out.replaceAll(prefix, '.');
  }

  const homePrefixes = new Set();
  for (const h of [process.env.HOME, process.env.USERPROFILE, homedir()]) {
    if (typeof h === 'string' && h.length > 1) {
      const resolved = resolve(h);
      homePrefixes.add(resolved);
      homePrefixes.add(resolved.replaceAll('\\', '/'));
    }
  }
  for (const prefix of [...homePrefixes].sort((a, b) => b.length - a.length)) {
    const withSlash = prefix.endsWith('/') || prefix.endsWith('\\') ? prefix : `${prefix}/`;
    const withBackslash = prefix.endsWith('/') || prefix.endsWith('\\') ? prefix : `${prefix}\\`;
    out = out.replaceAll(withSlash, '~/');
    out = out.replaceAll(withBackslash, '~/');
    out = out.replaceAll(prefix, '~');
  }
  return out;
}

async function runTsc(files) {
  const tscBin = join(ORACLE_DIR, 'node_modules', '.bin', 'tsc');
  const results = {};
  await Promise.all(
    files.map(async file => {
      if (!isTsFile(file)) {
        results[file] = { pass: true, errors: [] };
        return;
      }
      try {
        await execFileAsync(
          tscBin,
          ['--noEmit', '--strict', '--target', 'es2022', '--pretty', 'false', file],
          {
            maxBuffer: 64 * 1024 * 1024,
          },
        );
        results[file] = { pass: true, errors: [] };
      } catch (err) {
        const text = `${err.stdout ?? ''}${err.stderr ?? ''}`;
        results[file] = {
          pass: false,
          errors: text
            .split('\n')
            .filter(l => l.includes('error TS'))
            .slice(0, 20)
            .map(l => sanitizeHostPaths(l, [dirname(file)])),
        };
      }
    }),
  );
  return results;
}

async function runTscProjectDirs(dirs) {
  const tscBin = join(ORACLE_DIR, 'node_modules', '.bin', 'tsc');
  const tdnTypes = join(ORACLE_DIR, 'node_modules', '@graphql-typed-document-node', 'core', 'typings', 'index.d.ts');
  const graphqlTypes = join(ORACLE_DIR, 'node_modules', 'graphql', 'index.d.ts');
  const graphqlTagTypes = join(ORACLE_DIR, 'node_modules', 'graphql-tag', 'lib', 'index.d.ts');
  const graphqlRequestTypes = join(ORACLE_DIR, 'node_modules', 'graphql-request', 'build', 'entrypoints', 'main.d.ts');
  const vueApolloStub = join(ORACLE_DIR, 'stubs', 'vue-apollo-composable.d.ts');
  const vueStub = join(ORACLE_DIR, 'stubs', 'vue.d.ts');
  const apolloClientStub = join(ORACLE_DIR, 'stubs', 'apollo-client.d.ts');
  const apolloClientCacheStub = join(ORACLE_DIR, 'stubs', 'apollo-client-cache.d.ts');
  const results = {};
  await Promise.all(
    dirs.map(async dir => {
      const tsFiles = existsSync(dir) ? walkFilesSorted(dir).filter(isTsFile) : [];
      if (tsFiles.length === 0) {
        results[dir] = { pass: true, errors: [] };
        return;
      }
      const tsconfigPath = join(dir, 'tsconfig.oracle-check.json');
      const tsconfig = {
        compilerOptions: {
          strict: true,
          noEmit: true,
          target: 'ES2022',
          module: 'ESNext',
          moduleResolution: 'bundler',
          skipLibCheck: true,
          paths: {
            '@graphql-typed-document-node/core': [tdnTypes],
            graphql: [graphqlTypes],
            'graphql-tag': [graphqlTagTypes],
            'graphql-request': [graphqlRequestTypes],
            '@vue/apollo-composable': [vueApolloStub],
            vue: [vueStub],
            '@apollo/client': [apolloClientStub],
            '@apollo/client/cache': [apolloClientCacheStub],
          },
        },
        include: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
      };
      writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2));
      try {
        await execFileAsync(tscBin, ['-p', tsconfigPath, '--pretty', 'false'], {
          maxBuffer: 64 * 1024 * 1024,
        });
        results[dir] = { pass: true, errors: [] };
      } catch (err) {
        const text = `${err.stdout ?? ''}${err.stderr ?? ''}`;
        results[dir] = {
          pass: false,
          errors: text
            .split('\n')
            .filter(l => l.includes('error TS'))
            .slice(0, 20)
            .map(l => sanitizeHostPaths(l, [dir])),
        };
      } finally {
        rmSync(tsconfigPath, { force: true });
      }
    }),
  );
  return results;
}

function writeOutputMap(targetDir, outputs) {
  mkdirSync(targetDir, { recursive: true });
  const written = [];
  for (const [rel, content] of Object.entries(outputs).sort(([a], [b]) => a.localeCompare(b))) {
    const dest = join(targetDir, rel);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, content);
    written.push(dest);
  }
  return written;
}

async function cmdRecord(flags, ids) {
  const fixturesDir = resolve(REPO_ROOT, flags.fixtures ?? 'parity/fixtures');
  const report = [];
  for (const id of listFixtures(fixturesDir, ids)) {
    const dir = join(fixturesDir, id);
    const fx = loadFixture(dir);
    const outputs = await runUpstream(dir);
    const expectedDir = join(dir, 'expected');
    rmSync(expectedDir, { recursive: true, force: true });
    const written = writeOutputMap(expectedDir, outputs);

    let tscSummary = {};
    let ok = true;
    const tsWritten = written.filter(isTsFile);
    const hasSupportTs = fx.supportDir ? walkFilesSorted(fx.supportDir).some(isTsFile) : false;
    const hasConsumerTs = Boolean(fx.consumerPath && isTsFile(fx.consumerPath));
    const hasAnyTs = tsWritten.length > 0 || hasSupportTs || hasConsumerTs;
    if (fx.expectError) {
      tscSummary = {};
      ok = true;
    } else if (!hasAnyTs) {
      tscSummary = { project: { pass: true, errors: [] } };
      ok = true;
    } else if (
      (fx.mode === 'standard' ||
        fx.mode === 'introspection-roundtrip' ||
        fx.mode === 'vue-apollo' ||
        fx.mode === 'react-apollo') &&
      !fx.consumerPath &&
      !fx.supportDir
    ) {
      const tsc = await runTsc(tsWritten);
      tscSummary = Object.fromEntries(
        Object.entries(tsc).map(([file, r]) => [relative(expectedDir, file).replaceAll('\\', '/'), r]),
      );
      ok = Object.values(tsc).every(r => r.pass);
    } else {
      const checkDir = join(REPO_ROOT, 'parity', 'tmp', 'record-tsc', id);
      rmSync(checkDir, { recursive: true, force: true });
      writeOutputMap(checkDir, outputs);
      if (fx.supportDir) {
        for (const sf of walkFilesSorted(fx.supportDir)) {
          const rel = relative(fx.supportDir, sf);
          const dest = join(checkDir, rel);
          mkdirSync(dirname(dest), { recursive: true });
          copyFileSync(sf, dest);
        }
      }
      if (fx.consumerPath) {
        copyFileSync(fx.consumerPath, join(checkDir, 'consumer.ts'));
      }
      const resMap = await runTscProjectDirs([checkDir]);
      const r = resMap[checkDir];
      tscSummary = { project: r };
      ok = r.pass;
    }

    writeFileSync(
      join(expectedDir, 'oracle.json'),
      JSON.stringify({ upstream: versions(), mode: fx.mode, files: Object.keys(outputs).sort(), tsc: tscSummary }, null, 2) + '\n',
    );
    report.push({ id, mode: fx.mode, files: Object.keys(outputs).length, tsc_pass: ok });
    process.stderr.write(`recorded ${id} (${fx.mode}, ${Object.keys(outputs).length} files)${ok ? '' : ' (upstream output fails tsc!)'}\n`);
  }
  process.stdout.write(JSON.stringify({ upstream: versions(), fixtures: report }, null, 2) + '\n');
}

async function cmdLive(flags, ids) {
  const fixturesDir = resolve(REPO_ROOT, flags.fixtures ?? 'parity/fixtures');
  const outDir = resolve(flags.out ?? join(REPO_ROOT, 'parity', 'tmp', 'oracle'));
  const repeat = Math.max(1, Number(flags.repeat ?? 5));
  const fixtures = [];
  await upstreamGenerate();
  for (const id of listFixtures(fixturesDir, ids)) {
    const dir = join(fixturesDir, id);
    const runs = [];
    let outputs = null;
    for (let i = 0; i < repeat + 1; i++) {
      const t0 = performance.now();
      outputs = await runUpstream(dir);
      const dt = performance.now() - t0;
      if (i > 0) runs.push(dt);
    }
    const target = join(outDir, id);
    rmSync(target, { recursive: true, force: true });
    writeOutputMap(target, outputs);
    fixtures.push({ id, median_ms: median(runs), runs_ms: runs });
  }
  process.stdout.write(JSON.stringify({ upstream: versions(), repeat, fixtures }, null, 2) + '\n');
}

async function cmdBenchMonorepo(flags, positional) {
  const dir = resolve(REPO_ROOT, positional[0] ?? 'parity/tmp/bench-monorepo-1000');
  const repeat = Math.max(1, Number(flags.repeat ?? 2));
  const generate = await upstreamGenerate();
  const docsDir = join(dir, 'packages');
  const docFiles = walkFilesSorted(docsDir).filter(f => !f.endsWith('.generated.ts'));
  const schemaPath = join(dir, 'schema.graphql');
  const baseTypesPath = 'types.ts';
  const config = {
    schema: schemaPath,
    documents: docFiles,
    generates: {
      [join(dir, baseTypesPath)]: {
        plugins: ['typescript'],
        config: { useTypeImports: true, inlineFragmentTypes: 'combine' },
      },
      [dir + '/']: {
        preset: 'near-operation-file',
        presetConfig: {
          extension: '.generated.ts',
          baseTypesPath,
          folder: '__generated__',
          importTypesNamespace: 'Types',
        },
        plugins: ['typescript-operations'],
        config: { useTypeImports: true, inlineFragmentTypes: 'combine' },
      },
    },
    silent: true,
    cwd: ORACLE_DIR,
    pluginLoader: name => import(require.resolve(name)),
  };
  const runs = [];
  let fileCount = 0;
  for (let i = 0; i < repeat + 1; i++) {
    const t0 = performance.now();
    const files = await generate(config, false);
    const dt = performance.now() - t0;
    fileCount = files.length;
    if (i > 0) runs.push(dt);
  }
  process.stdout.write(
    JSON.stringify({ files: fileCount, repeat, median_ms: median(runs), runs_ms: runs }, null, 2) + '\n',
  );
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { flags, positional } = parseArgs(rest);
  switch (command) {
    case 'record':
      return cmdRecord(flags, positional);
    case 'live':
      return cmdLive(flags, positional);
    case 'bench-monorepo':
      return cmdBenchMonorepo(flags, positional);
    case 'tsc':
      process.stdout.write(JSON.stringify(await runTsc(positional.map(f => resolve(f))), null, 2) + '\n');
      return;
    case 'tsc-dir':
      process.stdout.write(
        JSON.stringify(await runTscProjectDirs(positional.map(d => resolve(d))), null, 2) + '\n',
      );
      return;
    case 'versions':
      process.stdout.write(JSON.stringify(versions(), null, 2) + '\n');
      return;
    default:
      process.stderr.write('usage: run-oracle.mjs <record|live|tsc|tsc-dir|versions> [...]\n');
      process.exit(2);
  }
}

main().catch(err => {
  process.stderr.write(`${err?.stack ?? err}\n`);
  process.exit(1);
});
