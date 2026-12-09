//! Minimal, panic-free YAML subset parser for `codegen.yml` / `codegen.yaml` files.
//!
//! Supports the YAML constructs used in GraphQL Code Generator configs:
//! - Block mappings (`key: value` and nested indented mappings)
//! - Block sequences (`- item`, including nested mappings inside sequence items)
//! - Flow sequences (`[a, b]`) and flow mappings (`{ a: b }`)
//! - Quoted strings (`'...'`, `"..."`), unquoted strings, booleans, null, numbers
//! - `#` line and inline comments (outside quotes)
//! - Document markers (`---`, `...`)

use serde_json::{Map, Number, Value};

#[derive(Debug, Clone)]
struct Line {
    line_no: usize,
    indent: usize,
    text: String,
}

pub fn parse_yaml_or_json(input: &str) -> Result<Value, String> {
    let trimmed = input.trim();
    if trimmed.is_empty() {
        return Ok(Value::Object(Map::new()));
    }
    if trimmed.starts_with('{') || trimmed.starts_with('[') {
        if let Ok(val) = serde_json::from_str::<Value>(trimmed) {
            return Ok(val);
        }
    }

    let lines = preprocess_lines(input)?;
    if lines.is_empty() {
        return Ok(Value::Object(Map::new()));
    }
    let mut idx = 0usize;
    let base_indent = lines[0].indent;
    let val = parse_block(&lines, &mut idx, base_indent)?;
    if idx < lines.len() {
        return Err(format!(
            "line {}: unexpected trailing YAML content: {}",
            lines[idx].line_no, lines[idx].text
        ));
    }
    Ok(val)
}

fn preprocess_lines(input: &str) -> Result<Vec<Line>, String> {
    let mut out = Vec::new();
    for (i, raw) in input.lines().enumerate() {
        let line_no = i + 1;
        let without_cr = raw.strip_suffix('\r').unwrap_or(raw);
        let stripped = strip_comment(without_cr);
        if stripped.trim().is_empty() {
            continue;
        }
        let trimmed = stripped.trim();
        if trimmed == "---" || trimmed == "..." {
            continue;
        }
        let mut indent = 0usize;
        for b in stripped.bytes() {
            match b {
                b' ' => indent += 1,
                b'\t' => {
                    return Err(format!(
                        "line {line_no}: tabs are not allowed for YAML indentation"
                    ));
                }
                _ => break,
            }
        }
        out.push(Line {
            line_no,
            indent,
            text: stripped[indent..].trim_end().to_string(),
        });
    }
    Ok(out)
}

fn strip_comment(line: &str) -> &str {
    let bytes = line.as_bytes();
    let mut in_single = false;
    let mut in_double = false;
    let mut i = 0usize;
    while i < bytes.len() {
        let b = bytes[i];
        if in_single {
            if b == b'\'' {
                if i + 1 < bytes.len() && bytes[i + 1] == b'\'' {
                    i += 2;
                    continue;
                }
                in_single = false;
            }
        } else if in_double {
            if b == b'\\' {
                i += 2;
                continue;
            }
            if b == b'"' {
                in_double = false;
            }
        } else {
            match b {
                b'\'' => in_single = true,
                b'"' => in_double = true,
                b'#' if i == 0 || bytes[i - 1].is_ascii_whitespace() => {
                    return &line[..i];
                }
                _ => {}
            }
        }
        i += 1;
    }
    line
}

fn is_seq_item(text: &str) -> bool {
    text == "-" || text.starts_with("- ")
}

fn parse_block(lines: &[Line], idx: &mut usize, indent: usize) -> Result<Value, String> {
    let Some(first) = lines.get(*idx) else {
        return Ok(Value::Null);
    };
    if is_seq_item(&first.text) {
        parse_sequence(lines, idx, indent)
    } else {
        parse_mapping(lines, idx, indent)
    }
}

fn parse_sequence(lines: &[Line], idx: &mut usize, indent: usize) -> Result<Value, String> {
    let mut items = Vec::new();
    while let Some(line) = lines.get(*idx) {
        if line.indent < indent {
            break;
        }
        if line.indent > indent {
            return Err(format!(
                "line {}: unexpected indentation in sequence",
                line.line_no
            ));
        }
        if !is_seq_item(&line.text) {
            break;
        }
        let rest = line.text.strip_prefix('-').unwrap_or("").trim_start();
        let item_line_no = line.line_no;
        *idx += 1;

        if rest.is_empty() {
            if let Some(next) = lines.get(*idx) {
                if next.indent > indent {
                    let next_indent = next.indent;
                    items.push(parse_block(lines, idx, next_indent)?);
                } else {
                    items.push(Value::Null);
                }
            } else {
                items.push(Value::Null);
            }
        } else if let Some((k, v)) = split_key_value(rest) {
            // Inline mapping entry inside a sequence item, e.g. `- typescript: ...`
            let mut map = Map::new();
            let key = unquote_key(k, item_line_no)?;
            let val = if v.is_empty() {
                if let Some(next) = lines.get(*idx) {
                    if next.indent > indent {
                        let next_indent = next.indent;
                        parse_block(lines, idx, next_indent)?
                    } else {
                        Value::Null
                    }
                } else {
                    Value::Null
                }
            } else {
                parse_scalar_or_flow(v, item_line_no)?
            };
            map.insert(key, val);

            // Continue reading sibling keys at the nested indent level if present
            if let Some(next) = lines.get(*idx) {
                if next.indent > indent && !is_seq_item(&next.text) {
                    let nested_indent = next.indent;
                    if let Value::Object(extra) = parse_mapping(lines, idx, nested_indent)? {
                        for (ek, ev) in extra {
                            map.insert(ek, ev);
                        }
                    }
                }
            }
            items.push(Value::Object(map));
        } else {
            items.push(parse_scalar_or_flow(rest, item_line_no)?);
        }
    }
    Ok(Value::Array(items))
}

fn parse_mapping(lines: &[Line], idx: &mut usize, indent: usize) -> Result<Value, String> {
    let mut map = Map::new();
    while let Some(line) = lines.get(*idx) {
        if line.indent < indent {
            break;
        }
        if line.indent > indent {
            return Err(format!(
                "line {}: unexpected indentation in mapping",
                line.line_no
            ));
        }
        if is_seq_item(&line.text) {
            break;
        }
        let Some((raw_key, raw_val)) = split_key_value(&line.text) else {
            return Err(format!(
                "line {}: expected `key: value`, found `{}`",
                line.line_no, line.text
            ));
        };
        let key = unquote_key(raw_key, line.line_no)?;
        let line_no = line.line_no;
        *idx += 1;

        let val = if raw_val.is_empty() {
            if let Some(next) = lines.get(*idx) {
                if next.indent > indent {
                    let next_indent = next.indent;
                    parse_block(lines, idx, next_indent)?
                } else if next.indent == indent && is_seq_item(&next.text) {
                    // YAML allows sequence items aligned with the mapping key:
                    // plugins:
                    // - typescript
                    parse_sequence(lines, idx, indent)?
                } else {
                    Value::Null
                }
            } else {
                Value::Null
            }
        } else {
            parse_scalar_or_flow(raw_val, line_no)?
        };
        map.insert(key, val);
    }
    Ok(Value::Object(map))
}

fn split_key_value(text: &str) -> Option<(&str, &str)> {
    let bytes = text.as_bytes();
    let mut in_single = false;
    let mut in_double = false;
    let mut i = 0usize;
    while i < bytes.len() {
        let b = bytes[i];
        if in_single {
            if b == b'\'' {
                if i + 1 < bytes.len() && bytes[i + 1] == b'\'' {
                    i += 2;
                    continue;
                }
                in_single = false;
            }
        } else if in_double {
            if b == b'\\' {
                i += 2;
                continue;
            }
            if b == b'"' {
                in_double = false;
            }
        } else {
            match b {
                b'\'' => in_single = true,
                b'"' => in_double = true,
                b':' => {
                    let at_end = i + 1 == bytes.len();
                    let followed_by_space = !at_end && bytes[i + 1].is_ascii_whitespace();
                    if at_end || followed_by_space {
                        let key = text[..i].trim();
                        let val = text[i + 1..].trim();
                        return Some((key, val));
                    }
                }
                _ => {}
            }
        }
        i += 1;
    }
    None
}

fn unquote_key(raw: &str, line_no: usize) -> Result<String, String> {
    let s = raw.trim();
    if s.is_empty() {
        return Err(format!("line {line_no}: empty mapping key"));
    }
    if (s.starts_with('"') && s.ends_with('"')) || (s.starts_with('\'') && s.ends_with('\'')) {
        unquote_string(s, line_no)
    } else {
        Ok(s.to_string())
    }
}

fn unquote_string(s: &str, line_no: usize) -> Result<String, String> {
    if s.len() < 2 {
        return Err(format!("line {line_no}: unterminated string"));
    }
    if s.starts_with('"') {
        serde_json::from_str::<String>(s)
            .map_err(|e| format!("line {line_no}: invalid double-quoted string: {e}"))
    } else if s.starts_with('\'') {
        let inner = &s[1..s.len() - 1];
        Ok(inner.replace("''", "'"))
    } else {
        Ok(s.to_string())
    }
}

fn parse_scalar_or_flow(raw: &str, line_no: usize) -> Result<Value, String> {
    let s = raw.trim();
    if s.is_empty() {
        return Ok(Value::Null);
    }
    if s.starts_with('[') && s.ends_with(']') {
        return parse_flow_seq(&s[1..s.len() - 1], line_no);
    }
    if s.starts_with('{') && s.ends_with('}') {
        return parse_flow_map(&s[1..s.len() - 1], line_no);
    }
    if (s.starts_with('"') && s.ends_with('"')) || (s.starts_with('\'') && s.ends_with('\'')) {
        return Ok(Value::String(unquote_string(s, line_no)?));
    }
    match s {
        "true" | "True" | "TRUE" => return Ok(Value::Bool(true)),
        "false" | "False" | "FALSE" => return Ok(Value::Bool(false)),
        "null" | "Null" | "NULL" | "~" => return Ok(Value::Null),
        _ => {}
    }
    if let Ok(n) = s.parse::<i64>() {
        return Ok(Value::Number(Number::from(n)));
    }
    if let Ok(f) = s.parse::<f64>() {
        if let Some(n) = Number::from_f64(f) {
            return Ok(Value::Number(n));
        }
    }
    Ok(Value::String(s.to_string()))
}

fn split_flow_items(inner: &str) -> Vec<&str> {
    let mut parts = Vec::new();
    let bytes = inner.as_bytes();
    let mut in_single = false;
    let mut in_double = false;
    let mut depth = 0usize;
    let mut start = 0usize;
    let mut i = 0usize;
    while i < bytes.len() {
        let b = bytes[i];
        if in_single {
            if b == b'\'' {
                in_single = false;
            }
        } else if in_double {
            if b == b'\\' {
                i += 2;
                continue;
            }
            if b == b'"' {
                in_double = false;
            }
        } else {
            match b {
                b'\'' => in_single = true,
                b'"' => in_double = true,
                b'[' | b'{' => depth += 1,
                b']' | b'}' => depth = depth.saturating_sub(1),
                b',' if depth == 0 => {
                    let part = inner[start..i].trim();
                    if !part.is_empty() {
                        parts.push(part);
                    }
                    start = i + 1;
                }
                _ => {}
            }
        }
        i += 1;
    }
    let tail = inner[start..].trim();
    if !tail.is_empty() {
        parts.push(tail);
    }
    parts
}

fn parse_flow_seq(inner: &str, line_no: usize) -> Result<Value, String> {
    let mut out = Vec::new();
    for item in split_flow_items(inner) {
        out.push(parse_scalar_or_flow(item, line_no)?);
    }
    Ok(Value::Array(out))
}

fn parse_flow_map(inner: &str, line_no: usize) -> Result<Value, String> {
    let mut map = Map::new();
    for entry in split_flow_items(inner) {
        let Some((k, v)) = split_key_value(entry) else {
            return Err(format!(
                "line {line_no}: expected `key: value` in flow mapping, found `{entry}`"
            ));
        };
        let key = unquote_key(k, line_no)?;
        let val = parse_scalar_or_flow(v, line_no)?;
        map.insert(key, val);
    }
    Ok(Value::Object(map))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_typical_codegen_yml() {
        let yml = r#"
# Example codegen config
schema: schema.graphql
documents:
  - "src/**/*.graphql"
  - operations.graphql
config:
  enumsAsTypes: true
  scalars:
    DateTime: string
    JSON: "Record<string, unknown>"
    BigInt: { input: string, output: bigint }
generates:
  src/generated/types.ts:
    plugins:
      - typescript
  src/generated/operations.ts:
    plugins: [typescript-operations]
    config:
      nonOptionalTypename: true
"#;
        let val = parse_yaml_or_json(yml).expect("valid yaml");
        assert_eq!(val["schema"], "schema.graphql");
        assert_eq!(val["documents"][0], "src/**/*.graphql");
        assert_eq!(val["config"]["enumsAsTypes"], true);
        assert_eq!(val["config"]["scalars"]["DateTime"], "string");
        assert_eq!(val["config"]["scalars"]["JSON"], "Record<string, unknown>");
        assert_eq!(val["config"]["scalars"]["BigInt"]["input"], "string");
        assert_eq!(val["config"]["scalars"]["BigInt"]["output"], "bigint");
        assert_eq!(
            val["generates"]["src/generated/types.ts"]["plugins"][0],
            "typescript"
        );
        assert_eq!(
            val["generates"]["src/generated/operations.ts"]["plugins"][0],
            "typescript-operations"
        );
        assert_eq!(
            val["generates"]["src/generated/operations.ts"]["config"]["nonOptionalTypename"],
            true
        );
    }

    #[test]
    fn parses_json_config() {
        let json =
            r#"{"schema":"schema.graphql","generates":{"out.ts":{"plugins":["typescript"]}}}"#;
        let val = parse_yaml_or_json(json).expect("valid json");
        assert_eq!(val["schema"], "schema.graphql");
        assert_eq!(val["generates"]["out.ts"]["plugins"][0], "typescript");
    }
}
