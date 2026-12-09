//! Loader for `codegen.ts` / `codegen.js` / `codegen.mts` / `codegen.mjs` / `codegen.cjs` configs.
//!
//! Parses static TypeScript/JavaScript configuration objects directly in pure Rust (zero Node.js
//! startup overhead, supporting `import`, `type`, `as const`, `satisfies CodegenConfig`,
//! `export default { ... }`, `const config: CodegenConfig = { ... }; export default config;`,
//! `module.exports = { ... }`, comments, single/double quotes, unquoted keys, and trailing commas).
//!
//! If the config file uses dynamic JavaScript expressions (`process.env`, functions, spreads,
//! computed keys, etc.), automatically falls back to evaluating the module via `node`.

use serde_json::{Map, Number, Value};
use std::collections::HashMap;
use std::path::Path;
use std::process::Command;

/// Returns true if `path` has a JS/TS config file extension.
pub fn is_ts_or_js_config(path: &Path) -> bool {
    let ext = path
        .extension()
        .and_then(|e| e.to_str())
        .map(|s| s.to_ascii_lowercase());
    matches!(
        ext.as_deref(),
        Some("ts" | "mts" | "cts" | "js" | "mjs" | "cjs")
    )
}

/// Loads a `.ts`/`.js` codegen config file into a JSON [`Value`], trying the pure-Rust static
/// parser first and falling back to `node` for dynamic configs.
pub fn load_ts_or_js_config(path: &Path, raw: &str) -> Result<Value, String> {
    match parse_static_ts_config(raw) {
        Ok(val) => Ok(val),
        Err(static_err) => load_via_node(path).map_err(|node_err| {
            format!(
                "failed to parse {} statically ({static_err}) and Node.js fallback failed ({node_err})",
                path.display()
            )
        }),
    }
}

#[derive(Debug, Clone, PartialEq)]
enum Tok {
    LBrace,
    RBrace,
    LBracket,
    RBracket,
    Colon,
    Comma,
    Semi,
    Equals,
    Ident(String),
    Str(String),
    Num(String),
    Other(char),
}

fn tokenize(input: &str) -> Result<Vec<Tok>, String> {
    let bytes = input.as_bytes();
    let len = bytes.len();
    let mut i = 0usize;
    let mut out = Vec::new();

    while i < len {
        let b = bytes[i];
        if b.is_ascii_whitespace() {
            i += 1;
            continue;
        }
        // Line comment
        if b == b'/' && i + 1 < len && bytes[i + 1] == b'/' {
            i += 2;
            while i < len && bytes[i] != b'\n' {
                i += 1;
            }
            continue;
        }
        // Block comment
        if b == b'/' && i + 1 < len && bytes[i + 1] == b'*' {
            i += 2;
            while i + 1 < len && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                i += 1;
            }
            i = (i + 2).min(len);
            continue;
        }
        // Quoted strings ('...', "...", `...` without interpolation)
        if b == b'\'' || b == b'"' || b == b'`' {
            let quote = b;
            i += 1;
            let mut s = String::new();
            let mut closed = false;
            while i < len {
                let c = bytes[i];
                if quote == b'`' && c == b'$' && i + 1 < len && bytes[i + 1] == b'{' {
                    return Err("template literal interpolation requires dynamic evaluation".into());
                }
                if c == b'\\' {
                    if i + 1 >= len {
                        return Err("unterminated escape sequence".into());
                    }
                    let esc = bytes[i + 1];
                    match esc {
                        b'n' => s.push('\n'),
                        b'r' => s.push('\r'),
                        b't' => s.push('\t'),
                        b'\\' => s.push('\\'),
                        b'\'' => s.push('\''),
                        b'"' => s.push('"'),
                        b'`' => s.push('`'),
                        b'u' => {
                            let hex = input.get(i + 2..i + 6).ok_or("invalid unicode escape")?;
                            let code = u32::from_str_radix(hex, 16)
                                .map_err(|_| "invalid unicode escape")?;
                            let ch = char::from_u32(code).ok_or("invalid unicode scalar")?;
                            s.push(ch);
                            i += 6;
                            continue;
                        }
                        other => s.push(other as char),
                    }
                    i += 2;
                    continue;
                }
                if c == quote {
                    i += 1;
                    closed = true;
                    break;
                }
                if let Some(ch) = input.get(i..).and_then(|rest| rest.chars().next()) {
                    s.push(ch);
                    i += ch.len_utf8();
                } else {
                    i += 1;
                }
            }
            if !closed {
                return Err("unterminated string literal".into());
            }
            out.push(Tok::Str(s));
            continue;
        }
        // Numbers (including leading '-')
        if b.is_ascii_digit() || (b == b'-' && i + 1 < len && bytes[i + 1].is_ascii_digit()) {
            let start = i;
            if b == b'-' {
                i += 1;
            }
            while i < len && (bytes[i].is_ascii_digit() || bytes[i] == b'.') {
                i += 1;
            }
            out.push(Tok::Num(input[start..i].to_string()));
            continue;
        }
        // Identifiers
        if b.is_ascii_alphabetic() || b == b'_' || b == b'$' {
            let start = i;
            i += 1;
            while i < len
                && (bytes[i].is_ascii_alphanumeric() || bytes[i] == b'_' || bytes[i] == b'$')
            {
                i += 1;
            }
            out.push(Tok::Ident(input[start..i].to_string()));
            continue;
        }
        match b {
            b'{' => out.push(Tok::LBrace),
            b'}' => out.push(Tok::RBrace),
            b'[' => out.push(Tok::LBracket),
            b']' => out.push(Tok::RBracket),
            b':' => out.push(Tok::Colon),
            b',' => out.push(Tok::Comma),
            b';' => out.push(Tok::Semi),
            b'=' => out.push(Tok::Equals),
            other => out.push(Tok::Other(other as char)),
        }
        i += 1;
    }

    Ok(out)
}

struct Parser {
    tokens: Vec<Tok>,
    pos: usize,
    bindings: HashMap<String, Value>,
}

impl Parser {
    fn peek(&self) -> Option<&Tok> {
        self.tokens.get(self.pos)
    }

    fn peek_ident(&self, name: &str) -> bool {
        matches!(self.peek(), Some(Tok::Ident(s)) if s == name)
    }

    fn next(&mut self) -> Option<Tok> {
        let t = self.tokens.get(self.pos).cloned();
        if t.is_some() {
            self.pos += 1;
        }
        t
    }

    fn skip_semi(&mut self) {
        while matches!(self.peek(), Some(Tok::Semi)) {
            self.pos += 1;
        }
    }

    /// Skips a TypeScript type annotation after `:` up to `=` or `;` (balancing `<...>`, `(...)`, `{...}`, `[...]`).
    fn skip_type_until_equals(&mut self) -> Result<(), String> {
        let mut depth = 0usize;
        while let Some(tok) = self.peek() {
            match tok {
                Tok::Equals if depth == 0 => return Ok(()),
                Tok::LBrace | Tok::LBracket | Tok::Other('<') | Tok::Other('(') => {
                    depth += 1;
                    self.pos += 1;
                }
                Tok::RBrace | Tok::RBracket | Tok::Other('>') | Tok::Other(')') => {
                    depth = depth.saturating_sub(1);
                    self.pos += 1;
                }
                _ => {
                    self.pos += 1;
                }
            }
        }
        Err("expected `=` after type annotation".into())
    }

    /// Skips trailing `as ...` or `satisfies ...` type assertions.
    fn skip_type_assertions(&mut self) {
        while self.peek_ident("as") || self.peek_ident("satisfies") {
            self.pos += 1;
            let mut depth = 0usize;
            while let Some(tok) = self.peek() {
                match tok {
                    Tok::Comma | Tok::RBrace | Tok::RBracket | Tok::Semi if depth == 0 => break,
                    Tok::Ident(s)
                        if depth == 0
                            && (s == "as"
                                || s == "satisfies"
                                || s == "export"
                                || s == "const"
                                || s == "let"
                                || s == "var") =>
                    {
                        break
                    }
                    Tok::LBrace | Tok::LBracket | Tok::Other('<') | Tok::Other('(') => {
                        depth += 1;
                        self.pos += 1;
                    }
                    Tok::RBrace | Tok::RBracket | Tok::Other('>') | Tok::Other(')') => {
                        if depth == 0 {
                            break;
                        }
                        depth -= 1;
                        self.pos += 1;
                    }
                    _ => {
                        self.pos += 1;
                    }
                }
            }
        }
    }

    fn parse_value(&mut self, depth: usize) -> Result<Value, String> {
        if depth > 64 {
            return Err("config nesting depth exceeded".into());
        }
        let val = match self.peek().cloned() {
            Some(Tok::LBrace) => self.parse_object(depth + 1)?,
            Some(Tok::LBracket) => self.parse_array(depth + 1)?,
            Some(Tok::Str(s)) => {
                self.pos += 1;
                Value::String(s)
            }
            Some(Tok::Num(n)) => {
                self.pos += 1;
                if let Ok(i) = n.parse::<i64>() {
                    Value::Number(Number::from(i))
                } else if let Ok(f) = n.parse::<f64>() {
                    Number::from_f64(f)
                        .map(Value::Number)
                        .ok_or_else(|| format!("invalid number `{n}`"))?
                } else {
                    return Err(format!("invalid number `{n}`"));
                }
            }
            Some(Tok::Ident(id)) => {
                self.pos += 1;
                match id.as_str() {
                    "true" => Value::Bool(true),
                    "false" => Value::Bool(false),
                    "null" | "undefined" => Value::Null,
                    other => {
                        // Only resolve a static local binding if NOT followed by `.` or `(`
                        if matches!(self.peek(), Some(Tok::Other('.' | '('))) {
                            return Err(format!("dynamic expression starting with `{other}`"));
                        }
                        self.bindings
                            .get(other)
                            .cloned()
                            .ok_or_else(|| format!("unresolved identifier `{other}`"))?
                    }
                }
            }
            other => {
                return Err(format!("unexpected token in static config: {other:?}"));
            }
        };
        self.skip_type_assertions();
        Ok(val)
    }

    fn parse_object(&mut self, depth: usize) -> Result<Value, String> {
        if self.next() != Some(Tok::LBrace) {
            return Err("expected `{`".into());
        }
        let mut map = Map::new();
        while let Some(tok) = self.peek().cloned() {
            if tok == Tok::RBrace {
                self.pos += 1;
                return Ok(Value::Object(map));
            }
            let key = match tok {
                Tok::Str(s) => {
                    self.pos += 1;
                    s
                }
                Tok::Ident(s) => {
                    self.pos += 1;
                    s
                }
                Tok::Num(n) => {
                    self.pos += 1;
                    n
                }
                other => {
                    return Err(format!(
                        "unsupported object key token {other:?} (dynamic keys require node)"
                    ));
                }
            };
            if self.peek() == Some(&Tok::Colon) {
                self.pos += 1;
                let val = self.parse_value(depth)?;
                map.insert(key, val);
            } else if matches!(self.peek(), Some(Tok::Comma | Tok::RBrace)) {
                // Shorthand property `{ schema }` referring to a static const binding
                let val = self
                    .bindings
                    .get(&key)
                    .cloned()
                    .ok_or_else(|| format!("unresolved shorthand property `{key}`"))?;
                map.insert(key, val);
            } else {
                return Err(format!("expected `:` after key `{key}`"));
            }
            if self.peek() == Some(&Tok::Comma) {
                self.pos += 1;
            }
        }
        Err("unterminated object literal".into())
    }

    fn parse_array(&mut self, depth: usize) -> Result<Value, String> {
        if self.next() != Some(Tok::LBracket) {
            return Err("expected `[`".into());
        }
        let mut items = Vec::new();
        while let Some(tok) = self.peek() {
            if *tok == Tok::RBracket {
                self.pos += 1;
                return Ok(Value::Array(items));
            }
            items.push(self.parse_value(depth)?);
            if self.peek() == Some(&Tok::Comma) {
                self.pos += 1;
            }
        }
        Err("unterminated array literal".into())
    }

    fn skip_import_stmt(&mut self) {
        self.pos += 1; // `import`
        while let Some(tok) = self.peek() {
            match tok {
                Tok::Semi => {
                    self.pos += 1;
                    break;
                }
                Tok::Ident(s) if s == "from" => {
                    self.pos += 1;
                    if matches!(self.peek(), Some(Tok::Str(_))) {
                        self.pos += 1;
                    }
                    self.skip_semi();
                    break;
                }
                _ => {
                    self.pos += 1;
                }
            }
        }
    }

    fn parse_module(&mut self) -> Result<Value, String> {
        let mut exported: Option<Value> = None;

        while self.pos < self.tokens.len() {
            self.skip_semi();
            if self.pos >= self.tokens.len() {
                break;
            }
            // `import ... from '...';`
            if self.peek_ident("import") {
                self.skip_import_stmt();
                continue;
            }
            // `const|let|var name[: Type] = value;`
            if self.peek_ident("const") || self.peek_ident("let") || self.peek_ident("var") {
                self.pos += 1;
                let Some(Tok::Ident(name)) = self.next() else {
                    return Err("expected identifier after const/let/var".into());
                };
                if self.peek() == Some(&Tok::Colon) {
                    self.pos += 1;
                    self.skip_type_until_equals()?;
                }
                if self.next() != Some(Tok::Equals) {
                    return Err(format!("expected `=` in declaration of `{name}`"));
                }
                let val = self.parse_value(0)?;
                self.bindings.insert(name, val);
                self.skip_semi();
                continue;
            }
            // `export default <value>` or `export const config = ...`
            if self.peek_ident("export") {
                self.pos += 1;
                if self.peek_ident("default") {
                    self.pos += 1;
                    let val = self.parse_value(0)?;
                    exported = Some(val);
                    self.skip_semi();
                    continue;
                }
                if self.peek_ident("const") || self.peek_ident("let") || self.peek_ident("var") {
                    self.pos += 1;
                    let Some(Tok::Ident(name)) = self.next() else {
                        return Err("expected identifier after export const".into());
                    };
                    if self.peek() == Some(&Tok::Colon) {
                        self.pos += 1;
                        self.skip_type_until_equals()?;
                    }
                    if self.next() != Some(Tok::Equals) {
                        return Err(format!("expected `=` in exported `{name}`"));
                    }
                    let val = self.parse_value(0)?;
                    if name == "config" && exported.is_none() {
                        exported = Some(val.clone());
                    }
                    self.bindings.insert(name, val);
                    self.skip_semi();
                    continue;
                }
                return Err("unsupported export form".into());
            }
            // `module.exports = <value>`
            if self.peek_ident("module")
                && matches!(self.tokens.get(self.pos + 1), Some(Tok::Other('.')))
                && matches!(self.tokens.get(self.pos + 2), Some(Tok::Ident(s)) if s == "exports")
                && matches!(self.tokens.get(self.pos + 3), Some(Tok::Equals))
            {
                self.pos += 4;
                let val = self.parse_value(0)?;
                exported = Some(val);
                self.skip_semi();
                continue;
            }

            return Err(format!(
                "unsupported top-level construct starting with {:?}",
                self.peek()
            ));
        }

        exported.ok_or_else(|| "no default export or module.exports found".into())
    }
}

/// Parses a static TypeScript/JavaScript codegen configuration into a JSON [`Value`].
pub fn parse_static_ts_config(input: &str) -> Result<Value, String> {
    let tokens = tokenize(input)?;
    let mut parser = Parser {
        tokens,
        pos: 0,
        bindings: HashMap::new(),
    };
    let val = parser.parse_module()?;
    if !val.is_object() {
        return Err("exported codegen config must be an object".into());
    }
    Ok(val)
}

/// Evaluates a dynamic `.ts`/`.js` config file using `node` and parses its JSON output.
fn load_via_node(path: &Path) -> Result<Value, String> {
    let abs = std::fs::canonicalize(path)
        .map_err(|e| format!("failed to canonicalize {}: {e}", path.display()))?;
    let script = r#"
import { pathToFileURL } from 'node:url';
const mod = await import(pathToFileURL(process.argv[1]).href);
const cfg = mod.default?.default ?? mod.default ?? mod.config ?? mod;
process.stdout.write(JSON.stringify(cfg));
"#;
    let output = Command::new("node")
        .arg("--input-type=module")
        .arg("-e")
        .arg(script)
        .arg(&abs)
        .output()
        .map_err(|e| format!("failed to invoke `node`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(format!(
            "node exited with {}: {}",
            output.status,
            stderr.trim()
        ));
    }
    serde_json::from_slice(&output.stdout)
        .map_err(|e| format!("invalid JSON from node config loader: {e}"))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_static_codegen_ts_with_types_and_comments() {
        let src = r#"
import type { CodegenConfig } from '@graphql-codegen/cli';

// Main codegen configuration
const config: CodegenConfig = {
  schema: 'schema.graphql',
  documents: ['src/**/*.ts', 'src/**/*.vue'],
  config: {
    enumsAsTypes: true,
    typesPrefix: 'Gql',
    scalars: {
      DateTime: 'string',
    },
  },
  generates: {
    'src/generated/types.ts': {
      plugins: [
        { add: { content: '/* eslint-disable */' } },
        'typescript',
      ],
    },
  },
} satisfies CodegenConfig;

export default config;
"#;
        let val = parse_static_ts_config(src).expect("static ts parses");
        assert_eq!(val["schema"], "schema.graphql");
        assert_eq!(val["documents"][1], "src/**/*.vue");
        assert_eq!(val["config"]["enumsAsTypes"], true);
        assert_eq!(val["config"]["typesPrefix"], "Gql");
        assert_eq!(
            val["generates"]["src/generated/types.ts"]["plugins"][0]["add"]["content"],
            "/* eslint-disable */"
        );
    }

    #[test]
    fn parses_commonjs_module_exports() {
        let src = r#"
/* CommonJS config */
module.exports = {
  schema: ["base.graphql", "ext.graphql"],
  generates: {
    "out/types.ts": {
      plugins: ["typescript"],
    },
  },
};
"#;
        let val = parse_static_ts_config(src).expect("cjs parses");
        assert_eq!(val["schema"][0], "base.graphql");
        assert_eq!(val["schema"][1], "ext.graphql");
    }

    #[test]
    fn dynamic_config_triggers_fallback_error_from_static_parser() {
        let src = r#"
export default {
  schema: process.env.SCHEMA_URL || 'schema.graphql',
  generates: {},
};
"#;
        assert!(parse_static_ts_config(src).is_err());
    }
}
