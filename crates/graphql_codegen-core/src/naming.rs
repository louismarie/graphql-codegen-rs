//! Naming helpers reproducing the upstream conventions exactly:
//! - `change-case` v5 `pascalCase` (word splitting + `_` before digit-leading words),
//! - visitor-plugin-common `convertName` (pascal-case each `_`-separated part),
//! - graphql-js `naturalCompare` (used by `lexicographicSortSchema`).

use crate::config::{CodegenConfig, NamingConvention};
use crate::CodegenError;
use std::cmp::Ordering;

/// Splits a string into words like `change-case` v5 `split()` for ASCII input.
fn split_words(value: &str) -> Vec<String> {
    let chars: Vec<char> = value.trim().chars().collect();
    let is_lower = |c: char| c.is_lowercase();
    let is_upper = |c: char| c.is_uppercase();
    let is_digit = |c: char| c.is_ascii_digit();
    const SEP: char = '\0';

    // SPLIT_LOWER_UPPER_RE = /([\p{Ll}\d])(\p{Lu})/g
    let mut pass1: Vec<char> = Vec::with_capacity(chars.len() * 2);
    let mut i = 0;
    while i < chars.len() {
        let c = chars[i];
        if i + 1 < chars.len() && (is_lower(c) || is_digit(c)) && is_upper(chars[i + 1]) {
            pass1.push(c);
            pass1.push(SEP);
            pass1.push(chars[i + 1]);
            i += 2;
        } else {
            pass1.push(c);
            i += 1;
        }
    }
    // SPLIT_UPPER_UPPER_RE = /(\p{Lu})([\p{Lu}][\p{Ll}])/g
    let mut pass2: Vec<char> = Vec::with_capacity(pass1.len() * 2);
    let mut i = 0;
    while i < pass1.len() {
        let c = pass1[i];
        if i + 2 < pass1.len() && is_upper(c) && is_upper(pass1[i + 1]) && is_lower(pass1[i + 2]) {
            pass2.push(c);
            pass2.push(SEP);
            pass2.push(pass1[i + 1]);
            pass2.push(pass1[i + 2]);
            i += 3;
        } else {
            pass2.push(c);
            i += 1;
        }
    }
    // DEFAULT_STRIP_REGEXP = /[^\p{L}\d]+/g -> "\0"
    let mut words: Vec<String> = Vec::new();
    let mut current = String::new();
    for c in pass2 {
        if c.is_alphabetic() || is_digit(c) {
            current.push(c);
        } else if !current.is_empty() {
            words.push(std::mem::take(&mut current));
        }
    }
    if !current.is_empty() {
        words.push(current);
    }
    words
}

/// `change-case` v5 `pascalCase`.
pub fn pascal_case(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    for (index, word) in split_words(input).iter().enumerate() {
        let mut chars = word.chars();
        let Some(first) = chars.next() else {
            continue;
        };
        if index > 0 && first.is_ascii_digit() {
            out.push('_');
            out.push(first);
        } else {
            out.extend(first.to_uppercase());
        }
        for c in chars {
            out.extend(c.to_lowercase());
        }
    }
    out
}

/// `change-case` v5 `camelCase`.
pub fn camel_case(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    for (index, word) in split_words(input).iter().enumerate() {
        if index == 0 {
            for c in word.chars() {
                out.extend(c.to_lowercase());
            }
        } else {
            let mut chars = word.chars();
            let Some(first) = chars.next() else {
                continue;
            };
            if first.is_ascii_digit() {
                out.push('_');
                out.push(first);
            } else {
                out.extend(first.to_uppercase());
            }
            for c in chars {
                out.extend(c.to_lowercase());
            }
        }
    }
    out
}

/// `change-case` v5 `constantCase` (`UPPER_SNAKE_CASE`).
pub fn constant_case(input: &str) -> String {
    split_words(input)
        .iter()
        .map(|w| w.to_uppercase())
        .collect::<Vec<_>>()
        .join("_")
}

/// `change-case` v5 `snakeCase` (`lower_snake_case`).
pub fn snake_case(input: &str) -> String {
    split_words(input)
        .iter()
        .map(|w| w.to_lowercase())
        .collect::<Vec<_>>()
        .join("_")
}

/// `change-case-all` `upperCase` (character-level uppercase, preserves separators).
pub fn upper_case(input: &str) -> String {
    input.to_uppercase()
}

/// `change-case-all` `lowerCase` (character-level lowercase, preserves separators).
pub fn lower_case(input: &str) -> String {
    input.to_lowercase()
}

/// `change-case-all` `upperCaseFirst`.
pub fn upper_case_first(input: &str) -> String {
    let mut chars = input.chars();
    let Some(first) = chars.next() else {
        return String::new();
    };
    let mut out = String::with_capacity(input.len());
    out.extend(first.to_uppercase());
    out.push_str(chars.as_str());
    out
}

/// `change-case-all` `lowerCaseFirst`.
pub fn lower_case_first(input: &str) -> String {
    let mut chars = input.chars();
    let Some(first) = chars.next() else {
        return String::new();
    };
    let mut out = String::with_capacity(input.len());
    out.extend(first.to_lowercase());
    out.push_str(chars.as_str());
    out
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum CaseFn {
    Keep,
    Pascal,
    Camel,
    Constant,
    Snake,
    Upper,
    Lower,
    UpperFirst,
    LowerFirst,
}

impl CaseFn {
    fn parse(spec: &str) -> Result<Self, CodegenError> {
        let trimmed = spec.trim();
        if trimmed == "keep" {
            return Ok(CaseFn::Keep);
        }
        let fn_name = match trimmed.split_once('#') {
            Some((module, name)) => {
                // Accept standard change-case packages
                let valid_mod = matches!(
                    module,
                    "change-case-all"
                        | "change-case"
                        | "pascal-case"
                        | "camel-case"
                        | "constant-case"
                        | "snake-case"
                        | "upper-case"
                        | "lower-case"
                        | "upper-case-first"
                        | "lower-case-first"
                );
                if !valid_mod {
                    return Err(CodegenError::Config(format!(
                        "unsupported namingConvention module \"{spec}\" (supported: keep, change-case-all#pascalCase|camelCase|constantCase|snakeCase|upperCase|lowerCase|upperCaseFirst|lowerCaseFirst, upper-case#upperCase, lower-case#lowerCase)"
                    )));
                }
                name
            }
            None => trimmed,
        };
        match fn_name {
            "pascalCase" => Ok(CaseFn::Pascal),
            "camelCase" => Ok(CaseFn::Camel),
            "constantCase" => Ok(CaseFn::Constant),
            "snakeCase" => Ok(CaseFn::Snake),
            "upperCase" => Ok(CaseFn::Upper),
            "lowerCase" => Ok(CaseFn::Lower),
            "upperCaseFirst" => Ok(CaseFn::UpperFirst),
            "lowerCaseFirst" => Ok(CaseFn::LowerFirst),
            _ => Err(CodegenError::Config(format!(
                "unsupported namingConvention function \"{spec}\""
            ))),
        }
    }

    fn apply(self, s: &str) -> String {
        match self {
            CaseFn::Keep => s.to_string(),
            CaseFn::Pascal => pascal_case(s),
            CaseFn::Camel => camel_case(s),
            CaseFn::Constant => constant_case(s),
            CaseFn::Snake => snake_case(s),
            CaseFn::Upper => upper_case(s),
            CaseFn::Lower => lower_case(s),
            CaseFn::UpperFirst => upper_case_first(s),
            CaseFn::LowerFirst => lower_case_first(s),
        }
    }
}

/// Validates a `namingConvention` configuration value.
pub fn validate_naming_convention(nc: &NamingConvention) -> Result<(), CodegenError> {
    match nc {
        NamingConvention::Single(s) => {
            let _ = CaseFn::parse(s)?;
            Ok(())
        }
        NamingConvention::Map(m) => {
            if let Some(t) = &m.type_names {
                let _ = CaseFn::parse(t)?;
            }
            if let Some(e) = &m.enum_values {
                let _ = CaseFn::parse(e)?;
            }
            Ok(())
        }
    }
}

fn convert_name_parts_with(input: &str, func: CaseFn, remove_underscore: bool) -> String {
    if func == CaseFn::Keep {
        return input.to_string();
    }
    if remove_underscore {
        return func.apply(input);
    }
    let mut out = String::with_capacity(input.len());
    for (i, part) in input.split('_').enumerate() {
        if i > 0 {
            out.push('_');
        }
        out.push_str(&func.apply(part));
    }
    out
}

/// Applies `config.namingConvention` matching upstream `visitor-plugin-common` `convertFactory`.
fn apply_naming_convention(
    cfg: &CodegenConfig,
    input: &str,
    is_enum_value: bool,
    opts_transform_underscore: Option<bool>,
) -> String {
    match &cfg.naming_convention {
        None => convert_name_parts_with(
            input,
            CaseFn::Pascal,
            opts_transform_underscore.unwrap_or(false),
        ),
        Some(NamingConvention::Single(spec)) => {
            let func = CaseFn::parse(spec).unwrap_or(CaseFn::Pascal);
            if func == CaseFn::Keep {
                return input.to_string();
            }
            convert_name_parts_with(input, func, opts_transform_underscore.unwrap_or(false))
        }
        Some(NamingConvention::Map(map)) => {
            let spec = if is_enum_value {
                map.enum_values.as_deref()
            } else {
                map.type_names.as_deref()
            };
            match spec {
                Some("keep") => input.to_string(),
                None => {
                    let tu = map.transform_underscore.unwrap_or(false)
                        || opts_transform_underscore.unwrap_or(false);
                    convert_name_parts_with(input, CaseFn::Pascal, tu)
                }
                Some(s) => {
                    let func = CaseFn::parse(s).unwrap_or(CaseFn::Pascal);
                    // Mirrors upstream `naming.js`: explicit per-category entry defaults
                    // `transformUnderscore` to `true` when `opts?.transformUnderscore` is unset.
                    let tu = opts_transform_underscore.unwrap_or(true);
                    convert_name_parts_with(input, func, tu)
                }
            }
        }
    }
}

/// Converts a GraphQL type/operation/fragment name using `namingConvention`, `typesPrefix`,
/// and `typesSuffix`.
pub fn convert_type_name(cfg: &CodegenConfig, input: &str) -> String {
    let core = apply_naming_convention(cfg, input, false, None);
    format!("{}{}{}", cfg.types_prefix, core, cfg.types_suffix)
}

/// Converts a name using `namingConvention` (`typeNames`) WITHOUT `typesPrefix`/`typesSuffix`.
pub fn convert_type_name_bare(cfg: &CodegenConfig, input: &str) -> String {
    apply_naming_convention(cfg, input, false, None)
}

/// Converts a name matching upstream `BaseVisitor.convertName(node, { prefix, suffix, useTypesPrefix, useTypesSuffix })`.
pub fn convert_name_with_opts(
    cfg: &CodegenConfig,
    input: &str,
    prefix: &str,
    suffix: &str,
    use_types_prefix: bool,
    use_types_suffix: bool,
) -> String {
    let joined = format!("{prefix}{input}{suffix}");
    let mut out = String::new();
    if use_types_prefix {
        out.push_str(&cfg.types_prefix);
    }
    out.push_str(&apply_naming_convention(cfg, &joined, false, None));
    if use_types_suffix {
        out.push_str(&cfg.types_suffix);
    }
    out
}

/// Computes the operation type suffix (`Query`/`Mutation`/`Subscription`, or `""` when omitted/deduped).
pub fn operation_type_suffix(
    cfg: &CodegenConfig,
    op_name: &str,
    op_pascal: &'static str,
) -> &'static str {
    if cfg.omit_operation_suffix
        || (cfg.dedupe_operation_suffix
            && op_name
                .to_ascii_lowercase()
                .ends_with(&op_pascal.to_ascii_lowercase()))
    {
        ""
    } else {
        op_pascal
    }
}

/// Computes the fragment type suffix (`Fragment`, or `""` when omitted/deduped).
pub fn fragment_type_suffix(cfg: &CodegenConfig, frag_name: &str) -> &'static str {
    operation_type_suffix(cfg, frag_name, "Fragment")
}

/// Computes the fragment document constant name (matching `BaseVisitor.getFragmentVariableName`).
pub fn fragment_variable_name(cfg: &CodegenConfig, frag_name: &str) -> String {
    let raw_suffix = cfg.fragment_variable_suffix_str();
    let suffix = if cfg.omit_operation_suffix {
        ""
    } else if cfg.dedupe_operation_suffix
        && frag_name.to_ascii_lowercase().ends_with("fragment")
        && raw_suffix.to_ascii_lowercase().starts_with("fragment")
    {
        &raw_suffix["fragment".len()..]
    } else {
        raw_suffix
    };
    convert_name_with_opts(
        cfg,
        frag_name,
        &cfg.fragment_variable_prefix,
        suffix,
        false,
        true,
    )
}

/// Computes the operation document constant name (matching `ClientSideBaseVisitor.getOperationVariableName`).
pub fn operation_variable_name(cfg: &CodegenConfig, op_name: &str) -> String {
    convert_name_with_opts(
        cfg,
        op_name,
        &cfg.document_variable_prefix,
        cfg.document_variable_suffix_str(),
        false,
        true,
    )
}

/// Converts an enum type name using `namingConvention`, `enumPrefix`, and `enumSuffix`.
pub fn convert_enum_type_name(cfg: &CodegenConfig, input: &str) -> String {
    let core = apply_naming_convention(cfg, input, false, None);
    let prefix = if cfg.enum_prefix_enabled() {
        cfg.types_prefix.as_str()
    } else {
        ""
    };
    let suffix = if cfg.enum_suffix_enabled() {
        cfg.types_suffix.as_str()
    } else {
        ""
    };
    format!("{prefix}{core}{suffix}")
}

/// Converts an enum member identifier for native `enum`, `const enum`, and `enumsAsConst`,
/// matching upstream `convertSchemaEnumToDeclarationBlockString` (`useTypesPrefix: false`,
/// `useTypesSuffix: true`).
pub fn convert_enum_member_name(
    cfg: &CodegenConfig,
    value: &str,
    transform_underscore: bool,
) -> String {
    let core = apply_naming_convention(cfg, value, true, Some(transform_underscore));
    let with_suffix = format!("{core}{}", cfg.types_suffix);
    if with_suffix
        .as_bytes()
        .first()
        .is_some_and(|b| b.is_ascii_digit())
    {
        format!("'{with_suffix}'")
    } else {
        with_suffix
    }
}

/// visitor-plugin-common default naming convention (`change-case-all#pascalCase`):
/// with `transform_underscore == false` every `_`-separated part is converted separately.
pub fn convert_name_with(input: &str, transform_underscore: bool) -> String {
    if transform_underscore {
        return pascal_case(input);
    }
    let mut out = String::with_capacity(input.len());
    for (i, part) in input.split('_').enumerate() {
        if i > 0 {
            out.push('_');
        }
        out.push_str(&pascal_case(part));
    }
    out
}

/// `convertName(name)` for type names (underscores preserved).
pub fn convert_name(input: &str) -> String {
    convert_name_with(input, false)
}

/// Enum member identifier as emitted by native/const enums.
pub fn enum_member_name(value: &str) -> String {
    let only_underscores = !value.is_empty() && value.bytes().all(|b| b == b'_');
    let converted = convert_name_with(value, !only_underscores);
    if converted
        .as_bytes()
        .first()
        .is_some_and(|b| b.is_ascii_digit())
    {
        format!("'{converted}'")
    } else {
        converted
    }
}

/// graphql-js `naturalCompare` (digit runs compared numerically).
pub fn natural_compare(a: &str, b: &str) -> Ordering {
    let a = a.as_bytes();
    let b = b.as_bytes();
    let (mut ai, mut bi) = (0usize, 0usize);
    while ai < a.len() && bi < b.len() {
        let ac = a[ai];
        let bc = b[bi];
        if ac.is_ascii_digit() && bc.is_ascii_digit() {
            // Mirrors the upstream loop: leading zeros stop number accumulation.
            let mut a_num: u128 = 0;
            loop {
                let digit = a.get(ai).copied().unwrap_or(b'0');
                ai += 1;
                a_num = a_num
                    .saturating_mul(10)
                    .saturating_add(u128::from(digit - b'0'));
                match a.get(ai) {
                    Some(d) if d.is_ascii_digit() && a_num > 0 => continue,
                    _ => break,
                }
            }
            let mut b_num: u128 = 0;
            loop {
                let digit = b.get(bi).copied().unwrap_or(b'0');
                bi += 1;
                b_num = b_num
                    .saturating_mul(10)
                    .saturating_add(u128::from(digit - b'0'));
                match b.get(bi) {
                    Some(d) if d.is_ascii_digit() && b_num > 0 => continue,
                    _ => break,
                }
            }
            match a_num.cmp(&b_num) {
                Ordering::Equal => {}
                other => return other,
            }
        } else {
            match ac.cmp(&bc) {
                Ordering::Equal => {
                    ai += 1;
                    bi += 1;
                }
                other => return other,
            }
        }
    }
    a.len().cmp(&b.len())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn pascal_case_matches_change_case_v5() {
        let cases = [
            ("getMEQuery", "GetMeQuery"),
            ("V2Item", "V2Item"),
            ("IN_PROGRESS", "InProgress"),
            ("Level2x", "Level2x"),
            ("abc2Def", "Abc2Def"),
            ("UUID", "Uuid"),
            ("JSONValue", "JsonValue"),
            ("xMLHttp", "XMlHttp"),
            ("a", "A"),
            ("__typename", "Typename"),
            ("Value2", "Value2"),
            ("GetActorQuery", "GetActorQuery"),
            ("order_Line", "OrderLine"),
            ("LEVEL_2", "Level_2"),
            ("", ""),
        ];
        for (input, expected) in cases {
            assert_eq!(pascal_case(input), expected, "input {input}");
        }
    }

    #[test]
    fn convert_name_keeps_underscores() {
        assert_eq!(convert_name("Order_Line"), "Order_Line");
        assert_eq!(convert_name("__typename"), "__Typename");
        assert_eq!(convert_name("Unnamed_1_Query"), "Unnamed_1_Query");
        assert_eq!(enum_member_name("__"), "__");
        assert_eq!(enum_member_name("IN_PROGRESS"), "InProgress");
    }

    #[test]
    fn natural_compare_orders_digit_runs_numerically() {
        assert_eq!(natural_compare("Value2", "Value10"), Ordering::Less);
        assert_eq!(natural_compare("a", "b"), Ordering::Less);
        assert_eq!(natural_compare("B", "a"), Ordering::Less);
        assert_eq!(natural_compare("abc", "ab"), Ordering::Greater);
        assert_eq!(natural_compare("x", "x"), Ordering::Equal);
    }
}
