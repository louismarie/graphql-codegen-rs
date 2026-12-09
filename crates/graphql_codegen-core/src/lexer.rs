//! Spec-compliant GraphQL lexer (GraphQL spec §2 "Language").
//!
//! Handles ignored tokens (unicode BOM, whitespace, line terminators, commas, `#` comments),
//! punctuators, names, int/float values, quoted strings with all escape forms (including
//! `\u{...}` variable-width escapes and surrogate pairs) and block strings with the spec's
//! indentation-stripping algorithm.

use crate::CodegenError;

#[derive(Debug, Clone, PartialEq)]
pub enum TokenKind {
    Bang,
    Dollar,
    Amp,
    ParenL,
    ParenR,
    Spread,
    Colon,
    Equals,
    At,
    BracketL,
    BracketR,
    BraceL,
    Pipe,
    BraceR,
    Name(String),
    Int(String),
    Float(String),
    String(String),
    BlockString(String),
    Eof,
}

impl TokenKind {
    pub fn describe(&self) -> String {
        match self {
            TokenKind::Bang => "\"!\"".into(),
            TokenKind::Dollar => "\"$\"".into(),
            TokenKind::Amp => "\"&\"".into(),
            TokenKind::ParenL => "\"(\"".into(),
            TokenKind::ParenR => "\")\"".into(),
            TokenKind::Spread => "\"...\"".into(),
            TokenKind::Colon => "\":\"".into(),
            TokenKind::Equals => "\"=\"".into(),
            TokenKind::At => "\"@\"".into(),
            TokenKind::BracketL => "\"[\"".into(),
            TokenKind::BracketR => "\"]\"".into(),
            TokenKind::BraceL => "\"{\"".into(),
            TokenKind::Pipe => "\"|\"".into(),
            TokenKind::BraceR => "\"}\"".into(),
            TokenKind::Name(n) => format!("Name \"{n}\""),
            TokenKind::Int(n) => format!("Int \"{n}\""),
            TokenKind::Float(n) => format!("Float \"{n}\""),
            TokenKind::String(_) => "String".into(),
            TokenKind::BlockString(_) => "BlockString".into(),
            TokenKind::Eof => "<EOF>".into(),
        }
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct Token {
    pub kind: TokenKind,
    pub line: usize,
    pub column: usize,
}

pub struct Lexer<'a> {
    src: &'a str,
    bytes: &'a [u8],
    pos: usize,
    line: usize,
    line_start: usize,
    first_line: usize,
    first_line_col_offset: usize,
}

impl<'a> Lexer<'a> {
    pub fn new(src: &'a str) -> Self {
        Self::new_with_offset(src, 1, 1)
    }

    /// Creates a lexer whose 1-based starting position is `(start_line, start_col)`.
    /// Useful when parsing GraphQL embedded inside `.ts`/`.tsx`/`.vue` template literals.
    pub fn new_with_offset(src: &'a str, start_line: usize, start_col: usize) -> Self {
        let base_line = start_line.max(1);
        let col_offset = start_col.saturating_sub(1);
        let mut lexer = Lexer {
            src,
            bytes: src.as_bytes(),
            pos: 0,
            line: base_line,
            line_start: 0,
            first_line: base_line,
            first_line_col_offset: col_offset,
        };
        // Skip a leading unicode BOM.
        if src.starts_with('\u{feff}') {
            lexer.pos = '\u{feff}'.len_utf8();
            lexer.line_start = lexer.pos;
        }
        lexer
    }

    fn column(&self, pos: usize) -> usize {
        let base = self
            .src
            .get(self.line_start..pos)
            .map(|s| s.chars().count())
            .unwrap_or(0)
            + 1;
        if self.line == self.first_line {
            base + self.first_line_col_offset
        } else {
            base
        }
    }

    fn error(&self, pos: usize, message: impl Into<String>) -> CodegenError {
        CodegenError::Syntax {
            line: self.line,
            column: self.column(pos),
            message: message.into(),
        }
    }

    fn peek_byte(&self, offset: usize) -> Option<u8> {
        self.bytes.get(self.pos + offset).copied()
    }

    fn newline(&mut self, next_pos: usize) {
        self.line += 1;
        self.line_start = next_pos;
    }

    fn skip_ignored(&mut self) {
        while let Some(b) = self.peek_byte(0) {
            match b {
                b' ' | b'\t' | b',' => self.pos += 1,
                b'\n' => {
                    self.pos += 1;
                    self.newline(self.pos);
                }
                b'\r' => {
                    self.pos += 1;
                    if self.peek_byte(0) == Some(b'\n') {
                        self.pos += 1;
                    }
                    self.newline(self.pos);
                }
                b'#' => {
                    while let Some(c) = self.peek_byte(0) {
                        if c == b'\n' || c == b'\r' {
                            break;
                        }
                        self.pos += 1;
                    }
                }
                0xEF if self.src[self.pos..].starts_with('\u{feff}') => {
                    self.pos += '\u{feff}'.len_utf8();
                }
                _ => break,
            }
        }
    }

    pub fn next_token(&mut self) -> Result<Token, CodegenError> {
        self.skip_ignored();
        let start = self.pos;
        let line = self.line;
        let column = self.column(start);
        let tok = |kind| Token { kind, line, column };
        let Some(b) = self.peek_byte(0) else {
            return Ok(tok(TokenKind::Eof));
        };
        let single = match b {
            b'!' => Some(TokenKind::Bang),
            b'$' => Some(TokenKind::Dollar),
            b'&' => Some(TokenKind::Amp),
            b'(' => Some(TokenKind::ParenL),
            b')' => Some(TokenKind::ParenR),
            b':' => Some(TokenKind::Colon),
            b'=' => Some(TokenKind::Equals),
            b'@' => Some(TokenKind::At),
            b'[' => Some(TokenKind::BracketL),
            b']' => Some(TokenKind::BracketR),
            b'{' => Some(TokenKind::BraceL),
            b'|' => Some(TokenKind::Pipe),
            b'}' => Some(TokenKind::BraceR),
            _ => None,
        };
        if let Some(kind) = single {
            self.pos += 1;
            return Ok(tok(kind));
        }
        match b {
            b'.' => {
                if self.peek_byte(1) == Some(b'.') && self.peek_byte(2) == Some(b'.') {
                    self.pos += 3;
                    Ok(tok(TokenKind::Spread))
                } else {
                    Err(self.error(start, "Unexpected \".\", did you mean \"...\"?"))
                }
            }
            b'_' | b'a'..=b'z' | b'A'..=b'Z' => {
                while let Some(c) = self.peek_byte(0) {
                    if c == b'_' || c.is_ascii_alphanumeric() {
                        self.pos += 1;
                    } else {
                        break;
                    }
                }
                Ok(tok(TokenKind::Name(self.src[start..self.pos].to_string())))
            }
            b'-' | b'0'..=b'9' => self.read_number(start).map(tok),
            b'"' => {
                if self.peek_byte(1) == Some(b'"') && self.peek_byte(2) == Some(b'"') {
                    self.read_block_string(start).map(tok)
                } else {
                    self.read_string().map(tok)
                }
            }
            _ => {
                let ch = self.src[start..].chars().next().unwrap_or('\u{fffd}');
                Err(self.error(start, format!("Unexpected character: {ch:?}.")))
            }
        }
    }

    fn read_digits(&mut self) -> Result<(), CodegenError> {
        match self.peek_byte(0) {
            Some(c) if c.is_ascii_digit() => {}
            _ => return Err(self.error(self.pos, "Invalid number, expected digit.")),
        }
        while let Some(c) = self.peek_byte(0) {
            if c.is_ascii_digit() {
                self.pos += 1;
            } else {
                break;
            }
        }
        Ok(())
    }

    fn read_number(&mut self, start: usize) -> Result<TokenKind, CodegenError> {
        let mut is_float = false;
        if self.peek_byte(0) == Some(b'-') {
            self.pos += 1;
        }
        if self.peek_byte(0) == Some(b'0') {
            self.pos += 1;
            if let Some(c) = self.peek_byte(0) {
                if c.is_ascii_digit() {
                    return Err(self.error(self.pos, "Invalid number, unexpected digit after 0."));
                }
            }
        } else {
            self.read_digits()?;
        }
        if self.peek_byte(0) == Some(b'.') {
            is_float = true;
            self.pos += 1;
            self.read_digits()?;
        }
        if matches!(self.peek_byte(0), Some(b'e') | Some(b'E')) {
            is_float = true;
            self.pos += 1;
            if matches!(self.peek_byte(0), Some(b'+') | Some(b'-')) {
                self.pos += 1;
            }
            self.read_digits()?;
        }
        if let Some(c) = self.peek_byte(0) {
            if c == b'.' || c == b'_' || c.is_ascii_alphabetic() {
                return Err(self.error(self.pos, "Invalid number, expected digit."));
            }
        }
        let text = self.src[start..self.pos].to_string();
        Ok(if is_float {
            TokenKind::Float(text)
        } else {
            TokenKind::Int(text)
        })
    }

    fn read_hex(&self, at: usize, len: usize) -> Option<u32> {
        let s = self.src.get(at..at + len)?;
        if !s.bytes().all(|b| b.is_ascii_hexdigit()) {
            return None;
        }
        u32::from_str_radix(s, 16).ok()
    }

    fn read_string(&mut self) -> Result<TokenKind, CodegenError> {
        self.pos += 1; // opening quote
        let mut value = String::new();
        loop {
            let Some(c) = self.src[self.pos..].chars().next() else {
                return Err(self.error(self.pos, "Unterminated string."));
            };
            match c {
                '"' => {
                    self.pos += 1;
                    return Ok(TokenKind::String(value));
                }
                '\n' | '\r' => return Err(self.error(self.pos, "Unterminated string.")),
                '\\' => {
                    let esc_pos = self.pos;
                    let Some(e) = self.peek_byte(1) else {
                        return Err(self.error(self.pos, "Unterminated string."));
                    };
                    match e {
                        b'"' => value.push('"'),
                        b'\\' => value.push('\\'),
                        b'/' => value.push('/'),
                        b'b' => value.push('\u{8}'),
                        b'f' => value.push('\u{c}'),
                        b'n' => value.push('\n'),
                        b'r' => value.push('\r'),
                        b't' => value.push('\t'),
                        b'u' => {
                            let (ch, consumed) = self.read_unicode_escape(esc_pos)?;
                            value.push(ch);
                            self.pos = esc_pos + consumed;
                            continue;
                        }
                        _ => {
                            return Err(self.error(esc_pos, "Invalid character escape sequence."));
                        }
                    }
                    self.pos += 2;
                }
                c if (c as u32) < 0x20 && c != '\t' => {
                    return Err(
                        self.error(self.pos, format!("Invalid character within String: {c:?}."))
                    );
                }
                c => {
                    value.push(c);
                    self.pos += c.len_utf8();
                }
            }
        }
    }

    /// Parses `\uXXXX`, `\u{X...}` and surrogate pairs starting at the backslash.
    /// Returns the decoded char and the number of bytes consumed.
    fn read_unicode_escape(&self, at: usize) -> Result<(char, usize), CodegenError> {
        let invalid = || self.error(at, "Invalid Unicode escape sequence.");
        if self.bytes.get(at + 2) == Some(&b'{') {
            let mut end = at + 3;
            while let Some(b) = self.bytes.get(end) {
                if *b == b'}' {
                    break;
                }
                end += 1;
                if end - (at + 3) > 8 {
                    return Err(invalid());
                }
            }
            if self.bytes.get(end) != Some(&b'}') || end == at + 3 {
                return Err(invalid());
            }
            let code = self.read_hex(at + 3, end - (at + 3)).ok_or_else(invalid)?;
            let ch = char::from_u32(code).ok_or_else(invalid)?;
            return Ok((ch, end + 1 - at));
        }
        let code = self.read_hex(at + 2, 4).ok_or_else(invalid)?;
        if (0xD800..=0xDBFF).contains(&code) {
            // Leading surrogate: must be followed by a trailing surrogate escape.
            if self.bytes.get(at + 6) == Some(&b'\\') && self.bytes.get(at + 7) == Some(&b'u') {
                if let Some(trail) = self.read_hex(at + 8, 4) {
                    if (0xDC00..=0xDFFF).contains(&trail) {
                        let combined = 0x10000 + ((code - 0xD800) << 10) + (trail - 0xDC00);
                        let ch = char::from_u32(combined).ok_or_else(invalid)?;
                        return Ok((ch, 12));
                    }
                }
            }
            return Err(invalid());
        }
        let ch = char::from_u32(code).ok_or_else(invalid)?;
        Ok((ch, 6))
    }

    fn read_block_string(&mut self, start: usize) -> Result<TokenKind, CodegenError> {
        self.pos += 3;
        let mut raw = String::new();
        loop {
            if self.pos >= self.bytes.len() {
                return Err(self.error(start, "Unterminated string."));
            }
            let rest = &self.src[self.pos..];
            if rest.starts_with("\"\"\"") {
                self.pos += 3;
                return Ok(TokenKind::BlockString(block_string_value(&raw)));
            }
            if rest.starts_with("\\\"\"\"") {
                raw.push_str("\"\"\"");
                self.pos += 4;
                continue;
            }
            let Some(c) = rest.chars().next() else {
                return Err(self.error(start, "Unterminated string."));
            };
            match c {
                '\n' => {
                    raw.push('\n');
                    self.pos += 1;
                    self.newline(self.pos);
                }
                '\r' => {
                    self.pos += 1;
                    if self.peek_byte(0) == Some(b'\n') {
                        self.pos += 1;
                    }
                    raw.push('\n');
                    self.newline(self.pos);
                }
                c if (c as u32) < 0x20 && c != '\t' => {
                    return Err(
                        self.error(self.pos, format!("Invalid character within String: {c:?}."))
                    );
                }
                c => {
                    raw.push(c);
                    self.pos += c.len_utf8();
                }
            }
        }
    }
}

/// The spec's `BlockStringValue()` algorithm (common indentation removal and trimming of
/// leading/trailing blank lines). Line terminators are already normalized to `\n`.
pub fn block_string_value(raw: &str) -> String {
    let lines: Vec<&str> = raw.split('\n').collect();
    let mut common_indent = usize::MAX;
    let mut first_non_empty: Option<usize> = None;
    let mut last_non_empty: Option<usize> = None;
    for (i, line) in lines.iter().enumerate() {
        let indent = line
            .bytes()
            .take_while(|b| *b == b' ' || *b == b'\t')
            .count();
        if indent == line.len() {
            continue;
        }
        if first_non_empty.is_none() {
            first_non_empty = Some(i);
        }
        last_non_empty = Some(i);
        if i != 0 && indent < common_indent {
            common_indent = indent;
        }
    }
    let Some(last) = last_non_empty else {
        return String::new();
    };
    let first = first_non_empty.unwrap_or(0);
    let mut out: Vec<&str> = Vec::with_capacity(last + 1 - first);
    for (i, line) in lines.iter().enumerate().take(last + 1).skip(first) {
        if i == 0 || common_indent == usize::MAX {
            out.push(line);
        } else {
            out.push(line.get(common_indent.min(line.len())..).unwrap_or(""));
        }
    }
    out.join("\n")
}
