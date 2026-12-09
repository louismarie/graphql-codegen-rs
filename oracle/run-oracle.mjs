#!/usr/bin/env node
// Differential oracle for graphql-codegen-rs.
//
// Runs the OFFICIAL upstream `@graphql-codegen/cli` (with the `typescript` and
// `typescript-operations` plugins) programmatically on parity fixtures, and validates
// generated TypeScript with the official `tsc --noEmit --strict`.
//
// Fixture layout (see parity/manifest.json):
//   parity/fixtures/<id>/schema.graphql
//   parity/fixtures/<id>/operations.graphql   (optional)
//   parity/fixtures/<id>/config.json          (plugin options, shared by both plugins)
//
// Every fixture produces two upstream outputs, one per plugin, because since
// typescript-operations v5 the two plugins are standalone and emitting both into the same
// file produces duplicate identifiers (invalid TypeScript):
//   types.ts       <- plugins: [typescript]
//   operations.ts  <- plugins: [typescript-operations]
//
// Commands:
//   node oracle/run-oracle.mjs record [--fixtures parity/fixtures] [id...]
//       Regenerates the recorded golden outputs into parity/fixtures/<id>/expected/.
//   node oracle/run-oracle.mjs live --out <dir> [--fixtures parity/fixtures] [--repeat N] [id...]
//       Generates every fixture into <dir>/<id>/{types,operations}.ts and prints a JSON report
//       with the median in-process upstream generation time per fixture.
//   node oracle/run-oracle.mjs tsc <file.ts>...
//       Runs `tsc --noEmit --strict` on each file and prints a JSON report.
//   node oracle/run-oracle.mjs versions
//       Prints the exact upstream package versions as JSON.

import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ORACLE_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(ORACLE_DIR, '..');
const require = createRequire(import.meta.url);

const PLUGIN_OUTPUTS = [
  { file: 'types.ts', plugins: ['typescript'] },
  { file: 'operations.ts', plugins: ['typescript-operations'] },
];

const UPSTREAM_PACKAGES = [
  '@graphql-codegen/cli',
  '@graphql-codegen/typescript',
  '@graphql-codegen/typescript-operations',
  '@graphql-codegen/client-preset',
  'graphql',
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

function listFixtures(fixturesDir, only) {
  const ids = readdirSync(fixturesDir, { withFileTypes: true })
    .filter(d => d.isDirectory() && existsSync(join(fixturesDir, d.name, 'schema.graphql')))
    .map(d => d.name)
    .sort();
  return only.length ? ids.filter(id => only.includes(id)) : ids;
}

function loadFixture(dir) {
  const schemaPath = join(dir, 'schema.graphql');
  const opsPath = join(dir, 'operations.graphql');
  const configPath = join(dir, 'config.json');
  return {
    schemaPath,
    documentsPath: existsSync(opsPath) ? opsPath : null,
    config: existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {},
  };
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

/** Runs the official CLI once and returns { 'types.ts': content, 'operations.ts': content }. */
async function runUpstream(fixtureDir) {
  const generate = await upstreamGenerate();
  const fx = loadFixture(fixtureDir);
  const generates = {};
  for (const out of PLUGIN_OUTPUTS) {
    generates[join(fixtureDir, '__oracle__', out.file)] = { plugins: out.plugins, config: fx.config };
  }
  const config = {
    schema: fx.schemaPath,
    generates,
    silent: true,
    cwd: ORACLE_DIR,
    pluginLoader: name => import(require.resolve(name)),
  };
  if (fx.documentsPath) {
    config.documents = fx.documentsPath;
  }
  const files = await generate(config, false);
  const result = {};
  for (const f of files) {
    const base = f.filename.split(/[\\/]/).pop();
    result[base] = f.content;
  }
  return result;
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

async function runTsc(files) {
  const tscBin = join(ORACLE_DIR, 'node_modules', '.bin', 'tsc');
  const results = {};
  await Promise.all(
    files.map(async file => {
      try {
        await execFileAsync(tscBin, ['--noEmit', '--strict', '--target', 'es2022', '--pretty', 'false', file], {
          maxBuffer: 64 * 1024 * 1024,
        });
        results[file] = { pass: true, errors: [] };
      } catch (err) {
        const text = `${err.stdout ?? ''}${err.stderr ?? ''}`;
        results[file] = {
          pass: false,
          errors: text.split('\n').filter(l => l.includes('error TS')).slice(0, 20),
        };
      }
    }),
  );
  return results;
}

async function cmdRecord(flags, ids) {
  const fixturesDir = resolve(REPO_ROOT, flags.fixtures ?? 'parity/fixtures');
  const report = [];
  for (const id of listFixtures(fixturesDir, ids)) {
    const dir = join(fixturesDir, id);
    const outputs = await runUpstream(dir);
    const expectedDir = join(dir, 'expected');
    mkdirSync(expectedDir, { recursive: true });
    const written = [];
    for (const out of PLUGIN_OUTPUTS) {
      const content = outputs[out.file];
      if (typeof content !== 'string') {
        throw new Error(`${id}: upstream produced no ${out.file}`);
      }
      const target = join(expectedDir, out.file);
      writeFileSync(target, content);
      written.push(target);
    }
    const tsc = await runTsc(written);
    const tscSummary = Object.fromEntries(
      Object.entries(tsc).map(([file, r]) => [file.split(/[\\/]/).pop(), r]),
    );
    writeFileSync(
      join(expectedDir, 'oracle.json'),
      JSON.stringify({ upstream: versions(), tsc: tscSummary }, null, 2) + '\n',
    );
    const ok = Object.values(tsc).every(r => r.pass);
    report.push({ id, tsc_pass: ok });
    process.stderr.write(`recorded ${id}${ok ? '' : ' (upstream output fails tsc!)'}\n`);
  }
  process.stdout.write(JSON.stringify({ upstream: versions(), fixtures: report }, null, 2) + '\n');
}

async function cmdLive(flags, ids) {
  const fixturesDir = resolve(REPO_ROOT, flags.fixtures ?? 'parity/fixtures');
  const outDir = resolve(flags.out ?? join(REPO_ROOT, 'parity', 'tmp', 'oracle'));
  const repeat = Math.max(1, Number(flags.repeat ?? 5));
  const fixtures = [];
  // Warm-up: load graphql-js + plugins once so per-fixture timings are steady-state.
  await upstreamGenerate();
  for (const id of listFixtures(fixturesDir, ids)) {
    const dir = join(fixturesDir, id);
    const runs = [];
    let outputs = null;
    for (let i = 0; i < repeat + 1; i++) {
      const t0 = performance.now();
      outputs = await runUpstream(dir);
      const dt = performance.now() - t0;
      if (i > 0) runs.push(dt); // first run of each fixture is a warm-up
    }
    const target = join(outDir, id);
    mkdirSync(target, { recursive: true });
    for (const out of PLUGIN_OUTPUTS) {
      writeFileSync(join(target, out.file), outputs[out.file] ?? '');
    }
    fixtures.push({ id, median_ms: median(runs), runs_ms: runs });
  }
  process.stdout.write(JSON.stringify({ upstream: versions(), repeat, fixtures }, null, 2) + '\n');
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const { flags, positional } = parseArgs(rest);
  switch (command) {
    case 'record':
      return cmdRecord(flags, positional);
    case 'live':
      return cmdLive(flags, positional);
    case 'tsc':
      process.stdout.write(JSON.stringify(await runTsc(positional.map(f => resolve(f))), null, 2) + '\n');
      return;
    case 'versions':
      process.stdout.write(JSON.stringify(versions(), null, 2) + '\n');
      return;
    default:
      process.stderr.write('usage: run-oracle.mjs <record|live|tsc|versions> [...]\n');
      process.exit(2);
  }
}

main().catch(err => {
  process.stderr.write(`${err?.stack ?? err}\n`);
  process.exit(1);
});
