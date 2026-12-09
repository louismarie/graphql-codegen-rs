//! Codegen configuration (the subset of upstream plugin options supported by the Rust engine).

use crate::schema::{Schema, TypeDef, BUILT_IN_SCALARS};
use crate::CodegenError;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

/// Scalar mapping: a single TypeScript type, or distinct input/output types.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(untagged)]
pub enum ScalarMapping {
    Single(String),
    Split { input: String, output: String },
}

impl ScalarMapping {
    pub fn input(&self) -> &str {
        match self {
            ScalarMapping::Single(t) => t,
            ScalarMapping::Split { input, .. } => input,
        }
    }

    pub fn output(&self) -> &str {
        match self {
            ScalarMapping::Single(t) => t,
            ScalarMapping::Split { output, .. } => output,
        }
    }
}

/// Plugin options shared by the `typescript` and `typescript-operations` plugins.
///
/// Unknown options are rejected instead of silently ignored so that an unsupported upstream
/// option never produces divergent output without notice.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct CodegenConfig {
    /// `typescript`: emit enums as string-literal unions instead of TypeScript enums.
    #[serde(default)]
    pub enums_as_types: bool,
    /// Custom scalar -> TypeScript type mappings.
    #[serde(default)]
    pub scalars: BTreeMap<String, ScalarMapping>,
    /// `typescript`: omit `__typename` from object types.
    #[serde(default)]
    pub skip_typename: bool,
    /// Make `__typename` non-optional (object types and operation results).
    #[serde(default)]
    pub non_optional_typename: bool,
}

impl CodegenConfig {
    pub fn validate(&self) -> Result<(), CodegenError> {
        for (name, mapping) in &self.scalars {
            for t in [mapping.input(), mapping.output()] {
                if t.contains('#') {
                    return Err(CodegenError::Config(format!(
                        "scalar \"{name}\": external module mappers (\"{t}\") are not supported"
                    )));
                }
                if t.trim().is_empty() {
                    return Err(CodegenError::Config(format!(
                        "scalar \"{name}\": mapping must not be empty"
                    )));
                }
            }
        }
        Ok(())
    }

    /// Parses a JSON plugin `config` object.
    pub fn from_json(text: &str) -> Result<Self, CodegenError> {
        let cfg: CodegenConfig =
            serde_json::from_str(text).map_err(|e| CodegenError::Config(e.to_string()))?;
        cfg.validate()?;
        Ok(cfg)
    }
}

/// One row of the resolved scalar table: (name, input TS type, output TS type).
pub type ScalarRow = (String, String, String);

/// `buildScalarsFromConfig`: built-in scalars first (in upstream default order), then the
/// custom scalars of the schema in sorted order; unmapped custom scalars become `unknown`.
pub fn scalar_table(schema: &Schema, cfg: &CodegenConfig, operations: bool) -> Vec<ScalarRow> {
    let default_for = |name: &str| -> Option<(&'static str, &'static str)> {
        match name {
            "ID" => Some((
                if operations {
                    "string | number"
                } else {
                    "string"
                },
                "string",
            )),
            "String" => Some(("string", "string")),
            "Boolean" => Some(("boolean", "boolean")),
            "Int" | "Float" => Some(("number", "number")),
            _ => None,
        }
    };
    let mut rows: Vec<ScalarRow> = Vec::new();
    let resolve = |name: &str| -> (String, String) {
        if let Some(m) = cfg.scalars.get(name) {
            if schema.is_scalar(name) {
                return (m.input().to_string(), m.output().to_string());
            }
        }
        match default_for(name) {
            Some((i, o)) => (i.to_string(), o.to_string()),
            None => ("unknown".to_string(), "unknown".to_string()),
        }
    };
    for name in BUILT_IN_SCALARS {
        let (i, o) = resolve(name);
        rows.push((name.to_string(), i, o));
    }
    for t in &schema.types {
        if matches!(t.def, TypeDef::Scalar) && !BUILT_IN_SCALARS.contains(&t.name.as_str()) {
            let (i, o) = resolve(&t.name);
            rows.push((t.name.clone(), i, o));
        }
    }
    rows
}
