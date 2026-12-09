#![forbid(unsafe_code)]

use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use thiserror::Error;

#[derive(Debug, Error)]
pub enum CodegenError {
    #[error("schema parse error: {0}")]
    Parse(String),
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct CodegenInput {
    pub schema: String,
    pub operations: String,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
pub struct CodegenOutput {
    pub typescript: String,
    pub emitted_symbols: Vec<String>,
}

fn map_scalar(name: &str) -> &'static str {
    match name {
        "ID" | "String" => "string",
        "Int" | "Float" => "number",
        "Boolean" => "boolean",
        _ => "unknown",
    }
}

fn gql_type_to_ts(raw: &str, scalars: &BTreeSet<String>) -> String {
    let trimmed = raw.trim();
    let (inner, non_null) = match trimmed.strip_suffix('!') {
        Some(s) => (s.trim(), true),
        None => (trimmed, false),
    };
    let base = if inner.starts_with('[') && inner.ends_with(']') {
        let elem = &inner[1..inner.len() - 1];
        format!("Array<{}>", gql_type_to_ts(elem, scalars))
    } else if scalars.contains(inner) {
        format!("Scalars['{inner}']['output']")
    } else {
        inner.to_string()
    };
    if non_null {
        base
    } else {
        format!("Maybe<{base}>")
    }
}

pub fn generate_typescript(input: &CodegenInput) -> Result<CodegenOutput, CodegenError> {
    let mut scalars: BTreeSet<String> = ["ID", "String", "Int", "Float", "Boolean"]
        .into_iter()
        .map(String::from)
        .collect();
    let mut enums: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut unions: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut objects: BTreeMap<String, Vec<(String, String)>> = BTreeMap::new();
    let mut emitted_symbols = Vec::new();

    let normalized_schema = input.schema.replace('\r', "");
    for raw_line in normalized_schema.lines() {
        let line = raw_line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        if let Some(rest) = line.strip_prefix("scalar ") {
            if let Some(name) = rest.split_whitespace().next() {
                scalars.insert(name.to_string());
            }
        } else if let Some(rest) = line.strip_prefix("enum ") {
            if let Some((head, body)) = rest.split_once('{') {
                let name = head.trim().to_string();
                let members: Vec<String> = body
                    .trim_end_matches('}')
                    .split_whitespace()
                    .map(String::from)
                    .collect();
                enums.insert(name, members);
            }
        } else if let Some(rest) = line.strip_prefix("union ") {
            if let Some((head, body)) = rest.split_once('=') {
                let name = head.trim().to_string();
                let members: Vec<String> = body
                    .split('|')
                    .map(|s| s.trim().to_string())
                    .filter(|s| !s.is_empty())
                    .collect();
                unions.insert(name, members);
            }
        } else if let Some(rest) = line
            .strip_prefix("type ")
            .or_else(|| line.strip_prefix("input "))
            .or_else(|| line.strip_prefix("interface "))
        {
            if let Some((head, body)) = rest.split_once('{') {
                let name = head
                    .split_whitespace()
                    .next()
                    .ok_or_else(|| CodegenError::Parse(line.to_string()))?
                    .to_string();
                let inner = body.trim_end_matches('}').trim();
                let mut fields = Vec::new();
                let tokens: Vec<&str> = inner.split_whitespace().collect();
                let mut i = 0;
                while i < tokens.len() {
                    if let Some(fname) = tokens[i].strip_suffix(':') {
                        let clean_name = fname.split('(').next().unwrap_or(fname).to_string();
                        if i + 1 < tokens.len() {
                            let ftype = tokens[i + 1].to_string();
                            fields.push((clean_name, ftype));
                            i += 2;
                            continue;
                        }
                    } else if tokens[i].contains('(') {
                        let fname = tokens[i].split('(').next().unwrap_or("").to_string();
                        while i < tokens.len() && !tokens[i].ends_with("):") {
                            i += 1;
                        }
                        if i + 1 < tokens.len() {
                            fields.push((fname, tokens[i + 1].to_string()));
                            i += 2;
                            continue;
                        }
                    }
                    i += 1;
                }
                objects.insert(name, fields);
            }
        }
    }

    let mut out = String::new();
    out.push_str("export type Maybe<T> = T | null;\n");
    out.push_str("export type InputMaybe<T> = Maybe<T>;\n");
    out.push_str(
        "export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };\n\n",
    );

    emitted_symbols.push("Scalars".to_string());
    out.push_str("export type Scalars = {\n");
    for s in &scalars {
        let ts = map_scalar(s);
        out.push_str(&format!("  {s}: {{ input: {ts}; output: {ts}; }};\n"));
    }
    out.push_str("};\n\n");

    for (name, members) in &enums {
        emitted_symbols.push(name.clone());
        out.push_str(&format!("export enum {name} {{\n"));
        for m in members {
            out.push_str(&format!("  {m} = '{m}',\n"));
        }
        out.push_str("}\n\n");
    }

    for (name, members) in &unions {
        emitted_symbols.push(name.clone());
        out.push_str(&format!(
            "export type {name} = {};\n\n",
            members.join(" | ")
        ));
    }

    for (name, fields) in &objects {
        emitted_symbols.push(name.clone());
        out.push_str(&format!("export type {name} = {{\n"));
        for (fname, ftype) in fields {
            let ts_ty = gql_type_to_ts(ftype, &scalars);
            out.push_str(&format!("  {fname}: {ts_ty};\n"));
        }
        out.push_str("};\n\n");
    }

    for raw_line in input.operations.replace('\r', "").lines() {
        let line = raw_line.trim();
        for (kw, suffix) in [
            ("query ", "Query"),
            ("mutation ", "Mutation"),
            ("subscription ", "Subscription"),
            ("fragment ", "Fragment"),
        ] {
            if let Some(rest) = line.strip_prefix(kw) {
                if let Some(raw_name) = rest
                    .split(|c: char| c.is_whitespace() || c == '(' || c == '{')
                    .next()
                {
                    if !raw_name.is_empty() {
                        let op_ty = format!("{raw_name}{suffix}");
                        emitted_symbols.push(op_ty.clone());
                        out.push_str(&format!("export type {op_ty} = Record<string, unknown>;\n"));
                        if suffix != "Fragment" {
                            let var_ty = format!("{raw_name}{suffix}Variables");
                            emitted_symbols.push(var_ty.clone());
                            out.push_str(&format!(
                                "export type {var_ty} = Exact<{{ [key: string]: never }}>;\n"
                            ));
                        }
                    }
                }
            }
        }
    }

    Ok(CodegenOutput {
        typescript: out,
        emitted_symbols,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use proptest::prelude::*;

    #[test]
    fn emits_scalars_enums_and_query_types() {
        let res = generate_typescript(&CodegenInput {
            schema: "enum Role { ADMIN USER }\ntype Query { role: Role! }\n".into(),
            operations: "query GetRole { role }\n".into(),
        })
        .expect("valid schema");
        assert!(res.emitted_symbols.contains(&"Role".to_string()));
        assert!(res.emitted_symbols.contains(&"GetRoleQuery".to_string()));
        assert!(res.typescript.contains("export enum Role"));
    }

    proptest! {
        #[test]
        fn never_panics_on_arbitrary_input(schema in ".*", ops in ".*") {
            let _ = generate_typescript(&CodegenInput { schema, operations: ops });
        }
    }
}
