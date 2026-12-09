//! Port of the `@graphql-codegen/fragment-matcher` plugin (`possibleTypes.json` / `possibleTypes.ts` / `.js`).

use crate::config::CodegenConfig;
use crate::schema::{Schema, TypeDef};
use crate::{CodegenError, PluginOutput};

/// Output file format for `fragment-matcher`.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FragmentMatcherFormat {
    Json,
    Ts,
    Js,
}

impl FragmentMatcherFormat {
    pub fn from_output_path(path: Option<&str>) -> Result<Self, CodegenError> {
        let Some(p) = path else {
            return Ok(FragmentMatcherFormat::Ts);
        };
        let ext = std::path::Path::new(p)
            .extension()
            .and_then(|e| e.to_str())
            .map(|s| s.to_ascii_lowercase());
        match ext.as_deref() {
            Some("json") => Ok(FragmentMatcherFormat::Json),
            Some("ts" | "tsx") => Ok(FragmentMatcherFormat::Ts),
            Some("js" | "jsx") => Ok(FragmentMatcherFormat::Js),
            Some(other) => Err(CodegenError::Config(format!(
                "Plugin \"fragment-matcher\" requires extension to be one of ts, tsx, js, jsx, json (got .{other})!"
            ))),
            None => Ok(FragmentMatcherFormat::Ts),
        }
    }
}

fn locale_cmp(a: &str, b: &str) -> std::cmp::Ordering {
    a.to_ascii_lowercase()
        .cmp(&b.to_ascii_lowercase())
        .then_with(|| a.cmp(b))
}

fn json_escape_str(s: &str) -> String {
    serde_json::to_string(s).unwrap_or_else(|_| format!("\"{s}\""))
}

/// Emits the `fragment-matcher` plugin output matching `@graphql-codegen/fragment-matcher@8` byte-for-byte.
pub fn fragment_matcher_plugin(
    schema: &Schema,
    cfg: &CodegenConfig,
    output_path: Option<&str>,
) -> Result<PluginOutput, CodegenError> {
    let format = FragmentMatcherFormat::from_output_path(output_path)?;
    let module_kind = cfg.module.as_deref().unwrap_or("es2015");
    if module_kind == "commonjs" && format == FragmentMatcherFormat::Ts {
        return Err(CodegenError::Config(
            "Plugin \"fragment-matcher\" doesn't support commonjs modules combined with TypeScript!"
                .into(),
        ));
    }

    let apollo_version = cfg.apollo_client_version.unwrap_or(3);
    if apollo_version != 2 && apollo_version != 3 {
        return Err(CodegenError::Config(format!(
            "Unsupported apolloClientVersion {apollo_version} for fragment-matcher (expected 2 or 3)"
        )));
    }

    let mut abstract_types: Vec<(&str, &'static str, Vec<&str>)> = Vec::new();
    for t in &schema.types {
        if t.built_in || t.name.starts_with("__") {
            continue;
        }
        let kind = match &t.def {
            TypeDef::Interface(_) => "INTERFACE",
            TypeDef::Union(_) => {
                if cfg.federation && (t.name == "_Entity" || t.name == "_Any") {
                    continue;
                }
                "UNION"
            }
            _ => continue,
        };
        let mut possible: Vec<&str> = schema.possible_types(&t.name);
        if cfg.deterministic {
            possible.sort_by(|a, b| locale_cmp(a, b));
        }
        abstract_types.push((t.name.as_str(), kind, possible));
    }
    if cfg.deterministic {
        abstract_types.sort_by(|a, b| locale_cmp(a.0, b.0));
    }

    let json_content = if apollo_version == 2 {
        render_v2_json(&abstract_types)
    } else {
        render_v3_json(&abstract_types)
    };

    let content = match format {
        FragmentMatcherFormat::Json => json_content,
        FragmentMatcherFormat::Js => {
            let stmt = if module_kind == "es2015" {
                "export default"
            } else {
                "module.exports ="
            };
            format!("{stmt} {json_content}\n")
        }
        FragmentMatcherFormat::Ts => {
            let typename = if apollo_version == 2 {
                "IntrospectionResultData"
            } else {
                "PossibleTypesResultData"
            };
            let type_decl = if cfg.use_explicit_typing {
                format!("export type {typename} = {json_content};")
            } else if apollo_version == 2 {
                format!(
                    "export interface {typename} {{\n  __schema: {{\n    types: {{\n      kind: string;\n      name: string;\n      possibleTypes: {{\n        name: string;\n      }}[];\n    }}[];\n  }};\n}}"
                )
            } else {
                format!(
                    "export interface {typename} {{\n  possibleTypes: {{\n    [key: string]: string[]\n  }}\n}}"
                )
            };
            format!(
                "{type_decl}\nconst result: {typename} = {json_content};\nexport default result;\n"
            )
        }
    };

    Ok(PluginOutput {
        prepend: Vec::new(),
        content,
        append: Vec::new(),
    })
}

fn render_v3_json(abstract_types: &[(&str, &'static str, Vec<&str>)]) -> String {
    if abstract_types.is_empty() {
        return "{\n  \"possibleTypes\": {}\n}".to_string();
    }
    let mut out = String::from("{\n  \"possibleTypes\": {\n");
    for (idx, (name, _, possible)) in abstract_types.iter().enumerate() {
        out.push_str("    ");
        out.push_str(&json_escape_str(name));
        out.push_str(": ");
        if possible.is_empty() {
            out.push_str("[]");
        } else {
            out.push_str("[\n");
            for (pidx, p) in possible.iter().enumerate() {
                out.push_str("      ");
                out.push_str(&json_escape_str(p));
                if pidx + 1 < possible.len() {
                    out.push(',');
                }
                out.push('\n');
            }
            out.push_str("    ]");
        }
        if idx + 1 < abstract_types.len() {
            out.push(',');
        }
        out.push('\n');
    }
    out.push_str("  }\n}");
    out
}

fn render_v2_json(abstract_types: &[(&str, &'static str, Vec<&str>)]) -> String {
    if abstract_types.is_empty() {
        return "{\n  \"__schema\": {\n    \"types\": []\n  }\n}".to_string();
    }
    let mut out = String::from("{\n  \"__schema\": {\n    \"types\": [\n");
    for (idx, (name, kind, possible)) in abstract_types.iter().enumerate() {
        out.push_str("      {\n");
        out.push_str(&format!("        \"kind\": {},\n", json_escape_str(kind)));
        out.push_str(&format!("        \"name\": {},\n", json_escape_str(name)));
        out.push_str("        \"possibleTypes\": ");
        if possible.is_empty() {
            out.push_str("[]\n");
        } else {
            out.push_str("[\n");
            for (pidx, p) in possible.iter().enumerate() {
                out.push_str("          {\n");
                out.push_str(&format!("            \"name\": {}\n", json_escape_str(p)));
                out.push_str("          }");
                if pidx + 1 < possible.len() {
                    out.push(',');
                }
                out.push('\n');
            }
            out.push_str("        ]\n");
        }
        out.push_str("      }");
        if idx + 1 < abstract_types.len() {
            out.push(',');
        }
        out.push('\n');
    }
    out.push_str("    ]\n  }\n}");
    out
}
