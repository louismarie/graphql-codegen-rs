//! Low-level emission helpers mirroring visitor-plugin-common `utils.ts`
//! (`indent`, `transformComment`, `DeclarationBlock`, `stripTrailingSpaces`).

/// `indent(str, count)`: prefixes `count` levels of two spaces.
pub fn indent(s: &str, count: usize) -> String {
    let mut out = String::with_capacity(s.len() + count * 2);
    for _ in 0..count {
        out.push_str("  ");
    }
    out.push_str(s);
    out
}

/// `str.replace(/ +\n/g, '\n')`.
pub fn strip_trailing_spaces(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    let mut pending_spaces = 0usize;
    for c in s.chars() {
        match c {
            ' ' => pending_spaces += 1,
            '\n' => {
                pending_spaces = 0;
                out.push('\n');
            }
            other => {
                for _ in 0..pending_spaces {
                    out.push(' ');
                }
                pending_spaces = 0;
                out.push(other);
            }
        }
    }
    for _ in 0..pending_spaces {
        out.push(' ');
    }
    out
}

/// `transformComment(comment, indentLevel)` (JSDoc block from a description).
pub fn transform_comment(comment: Option<&str>, indent_level: usize) -> String {
    let Some(comment) = comment else {
        return String::new();
    };
    if comment.is_empty() {
        return String::new();
    }
    let comment = comment.replace("*/", "*\\/");
    let lines: Vec<&str> = comment.split('\n').collect();
    if let [only] = lines.as_slice() {
        return indent(&format!("/** {only} */\n"), indent_level);
    }
    let mut parts: Vec<String> = Vec::with_capacity(lines.len() + 2);
    parts.push(indent("/**", indent_level));
    for line in &lines {
        parts.push(indent(&format!(" * {line}"), indent_level));
    }
    parts.push(indent(" */\n", indent_level));
    strip_trailing_spaces(&parts.join("\n"))
}

/// `getNodeComment(node)`: description plus `@deprecated <reason>`, indented one level.
pub fn node_comment(description: Option<&str>, deprecation: Option<&str>) -> String {
    match deprecation {
        Some(reason) => {
            let text = match description {
                Some(d) if !d.is_empty() => format!("{d}\n@deprecated {reason}"),
                _ => format!("@deprecated {reason}"),
            };
            transform_comment(Some(&text), 1)
        }
        None => transform_comment(description, 1),
    }
}

/// `wrapWithSingleQuotes(value, skipNumericCheck)` from visitor-plugin-common `utils.ts`.
pub fn wrap_with_single_quotes(value: &str, is_number: bool, skip_numeric_check: bool) -> String {
    if is_number {
        return value.to_string();
    }
    if !skip_numeric_check {
        // Upstream: `!Number.isNaN(parseInt(value)) && parseFloat(value).toString() === value`
        if let Ok(parsed) = value.parse::<f64>() {
            if parsed.is_finite() {
                let formatted = if parsed.fract() == 0.0 && parsed.abs() < 1e20 {
                    format!("{}", parsed as i64)
                } else {
                    format!("{parsed}")
                };
                if formatted == value {
                    return value.to_string();
                }
            }
        }
    }
    format!("'{value}'")
}

/// Port of `DeclarationBlock` (JS truthiness: empty strings count as absent).
#[derive(Default)]
pub struct Decl {
    export: bool,
    kind: Option<&'static str>,
    name: Option<String>,
    name_generics: Option<String>,
    content: Option<String>,
    block: Option<String>,
    comment: Option<String>,
    block_transformer: Option<fn(String) -> String>,
}

fn truthy(s: &Option<String>) -> Option<&str> {
    s.as_deref().filter(|v| !v.is_empty())
}

impl Decl {
    pub fn new() -> Self {
        Decl::default()
    }

    pub fn export(mut self, export: bool) -> Self {
        self.export = export;
        self
    }

    pub fn kind(mut self, kind: &'static str) -> Self {
        self.kind = Some(kind);
        self
    }

    pub fn name(mut self, name: impl Into<String>) -> Self {
        self.name = Some(name.into());
        self
    }

    pub fn name_generics(mut self, generics: impl Into<String>) -> Self {
        self.name_generics = Some(generics.into());
        self
    }

    pub fn comment(mut self, comment: Option<&str>) -> Self {
        if let Some(c) = comment.filter(|c| !c.is_empty()) {
            self.comment = Some(transform_comment(Some(c), 0));
        }
        self
    }

    pub fn content(mut self, content: impl Into<String>) -> Self {
        self.content = Some(content.into());
        self
    }

    pub fn block(mut self, block: impl Into<String>) -> Self {
        self.block = Some(block.into());
        self
    }

    pub fn block_transformer(mut self, f: fn(String) -> String) -> Self {
        self.block_transformer = Some(f);
        self
    }

    pub fn string(&self) -> String {
        let transform = |b: String| match self.block_transformer {
            Some(f) => f(b),
            None => b,
        };
        let mut result = String::new();
        if self.export {
            result.push_str("export ");
        }
        if let Some(kind) = self.kind {
            let extra = if matches!(kind, "type" | "const" | "var" | "let") {
                "= "
            } else {
                ""
            };
            let name = match &self.name {
                Some(n) if !n.is_empty() => {
                    let g = self.name_generics.as_deref().unwrap_or("");
                    format!("{n}{g} ")
                }
                _ => String::new(),
            };
            result.push_str(kind);
            result.push(' ');
            result.push_str(&name);
            result.push_str(extra);
        }
        if let Some(block) = truthy(&self.block) {
            if let Some(content) = truthy(&self.content) {
                result.push_str(content);
            }
            let joined = format!("{{\n{block}\n}}");
            result.push_str(&transform(joined));
        } else if let Some(content) = truthy(&self.content) {
            result.push_str(content);
        } else if self.kind.is_some() {
            result.push_str(&transform("{}".to_string()));
        }
        let terminator = match self.kind {
            Some("interface" | "enum" | "namespace" | "function") => "",
            _ => ";",
        };
        let mut full = self.comment.clone().unwrap_or_default();
        full.push_str(&result);
        full.push_str(terminator);
        full.push('\n');
        strip_trailing_spaces(&full)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn multi_line_comment_matches_upstream() {
        assert_eq!(
            transform_comment(Some("a\n\nb"), 1),
            "  /**\n   * a\n   *\n   * b\n   */\n"
        );
        assert_eq!(transform_comment(Some("x */ y"), 0), "/** x *\\/ y */\n");
    }

    #[test]
    fn declaration_block_shapes() {
        let d = Decl::new()
            .export(true)
            .kind("type")
            .name("A")
            .block("  a: string;");
        assert_eq!(d.string(), "export type A = {\n  a: string;\n};\n");
        let e = Decl::new()
            .export(true)
            .kind("enum")
            .name("E")
            .block("  X = 'X'");
        assert_eq!(e.string(), "export enum E {\n  X = 'X'\n}\n");
    }
}
