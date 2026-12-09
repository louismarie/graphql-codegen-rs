//! External module mapper and `enumValues` parsing & import generation,
//! mirroring `@graphql-codegen/visitor-plugin-common` (`mappers.ts`, `imports.ts`, `enum-values.ts`).

use crate::config::{CodegenConfig, EnumValueScalar, EnumValuesConfig, EnumValuesEntry};
use crate::naming::convert_enum_type_name;
use crate::schema::{Schema, TypeDef};
use crate::CodegenError;
use std::collections::BTreeMap;

/// Parsed result of `parseMapper(mapper, gqlTypeName, suffix)`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ParsedMapper {
    pub is_external: bool,
    pub is_default: bool,
    pub source: String,
    pub ty: String,
    pub import: String,
}

fn add_suffix(element: &str, suffix: &str) -> String {
    match element.find('<') {
        Some(idx) => format!("{}{suffix}{}", &element[..idx], &element[idx..]),
        None => format!("{element}{suffix}"),
    }
}

/// Removes non-greedy `<...>` generic parameter lists from an import identifier.
fn strip_generics(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut rest = s;
    while let Some(open) = rest.find('<') {
        out.push_str(&rest[..open]);
        let after_open = &rest[open + 1..];
        if let Some(close) = after_open.find('>') {
            rest = &after_open[close + 1..];
        } else {
            out.push_str(&rest[open..]);
            return out;
        }
    }
    out.push_str(rest);
    out
}

/// `stripMapperTypeInterpolation`: trims and removes `<{...}>` placeholder generics.
pub fn strip_mapper_type_interpolation(identifier: &str) -> String {
    let trimmed = identifier.trim();
    if let Some(start) = trimmed.find("<{") {
        if let Some(rel_end) = trimmed[start + 2..].rfind("}>") {
            let end = start + 2 + rel_end + 2;
            return format!("{}{}", &trimmed[..start], &trimmed[end..]);
        }
    }
    trimmed.to_string()
}

fn split_as_alias(spec: &str) -> Option<(&str, &str)> {
    // Matches `/\s+as\s+/`
    let bytes = spec.as_bytes();
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i].is_ascii_whitespace() {
            let ws_start = i;
            while i < bytes.len() && bytes[i].is_ascii_whitespace() {
                i += 1;
            }
            if spec[i..].starts_with("as") {
                let after_as = i + 2;
                if after_as < bytes.len() && bytes[after_as].is_ascii_whitespace() {
                    let mut j = after_as;
                    while j < bytes.len() && bytes[j].is_ascii_whitespace() {
                        j += 1;
                    }
                    return Some((&spec[..ws_start], &spec[j..]));
                }
            }
        } else {
            i += 1;
        }
    }
    None
}

/// Port of upstream `parseMapper(mapper, gqlTypeName, suffix)`.
pub fn parse_mapper(
    mapper: &str,
    gql_type_name: Option<&str>,
    suffix: Option<&str>,
) -> ParsedMapper {
    if !mapper.contains('#') {
        return ParsedMapper {
            is_external: false,
            is_default: false,
            source: String::new(),
            ty: mapper.to_string(),
            import: String::new(),
        };
    }

    let is_scoped = mapper.contains("\\#");
    let cleaned = if is_scoped {
        mapper.replacen("\\#", "", 1)
    } else {
        mapper.to_string()
    };

    let hash_parts: Vec<&str> = cleaned.split('#').collect();
    let is_legacy = hash_parts.len() == 3;

    let (source, items_rest, is_namespace, is_default, has_alias) = if is_legacy {
        let src = if is_scoped {
            format!("#{}", hash_parts[0])
        } else {
            hash_parts[0].to_string()
        };
        let p1 = hash_parts[1];
        let p2 = hash_parts[2];
        let is_default = p1.trim() == "default" || p1.starts_with("default ");
        let has_alias = p1.contains(" as ");
        (
            src,
            vec![p1.to_string(), p2.to_string()],
            true,
            is_default,
            has_alias,
        )
    } else {
        let (raw_src, path) = cleaned.split_once('#').unwrap_or((&cleaned, ""));
        let src = if is_scoped {
            format!("#{raw_src}")
        } else {
            raw_src.to_string()
        };
        let is_namespace = path.contains('.');
        let is_default = path.trim() == "default" || path.starts_with("default ");
        let has_alias = path.contains(" as ");
        let rest = if is_namespace {
            path.split('.').map(String::from).collect()
        } else {
            vec![path.to_string()]
        };
        (src, rest, is_namespace, is_default, has_alias)
    };

    let maybe_suffix = |t: &str| -> String {
        match suffix {
            Some(suf) if !suf.is_empty() => add_suffix(t, suf),
            _ => t.to_string(),
        }
    };

    let (ty, import_element) = if is_namespace {
        let ns = items_rest.first().map(String::as_str).unwrap_or("");
        let ident = items_rest.get(1).map(String::as_str).unwrap_or("");
        (format!("{ns}.{ident}"), ns.to_string())
    } else if is_default {
        if has_alias {
            let spec = items_rest.first().map(String::as_str).unwrap_or("");
            if let Some((_, alias_type)) = split_as_alias(spec) {
                let t = maybe_suffix(alias_type);
                (t.clone(), t)
            } else {
                let t = maybe_suffix(gql_type_name.unwrap_or("null"));
                (t.clone(), t)
            }
        } else {
            let t = maybe_suffix(gql_type_name.unwrap_or("null"));
            (t.clone(), t)
        }
    } else if has_alias {
        let spec = items_rest.first().map(String::as_str).unwrap_or("");
        if let Some((imported_type, alias_type)) = split_as_alias(spec) {
            let t = maybe_suffix(alias_type);
            (t.clone(), format!("{imported_type} as {t}"))
        } else {
            let t = maybe_suffix(spec);
            (t.clone(), t)
        }
    } else {
        let ident = items_rest.first().map(String::as_str).unwrap_or("");
        let t = maybe_suffix(ident);
        let imp = match suffix {
            Some(suf) if !suf.is_empty() => format!("{ident} as {t}"),
            _ => t.clone(),
        };
        (t, imp)
    };

    ParsedMapper {
        is_external: true,
        is_default,
        source,
        ty,
        import: strip_generics(&import_element),
    }
}

/// Port of upstream `buildTypeImport({ identifier, source, useTypeImports, asDefault })`.
pub fn build_type_import(
    identifier: &str,
    source: &str,
    use_type_imports: bool,
    as_default: bool,
) -> String {
    if as_default {
        if use_type_imports {
            format!("import type {{ default as {identifier} }} from '{source}';")
        } else {
            format!("import {identifier} from '{source}';")
        }
    } else if use_type_imports {
        format!("import type {{ {identifier} }} from '{source}';")
    } else {
        format!("import {{ {identifier} }} from '{source}';")
    }
}

/// Port of upstream `buildMapperImport(source, types, useTypeImports)`.
pub fn build_mapper_import(
    source: &str,
    types: &[(String, bool)],
    use_type_imports: bool,
) -> Option<String> {
    if types.is_empty() {
        return None;
    }
    let default_type = types.iter().find(|(_, as_def)| *as_def);
    let mut named_types: Vec<String> = types
        .iter()
        .filter(|(_, as_def)| !*as_def)
        .map(|(id, _)| id.clone())
        .collect();

    if use_type_imports {
        if let Some((def_id, _)) = default_type {
            named_types.insert(0, format!("default as {def_id}"));
        }
        let named_imports = if !named_types.is_empty() {
            format!("{{ {} }}", named_types.join(", "))
        } else {
            String::new()
        };
        return Some(format!("import type {named_imports} from '{source}';"));
    }

    let named_imports = if !named_types.is_empty() {
        format!("{{ {} }}", named_types.join(", "))
    } else {
        String::new()
    };
    let default_import = default_type.map(|(id, _)| id.as_str()).unwrap_or("");
    let mut parts = Vec::new();
    if !default_import.is_empty() {
        parts.push(default_import);
    }
    if !named_imports.is_empty() {
        parts.push(named_imports.as_str());
    }
    Some(format!("import {} from '{source}';", parts.join(", ")))
}

/// Parsed entry for a single GraphQL enum in `enumValues`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ParsedEnumValue {
    pub is_default: bool,
    pub type_identifier: String,
    pub type_identifier_converted: String,
    pub source_file: Option<String>,
    pub source_identifier: Option<String>,
    pub import_identifier: Option<String>,
    pub mapped_values: Option<BTreeMap<String, EnumValueScalar>>,
}

/// Port of upstream `parseEnumValues`.
pub fn parse_enum_values(
    schema: &Schema,
    cfg: &CodegenConfig,
) -> Result<BTreeMap<String, ParsedEnumValue>, CodegenError> {
    let Some(raw) = &cfg.enum_values else {
        return Ok(BTreeMap::new());
    };
    let all_enums: Vec<&str> = schema
        .types
        .iter()
        .filter(|t| matches!(t.def, TypeDef::Enum(_)))
        .map(|t| t.name.as_str())
        .collect();

    match raw {
        EnumValuesConfig::File(file_path) => {
            let mut out = BTreeMap::new();
            for enum_name in all_enums {
                if enum_name.starts_with("__") {
                    continue;
                }
                let converted = convert_enum_type_name(cfg, enum_name);
                out.insert(
                    enum_name.to_string(),
                    ParsedEnumValue {
                        is_default: false,
                        type_identifier: enum_name.to_string(),
                        type_identifier_converted: converted,
                        source_file: Some(file_path.clone()),
                        source_identifier: Some(enum_name.to_string()),
                        import_identifier: Some(enum_name.to_string()),
                        mapped_values: None,
                    },
                );
            }
            Ok(out)
        }
        EnumValuesConfig::Map(map) => {
            let invalid: Vec<&str> = map
                .keys()
                .map(String::as_str)
                .filter(|k| !all_enums.contains(k))
                .collect();
            if !invalid.is_empty() {
                return Err(CodegenError::Config(format!(
                    "Invalid 'enumValues' mapping! The following types do not exist in your GraphQL schema: {}",
                    invalid.join(", ")
                )));
            }
            let mut out = BTreeMap::new();
            for (gql_id, entry) in map {
                let converted = convert_enum_type_name(cfg, gql_id);
                match entry {
                    EnumValuesEntry::External(pointer) => {
                        let mapper = parse_mapper(pointer, Some(gql_id), None);
                        out.insert(
                            gql_id.clone(),
                            ParsedEnumValue {
                                is_default: mapper.is_external && mapper.is_default,
                                type_identifier: gql_id.clone(),
                                type_identifier_converted: converted,
                                source_file: if mapper.is_external {
                                    Some(mapper.source)
                                } else {
                                    None
                                },
                                source_identifier: Some(mapper.ty),
                                import_identifier: if mapper.is_external {
                                    Some(mapper.import)
                                } else {
                                    None
                                },
                                mapped_values: None,
                            },
                        );
                    }
                    EnumValuesEntry::Map(values_map) => {
                        out.insert(
                            gql_id.clone(),
                            ParsedEnumValue {
                                is_default: false,
                                type_identifier: gql_id.clone(),
                                type_identifier_converted: converted,
                                source_file: None,
                                source_identifier: None,
                                import_identifier: None,
                                mapped_values: Some(values_map.clone()),
                            },
                        );
                    }
                }
            }
            Ok(out)
        }
    }
}

/// Port of upstream `getEnumsImports({ enumValues, useTypeImports })`.
pub fn get_enums_imports(
    enum_values: &BTreeMap<String, ParsedEnumValue>,
    use_type_imports: bool,
) -> Vec<String> {
    let mut out = Vec::new();
    for mapped in enum_values.values() {
        let Some(source_file) = &mapped.source_file else {
            continue;
        };
        if mapped.is_default {
            out.push(build_type_import(
                &mapped.type_identifier_converted,
                source_file,
                use_type_imports,
                true,
            ));
            continue;
        }
        let import_id = mapped.import_identifier.as_deref().unwrap_or("");
        let source_id = mapped.source_identifier.as_deref().unwrap_or("");
        let converted = mapped.type_identifier_converted.as_str();
        if import_id != source_id {
            let ident = if import_id.is_empty() {
                source_id
            } else {
                import_id
            };
            out.push(build_type_import(
                ident,
                source_file,
                use_type_imports,
                false,
            ));
            out.push(format!("import {converted} = {source_id};"));
        } else if source_id != converted {
            out.push(build_type_import(
                &format!("{source_id} as {converted}"),
                source_file,
                use_type_imports,
                false,
            ));
        } else {
            let ident = if import_id.is_empty() {
                source_id
            } else {
                import_id
            };
            out.push(build_type_import(
                ident,
                source_file,
                use_type_imports,
                false,
            ));
        }
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_external_and_internal_mappers() {
        let local = parse_mapper("string", Some("DateTime"), None);
        assert!(!local.is_external);
        assert_eq!(local.ty, "string");

        let named = parse_mapper("./scalars#DateTime", Some("DateTime"), None);
        assert!(named.is_external);
        assert!(!named.is_default);
        assert_eq!(named.source, "./scalars");
        assert_eq!(named.ty, "DateTime");
        assert_eq!(named.import, "DateTime");

        let aliased = parse_mapper("./models#UserRow as UserModel", Some("User"), None);
        assert_eq!(aliased.source, "./models");
        assert_eq!(aliased.ty, "UserModel");
        assert_eq!(aliased.import, "UserRow as UserModel");

        let suffixed = parse_mapper("./models#User", Some("User"), Some("Model"));
        assert_eq!(suffixed.ty, "UserModel");
        assert_eq!(suffixed.import, "User as UserModel");

        let def = parse_mapper("./context#default", Some("ContextType"), None);
        assert!(def.is_default);
        assert_eq!(def.ty, "ContextType");
        assert_eq!(def.import, "ContextType");

        let ns = parse_mapper("./models#Models.User", Some("User"), None);
        assert_eq!(ns.ty, "Models.User");
        assert_eq!(ns.import, "Models");

        let generic = parse_mapper("./models#Entity<{T}>", Some("User"), None);
        assert_eq!(generic.ty, "Entity<{T}>");
        assert_eq!(generic.import, "Entity");
    }

    #[test]
    fn builds_mapper_imports() {
        assert_eq!(
            build_mapper_import(
                "./models",
                &[("UserModel".into(), false), ("PostModel".into(), false)],
                false
            ),
            Some("import { UserModel, PostModel } from './models';".to_string())
        );
        assert_eq!(
            build_mapper_import("./context", &[("AppContext".into(), true)], true),
            Some("import type { default as AppContext } from './context';".to_string())
        );
    }
}
