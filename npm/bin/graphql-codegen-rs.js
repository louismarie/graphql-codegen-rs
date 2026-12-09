#!/usr/bin/env node
// Cross-platform npm CLI launcher for `graphql-codegen-rs`.
//
// Resolution order:
//   1. `GRAPHQL_CODEGEN_RS_BIN` environment variable override
//   2. Platform-specific optionalDependency (`@graphql-codegen-rs/<platform>-<arch>`)
//   3. Bundled vendor binary (`npm/vendor/<platform>-<arch>/graphql-codegen-rs[.exe]`)
//   4. Local workspace release build (`../target/release/graphql-codegen-rs[.exe]`)
//   5. `graphql-codegen-rs` already available on `PATH`

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const BIN_DIR = dirname(fileURLToPath(import.meta.url));
const PKG_DIR = resolve(BIN_DIR, '..');
const REPO_DIR = resolve(PKG_DIR, '..');
const EXE = process.platform === 'win32' ? 'graphql-codegen-rs.exe' : 'graphql-codegen-rs';

const PLATFORM_PACKAGES = {
  'linux-x64': '@graphql-codegen-rs/linux-x64',
  'linux-arm64': '@graphql-codegen-rs/linux-arm64',
  'darwin-arm64': '@graphql-codegen-rs/darwin-arm64',
  'darwin-x64': '@graphql-codegen-rs/darwin-x64',
  'win32-x64': '@graphql-codegen-rs/win32-x64',
};

function resolveBinary() {
  if (process.env.GRAPHQL_CODEGEN_RS_BIN) {
    return process.env.GRAPHQL_CODEGEN_RS_BIN;
  }

  const key = `${process.platform}-${process.arch}`;
  const optPkg = PLATFORM_PACKAGES[key];
  if (optPkg) {
    try {
      const require = createRequire(import.meta.url);
      const pkgJson = require.resolve(`${optPkg}/package.json`);
      const candidate = join(dirname(pkgJson), 'bin', EXE);
      if (existsSync(candidate)) {
        return candidate;
      }
    } catch {
      // Optional platform package not installed; fall through.
    }
  }

  const vendored = join(PKG_DIR, 'vendor', key, EXE);
  if (existsSync(vendored)) {
    return vendored;
  }

  const localRelease = join(REPO_DIR, 'target', 'release', EXE);
  if (existsSync(localRelease)) {
    return localRelease;
  }

  const localDebug = join(REPO_DIR, 'target', 'debug', EXE);
  if (existsSync(localDebug)) {
    return localDebug;
  }

  return EXE;
}

const bin = resolveBinary();
const result = spawnSync(bin, process.argv.slice(2), { stdio: 'inherit' });

if (result.error) {
  if (result.error.code === 'ENOENT') {
    process.stderr.write(
      `graphql-codegen-rs: could not locate native binary "${bin}" for ${process.platform}-${process.arch}.\n` +
        `Build from source with \`cargo build --release -p graphql_codegen-cli\` or set GRAPHQL_CODEGEN_RS_BIN.\n`,
    );
  } else {
    process.stderr.write(`graphql-codegen-rs: failed to spawn "${bin}": ${result.error.message}\n`);
  }
  process.exit(1);
}

if (result.signal) {
  process.kill(process.pid, result.signal);
}
process.exit(result.status ?? 0);
