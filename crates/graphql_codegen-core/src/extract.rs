//! GraphQL executable document extractor for `.ts`, `.tsx`, `.js`, `.jsx`, `.mts`, `.cts`,
//! `.mjs`, `.cjs`, and `.vue` (Single File Component) files.
//!
//! Recognizes GraphQL template literals in:
//! - `graphql(\`...\`)` and `graphql(/* GraphQL */ \`...\`)`
//! - `gql\`...\`` and `gql(\`...\`)` and `graphql\`...\``
//! - `/* GraphQL */ \`...\`` (case-insensitive magic comment)
//! - Vue SFC `<script>` and `<script setup>` blocks
//!
//! Comments (`// ...`, `/* ... */`), regular string literals (`'...'`, `"..."`), regex
//! literals, and non-GraphQL template literals are ignored. Template interpolations (`${...}`)
//! are erased cleanly to match upstream `@graphql-tools/graphql-tag-pluck`, and template scanning
//! is strictly iterative so arbitrarily nested interpolations never overflow the stack.

/// One extracted GraphQL document with its source file name and 1-based line/column start.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ExtractedDocument {
    pub source_name: String,
    pub line: usize,
    pub column: usize,
    /// Unescaped GraphQL document text ready to feed to the GraphQL parser.
    pub body: String,
    /// Raw template literal content with `\r\n` normalized to `\n` (matches `gql()` literal keys).
    pub raw_sdl: String,
}

/// Non-fatal diagnostic emitted when a candidate GraphQL template literal is skipped (e.g.
/// contains dynamic `${...}` interpolation).
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ExtractionWarning {
    pub source_name: String,
    pub line: usize,
    pub message: String,
}

/// Complete extraction result for a single source file.
#[derive(Debug, Clone, PartialEq, Eq, Default)]
pub struct ExtractionResult {
    pub documents: Vec<ExtractedDocument>,
    pub warnings: Vec<ExtractionWarning>,
}

/// Returns true if the file extension indicates a JS/TS/Vue source file that should be scanned
/// for embedded GraphQL template literals rather than parsed as raw GraphQL SDL/operations.
pub fn is_extractable_code_file(path: &str) -> bool {
    let ext = file_extension_lower(path);
    matches!(
        ext.as_deref(),
        Some("ts" | "tsx" | "mts" | "cts" | "js" | "jsx" | "mjs" | "cjs" | "vue")
    )
}

/// Returns true if the path ends with `.vue` (case-insensitive).
pub fn is_vue_file(path: &str) -> bool {
    file_extension_lower(path).as_deref() == Some("vue")
}

fn file_extension_lower(path: &str) -> Option<String> {
    let file_name = path.rsplit(['/', '\\']).next()?;
    let (_, ext) = file_name.rsplit_once('.')?;
    if ext.is_empty() {
        None
    } else {
        Some(ext.to_ascii_lowercase())
    }
}

/// Extracts GraphQL documents from any supported code file (`.vue` or JS/TS/JSX/TSX).
/// Never panics on arbitrary input.
pub fn extract_documents(source_name: &str, content: &str) -> ExtractionResult {
    if is_vue_file(source_name) {
        extract_from_vue(source_name, content)
    } else {
        extract_from_js_ts(source_name, content)
    }
}

/// Extracts GraphQL documents from `<script>` and `<script setup>` blocks of a Vue SFC (`.vue`).
pub fn extract_from_vue(source_name: &str, content: &str) -> ExtractionResult {
    let mut out = ExtractionResult::default();
    let mut scripts = extract_vue_script_blocks(content);
    // `@vue/compiler-sfc` `compileScript` emits the regular `<script>` content before the
    // `<script setup>` content, whatever their order in the file.
    scripts.sort_by_key(|(_, _, is_setup)| *is_setup);
    for (line_offset, script_body, _) in scripts {
        let mut sub = extract_from_js_ts_with_offset(source_name, script_body, line_offset);
        out.documents.append(&mut sub.documents);
        out.warnings.append(&mut sub.warnings);
    }
    out
}

/// Extracts GraphQL documents from JS/TS/JSX/TSX source text.
pub fn extract_from_js_ts(source_name: &str, content: &str) -> ExtractionResult {
    extract_from_js_ts_with_offset(source_name, content, 0)
}

/// Extracts top-level `<script ...>...</script>` blocks from a Vue SFC, returning
/// `(0-based line offset of block start, slice of script contents, has setup attribute)`.
fn extract_vue_script_blocks(content: &str) -> Vec<(usize, &str, bool)> {
    let bytes = content.as_bytes();
    let len = bytes.len();
    let mut i = 0usize;
    let mut line_offset = 0usize; // number of '\n' seen before position `i`
    let mut template_depth = 0usize;
    let mut in_style = false;
    let mut blocks = Vec::new();

    while i < len {
        if bytes[i] == b'\n' {
            line_offset += 1;
            i += 1;
            continue;
        }
        if bytes[i] != b'<' {
            i += 1;
            continue;
        }

        // HTML comment: <!-- ... -->
        if content[i..].starts_with("<!--") {
            let start = i + 4;
            if let Some(rel) = content[start..].find("-->") {
                line_offset += count_newlines(&bytes[i..start + rel + 3]);
                i = start + rel + 3;
            } else {
                break;
            }
            continue;
        }

        // Inside <style> ... </style>: skip until </style>
        if in_style {
            if let Some(end_idx) = match_closing_tag(content, i, "style") {
                line_offset += count_newlines(&bytes[i..end_idx]);
                i = end_idx;
                in_style = false;
            } else {
                i += 1;
            }
            continue;
        }

        // Track <template> nesting so `<script>` literals inside a template aren't matched.
        if let Some((tag_end, self_closing)) = match_opening_tag(content, i, "template") {
            line_offset += count_newlines(&bytes[i..tag_end]);
            i = tag_end;
            if !self_closing {
                template_depth += 1;
            }
            continue;
        }
        if template_depth > 0 {
            if let Some(end_idx) = match_closing_tag(content, i, "template") {
                line_offset += count_newlines(&bytes[i..end_idx]);
                i = end_idx;
                template_depth -= 1;
            } else {
                i += 1;
            }
            continue;
        }

        // Top-level <style>
        if let Some((tag_end, self_closing)) = match_opening_tag(content, i, "style") {
            line_offset += count_newlines(&bytes[i..tag_end]);
            i = tag_end;
            if !self_closing {
                in_style = true;
            }
            continue;
        }

        // Top-level <script ...>
        if let Some((tag_end, self_closing)) = match_opening_tag(content, i, "script") {
            let is_setup = tag_has_attribute(&content[i..tag_end], "setup");
            line_offset += count_newlines(&bytes[i..tag_end]);
            i = tag_end;
            if self_closing {
                continue;
            }
            let body_start = i;
            let body_line_offset = line_offset;
            if let Some((body_end, close_end)) = find_script_close(content, body_start) {
                blocks.push((body_line_offset, &content[body_start..body_end], is_setup));
                line_offset += count_newlines(&bytes[body_start..close_end]);
                i = close_end;
            } else {
                // Unterminated <script> block: scan to EOF without panicking.
                blocks.push((body_line_offset, &content[body_start..], is_setup));
                break;
            }
            continue;
        }

        i += 1;
    }

    blocks
}

fn count_newlines(slice: &[u8]) -> usize {
    slice.iter().filter(|&&b| b == b'\n').count()
}

/// Checks if `content[pos..]` starts with `<tag_name` followed by whitespace, `>`, or `/`.
/// Returns `(index_after_closing_gt, self_closing)`.
fn match_opening_tag(content: &str, pos: usize, tag_name: &str) -> Option<(usize, bool)> {
    let bytes = content.as_bytes();
    if bytes.get(pos) != Some(&b'<') {
        return None;
    }
    let name_start = pos + 1;
    let name_end = name_start + tag_name.len();
    let candidate = content.get(name_start..name_end)?;
    if !candidate.eq_ignore_ascii_case(tag_name) {
        return None;
    }
    let next = *bytes.get(name_end)?;
    if !(next.is_ascii_whitespace() || next == b'>' || next == b'/') {
        return None;
    }

    // Scan until matching `>`, respecting quoted attribute values.
    let mut i = name_end;
    let mut quote: Option<u8> = None;
    while i < bytes.len() {
        let b = bytes[i];
        if let Some(q) = quote {
            if b == q {
                quote = None;
            }
        } else if b == b'"' || b == b'\'' {
            quote = Some(b);
        } else if b == b'>' {
            let self_closing = i > name_end && bytes[i - 1] == b'/';
            return Some((i + 1, self_closing));
        }
        i += 1;
    }
    None
}

/// Checks if `content[pos..]` starts with `</tag_name ...>`.
fn match_closing_tag(content: &str, pos: usize, tag_name: &str) -> Option<usize> {
    let bytes = content.as_bytes();
    if bytes.get(pos) != Some(&b'<') || bytes.get(pos + 1) != Some(&b'/') {
        return None;
    }
    let name_start = pos + 2;
    let name_end = name_start + tag_name.len();
    let candidate = content.get(name_start..name_end)?;
    if !candidate.eq_ignore_ascii_case(tag_name) {
        return None;
    }
    let mut i = name_end;
    while i < bytes.len() && bytes[i].is_ascii_whitespace() {
        i += 1;
    }
    if bytes.get(i) == Some(&b'>') {
        Some(i + 1)
    } else {
        None
    }
}

/// Finds the closing `</script>` tag starting at `start`. Like the HTML / `@vue/compiler-sfc`
/// tokenizer, `<script>` content is raw text: it ends at the first case-insensitive `</script`
/// followed by whitespace, `/` or `>` (JS strings, comments and regexes are not interpreted).
/// Returns `(body_end, index_after_closing_gt)`.
fn find_script_close(content: &str, start: usize) -> Option<(usize, usize)> {
    let bytes = content.as_bytes();
    let len = bytes.len();
    let mut i = start;
    while i + 8 <= len {
        if bytes[i] == b'<'
            && bytes[i + 1] == b'/'
            && bytes[i + 2..i + 8].eq_ignore_ascii_case(b"script")
        {
            let after = bytes.get(i + 8).copied();
            if matches!(
                after,
                Some(b' ' | b'\t' | b'\n' | b'\r' | b'\x0c' | b'/' | b'>')
            ) {
                let close_end = bytes[i + 8..]
                    .iter()
                    .position(|&b| b == b'>')
                    .map_or(len, |p| i + 8 + p + 1);
                return Some((i, close_end));
            }
        }
        i += 1;
    }
    None
}

/// `true` when the opening tag source (`<script setup lang="ts">`) declares attribute `name`.
fn tag_has_attribute(tag: &str, name: &str) -> bool {
    let bytes = tag.as_bytes();
    let len = bytes.len();
    // Skip `<` and the tag name.
    let mut i = 1;
    while i < len && !bytes[i].is_ascii_whitespace() && bytes[i] != b'>' && bytes[i] != b'/' {
        i += 1;
    }
    while i < len {
        while i < len && (bytes[i].is_ascii_whitespace() || bytes[i] == b'/') {
            i += 1;
        }
        if i >= len || bytes[i] == b'>' {
            return false;
        }
        let name_start = i;
        while i < len
            && !bytes[i].is_ascii_whitespace()
            && bytes[i] != b'='
            && bytes[i] != b'>'
            && bytes[i] != b'/'
        {
            i += 1;
        }
        if tag[name_start..i].eq_ignore_ascii_case(name) {
            return true;
        }
        while i < len && bytes[i].is_ascii_whitespace() {
            i += 1;
        }
        if i < len && bytes[i] == b'=' {
            i += 1;
            while i < len && bytes[i].is_ascii_whitespace() {
                i += 1;
            }
            if i < len && (bytes[i] == b'"' || bytes[i] == b'\'') {
                let q = bytes[i];
                i += 1;
                while i < len && bytes[i] != q {
                    i += 1;
                }
                i += 1;
            } else {
                while i < len && !bytes[i].is_ascii_whitespace() && bytes[i] != b'>' {
                    i += 1;
                }
            }
        }
    }
    false
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum PrevToken {
    None,
    /// Previous significant token was `gql` or `graphql`.
    GraphqlIdent,
    /// Previous significant tokens were `gql(` or `graphql(`.
    GraphqlCallOpen,
    /// Previous significant token allows a regex literal to follow `/` (e.g. `=`, `(`, `,`, `return`).
    AllowsRegex,
    /// Any other identifier/literal/closing delimiter (division follows `/`).
    Other,
}

fn is_ident_start(b: u8) -> bool {
    b.is_ascii_alphabetic() || b == b'_' || b == b'$' || b >= 0x80
}

fn is_ident_continue(b: u8) -> bool {
    b.is_ascii_alphanumeric() || b == b'_' || b == b'$' || b >= 0x80
}

fn is_graphql_tag_name(ident: &str) -> bool {
    matches!(ident, "gql" | "graphql")
}

fn is_regex_preceding_keyword(ident: &str) -> bool {
    matches!(
        ident,
        "return"
            | "case"
            | "throw"
            | "in"
            | "instanceof"
            | "typeof"
            | "void"
            | "delete"
            | "new"
            | "do"
            | "else"
            | "yield"
            | "await"
            | "of"
    )
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum PostTemplateCast {
    None,
    AsConst,
    AsOther,
    Satisfies,
}

#[derive(Debug, Clone, Copy)]
struct ScanFrame {
    pos: usize,
    end: usize,
    line: usize,
    prev: PrevToken,
    pending_graphql_comment: bool,
}

/// Skips ASCII whitespace and JS/TS comments starting at `pos` within `..end`.
/// Returns `(next_pos, lines_crossed)`.
fn skip_ws_and_comments(bytes: &[u8], mut i: usize, end: usize) -> (usize, usize) {
    let mut lines = 0usize;
    while i < end {
        let b = bytes[i];
        if b.is_ascii_whitespace() {
            if b == b'\n' {
                lines += 1;
            }
            i += 1;
            continue;
        }
        if b == b'/' && i + 1 < end && bytes[i + 1] == b'/' {
            i += 2;
            while i < end && bytes[i] != b'\n' {
                i += 1;
            }
            continue;
        }
        if b == b'/' && i + 1 < end && bytes[i + 1] == b'*' {
            i += 2;
            while i + 1 < end && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                if bytes[i] == b'\n' {
                    lines += 1;
                }
                i += 1;
            }
            i = (i + 2).min(end);
            continue;
        }
        break;
    }
    (i, lines)
}

/// Peeks after a closing template literal backtick for TypeScript `as <Type>` or `satisfies <Type>`
/// assertions so extraction matches Babel / `@graphql-tools/graphql-tag-pluck` AST attachment.
fn peek_post_template_cast(content: &str, pos: usize, end: usize) -> PostTemplateCast {
    let bytes = content.as_bytes();
    let (i, _) = skip_ws_and_comments(bytes, pos, end);
    if i >= end || !is_ident_start(bytes[i]) {
        return PostTemplateCast::None;
    }
    let ident_start = i;
    let mut j = i + 1;
    while j < end && is_ident_continue(bytes[j]) {
        j += 1;
    }
    let Some(ident) = content.get(ident_start..j) else {
        return PostTemplateCast::None;
    };
    if ident == "satisfies" {
        return PostTemplateCast::Satisfies;
    }
    if ident != "as" {
        return PostTemplateCast::None;
    }
    let (k, _) = skip_ws_and_comments(bytes, j, end);
    if k < end && is_ident_start(bytes[k]) {
        let kw_start = k;
        let mut m = k + 1;
        while m < end && is_ident_continue(bytes[m]) {
            m += 1;
        }
        if content.get(kw_start..m) == Some("const") {
            return PostTemplateCast::AsConst;
        }
    }
    PostTemplateCast::AsOther
}

/// Attempts to skip balanced TypeScript generic type arguments `<...>` immediately following
/// `gql` or `graphql` when followed (after optional whitespace/comments) by `(` or `` ` ``.
/// Strictly iterative and bounded to `start..end`.
fn try_skip_ts_generic_args(content: &str, start: usize, end: usize) -> Option<(usize, usize)> {
    let bytes = content.as_bytes();
    if start >= end || bytes[start] != b'<' {
        return None;
    }
    let mut i = start + 1;
    let mut angle_depth = 1usize;
    let mut brace_depth = 0usize;
    let mut paren_depth = 0usize;
    let mut bracket_depth = 0usize;
    let mut lines = 0usize;

    while i < end && angle_depth > 0 {
        let b = bytes[i];
        match b {
            b'\n' => {
                lines += 1;
                i += 1;
            }
            b'/' if i + 1 < end && bytes[i + 1] == b'/' => {
                i += 2;
                while i < end && bytes[i] != b'\n' {
                    i += 1;
                }
            }
            b'/' if i + 1 < end && bytes[i + 1] == b'*' => {
                i += 2;
                while i + 1 < end && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                    if bytes[i] == b'\n' {
                        lines += 1;
                    }
                    i += 1;
                }
                i = (i + 2).min(end);
            }
            b'\'' | b'"' => {
                let q = b;
                i += 1;
                while i < end {
                    if bytes[i] == b'\\' {
                        if i + 1 < end && bytes[i + 1] == b'\n' {
                            lines += 1;
                        }
                        i = (i + 2).min(end);
                    } else if bytes[i] == b'\n' {
                        lines += 1;
                        i += 1;
                        break;
                    } else if bytes[i] == q {
                        i += 1;
                        break;
                    } else {
                        i += 1;
                    }
                }
            }
            b'`' => {
                let tpl = scan_template_literal(content, i, end, 0);
                i = tpl.next_i;
                lines += tpl.lines_crossed;
            }
            b'=' if i + 1 < end && bytes[i + 1] == b'>' => {
                // Arrow function type `(x: T) => U`: do not treat `>` as closing `<`.
                i += 2;
            }
            b'{' => {
                brace_depth += 1;
                i += 1;
            }
            b'}' => {
                if brace_depth == 0 {
                    return None;
                }
                brace_depth -= 1;
                i += 1;
            }
            b'(' => {
                paren_depth += 1;
                i += 1;
            }
            b')' => {
                if paren_depth == 0 {
                    return None;
                }
                paren_depth -= 1;
                i += 1;
            }
            b'[' => {
                bracket_depth += 1;
                i += 1;
            }
            b']' => {
                if bracket_depth == 0 {
                    return None;
                }
                bracket_depth -= 1;
                i += 1;
            }
            b';' if brace_depth == 0 => {
                // Statement separator outside an object type means `<` was a comparison, not generics.
                return None;
            }
            b'<' => {
                angle_depth += 1;
                i += 1;
            }
            b'>' => {
                angle_depth -= 1;
                i += 1;
            }
            _ => i += 1,
        }
    }

    if angle_depth != 0 || brace_depth != 0 || paren_depth != 0 || bracket_depth != 0 {
        return None;
    }

    let (peek, _) = skip_ws_and_comments(bytes, i, end);
    if peek < end && (bytes[peek] == b'(' || bytes[peek] == b'`') {
        Some((i, lines))
    } else {
        None
    }
}

fn extract_from_js_ts_with_offset(
    source_name: &str,
    content: &str,
    line_offset: usize,
) -> ExtractionResult {
    let mut out = ExtractionResult::default();
    let bytes = content.as_bytes();
    let mut frames = vec![ScanFrame {
        pos: 0,
        end: bytes.len(),
        line: 1 + line_offset,
        prev: PrevToken::None,
        pending_graphql_comment: false,
    }];

    while let Some(frame) = frames.pop() {
        let mut i = frame.pos;
        let end = frame.end.min(bytes.len());
        let mut line = frame.line;
        let mut prev = frame.prev;
        let mut pending_graphql_comment = frame.pending_graphql_comment;

        while i < end {
            let b = bytes[i];

            // Whitespace (preserves prev & pending_graphql_comment)
            if b.is_ascii_whitespace() {
                if b == b'\n' {
                    line += 1;
                }
                i += 1;
                continue;
            }

            // Line comment: // ...
            if b == b'/' && i + 1 < end && bytes[i + 1] == b'/' {
                i += 2;
                while i < end && bytes[i] != b'\n' {
                    i += 1;
                }
                continue;
            }

            // Block comment: /* ... */
            if b == b'/' && i + 1 < end && bytes[i + 1] == b'*' {
                let comment_start = i + 2;
                i += 2;
                while i + 1 < end && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                    if bytes[i] == b'\n' {
                        line += 1;
                    }
                    i += 1;
                }
                let comment_end = i.min(end);
                if let Some(comment_text) = content.get(comment_start..comment_end) {
                    if comment_text.trim().eq_ignore_ascii_case("graphql") {
                        pending_graphql_comment = true;
                    }
                }
                i = (i + 2).min(end);
                continue;
            }

            // Regex literal heuristic (only when `/` can start a regex, avoiding false quotes inside `/.../`)
            if b == b'/'
                && matches!(
                    prev,
                    PrevToken::None | PrevToken::AllowsRegex | PrevToken::GraphqlCallOpen
                )
            {
                if let Some(regex_end) = try_scan_regex(&bytes[..end], i) {
                    i = regex_end;
                    prev = PrevToken::Other;
                    pending_graphql_comment = false;
                    continue;
                }
            }

            // Single or double quoted string
            if b == b'\'' || b == b'"' {
                let quote = b;
                i += 1;
                while i < end {
                    match bytes[i] {
                        b'\\' => {
                            if i + 1 < end && bytes[i + 1] == b'\n' {
                                line += 1;
                            }
                            i = (i + 2).min(end);
                        }
                        b'\n' => {
                            line += 1;
                            i += 1;
                            break;
                        }
                        c if c == quote => {
                            i += 1;
                            break;
                        }
                        _ => i += 1,
                    }
                }
                prev = PrevToken::Other;
                pending_graphql_comment = false;
                continue;
            }

            // Template literal: `...`
            if b == b'`' {
                let start_line = line;
                let line_start_idx = bytes[..i]
                    .iter()
                    .rposition(|&ch| ch == b'\n')
                    .map(|p| p + 1)
                    .unwrap_or(0);
                let start_col = content
                    .get(line_start_idx..i)
                    .map(|s| s.chars().count())
                    .unwrap_or(0)
                    + 2; // 1-based column immediately after the opening backtick
                let scan = scan_template_literal(content, i, end, start_line);
                let post_cast = peek_post_template_cast(content, scan.next_i, end);
                let from_tag = prev == PrevToken::GraphqlIdent;
                let from_call = prev == PrevToken::GraphqlCallOpen;
                let from_comment = pending_graphql_comment;
                let from_hash = scan.has_hash_graphql;
                let is_graphql = from_tag
                    || from_hash
                    || (from_call
                        && matches!(
                            post_cast,
                            PostTemplateCast::None | PostTemplateCast::AsConst
                        ))
                    || (from_comment && matches!(post_cast, PostTemplateCast::None));
                i = scan.next_i;
                line += scan.lines_crossed;

                if is_graphql {
                    // Match upstream `@graphql-tools/graphql-tag-pluck`: interpolations (`${...}`)
                    // have already been erased; templates that become empty/whitespace-only are
                    // silently ignored.
                    if !scan.plucked.trim().is_empty() {
                        let normalized = scan.plucked.replace("\r\n", "\n");
                        out.documents.push(ExtractedDocument {
                            source_name: source_name.to_string(),
                            line: start_line,
                            column: start_col,
                            body: normalized.clone(),
                            raw_sdl: normalized,
                        });
                    }
                } else if !scan.top_interps.is_empty() {
                    // Non-GraphQL template literal with `${...}` expressions: scan each JS/TS
                    // interpolation expression iteratively in exact source order so nested
                    // `gql` / `graphql` / `#graphql` expressions are found without false positives.
                    frames.push(ScanFrame {
                        pos: i,
                        end,
                        line,
                        prev: PrevToken::Other,
                        pending_graphql_comment: false,
                    });
                    for (interp_start, interp_end, interp_line) in
                        scan.top_interps.into_iter().rev()
                    {
                        frames.push(ScanFrame {
                            pos: interp_start,
                            end: interp_end,
                            line: interp_line,
                            prev: PrevToken::None,
                            pending_graphql_comment: false,
                        });
                    }
                    break;
                }

                prev = PrevToken::Other;
                pending_graphql_comment = false;
                continue;
            }

            // TypeScript generic type arguments on `gql<T>(...)` / `graphql<T>(...)` / `gql<T>`...``
            if b == b'<' && prev == PrevToken::GraphqlIdent {
                if let Some((after_gt, lines_crossed)) = try_skip_ts_generic_args(content, i, end) {
                    i = after_gt;
                    line += lines_crossed;
                    prev = PrevToken::GraphqlIdent;
                    pending_graphql_comment = false;
                    continue;
                }
            }

            // Opening parenthesis: check if it immediately follows `graphql` or `gql`
            if b == b'(' {
                prev = if prev == PrevToken::GraphqlIdent {
                    PrevToken::GraphqlCallOpen
                } else {
                    PrevToken::AllowsRegex
                };
                // Keep pending_graphql_comment false once we cross a token; `graphql(/* GraphQL */ `...`)`
                // sets pending_graphql_comment AFTER `(`.
                pending_graphql_comment = false;
                i += 1;
                continue;
            }

            // Identifiers
            if is_ident_start(b) {
                let start = i;
                i += 1;
                while i < end && is_ident_continue(bytes[i]) {
                    i += 1;
                }
                let ident = content.get(start..i).unwrap_or("");
                if is_graphql_tag_name(ident) {
                    prev = PrevToken::GraphqlIdent;
                } else if is_regex_preceding_keyword(ident) {
                    prev = PrevToken::AllowsRegex;
                } else {
                    prev = PrevToken::Other;
                }
                pending_graphql_comment = false;
                continue;
            }

            // Punctuation
            prev = match b {
                b'=' | b',' | b'[' | b'{' | b';' | b':' | b'?' | b'!' | b'&' | b'|' | b'+'
                | b'-' | b'*' | b'%' | b'^' | b'~' | b'<' | b'>' => PrevToken::AllowsRegex,
                _ => PrevToken::Other,
            };
            pending_graphql_comment = false;
            i += 1;
        }
    }

    out
}

/// Attempts to scan a single-line JS regex literal `/pattern/flags` starting at `start`.
/// Returns `Some(end_index)` if a valid closing `/` was found on the same line.
fn try_scan_regex(bytes: &[u8], start: usize) -> Option<usize> {
    let len = bytes.len();
    let mut i = start + 1;
    let mut in_class = false;
    while i < len {
        match bytes[i] {
            b'\n' | b'\r' => return None,
            b'\\' => {
                i += 2;
                if i > len {
                    return None;
                }
            }
            b'[' => {
                in_class = true;
                i += 1;
            }
            b']' => {
                in_class = false;
                i += 1;
            }
            b'/' if !in_class => {
                i += 1;
                while i < len && bytes[i].is_ascii_alphabetic() {
                    i += 1;
                }
                return Some(i);
            }
            _ => i += 1,
        }
    }
    None
}

/// Returns `true` when the raw first quasi of a template literal starts with the
/// `#graphql\n` magic hash comment (matching `@graphql-tools/graphql-tag-pluck`).
fn starts_with_hash_graphql(first_quasi: &str) -> bool {
    let trimmed = first_quasi.trim_start_matches([' ', '\t', '\r', '\n']);
    let Some(rest) = trimmed.strip_prefix('#') else {
        return false;
    };
    let Some(after_kw) = rest.get(..7).filter(|s| s.eq_ignore_ascii_case("graphql")) else {
        return false;
    };
    let tail = &rest[after_kw.len()..];
    for b in tail.bytes() {
        match b {
            b' ' | b'\t' | b'\r' => continue,
            b'\n' => return true,
            _ => return false,
        }
    }
    false
}

struct TemplateScan {
    next_i: usize,
    plucked: String,
    has_hash_graphql: bool,
    lines_crossed: usize,
    /// Top-level `${ ... }` expression byte spans `(start, end, 1-based start_line)`.
    top_interps: Vec<(usize, usize, usize)>,
}

/// Iteratively scans a JS template literal starting at the opening `` ` `` at byte index `start`
/// within `..end`.
///
/// Erases `${...}` interpolations and unescapes `\`` to `` ` `` matching upstream
/// `@graphql-tools/graphql-tag-pluck` (`defaultPluckStringFromFile` with `skipIndent: true`).
/// Uses an explicit heap stack for nested template literals inside `${...}` so arbitrarily deep
/// nesting never overflows the call stack.
fn scan_template_literal(
    content: &str,
    start: usize,
    end: usize,
    start_line: usize,
) -> TemplateScan {
    let bytes = content.as_bytes();
    let len = end.min(bytes.len());
    let mut i = start + 1;
    let first_quasi_start = i;
    let mut first_quasi_end: Option<usize> = None;
    let mut plucked = String::new();
    let mut lines = 0usize;
    let mut top_interps: Vec<(usize, usize, usize)> = Vec::new();
    let mut cur_top_interp: Option<(usize, usize)> = None;
    // Stack of brace depths for enclosing `${ ... }` interpolations; `in_template` distinguishes
    // whether we are currently scanning template text (outermost when `interp_stack.is_empty()`,
    // or a nested template inside an interpolation when `!interp_stack.is_empty()`) versus JS
    // expression tokens inside `${ ... }`.
    let mut interp_stack: Vec<usize> = Vec::new();
    let mut in_template = true;

    while i < len {
        let b = bytes[i];
        if in_template {
            let is_outermost = interp_stack.is_empty();
            if b == b'`' {
                if is_outermost {
                    let fq_end = first_quasi_end.unwrap_or(i);
                    let has_hash = content
                        .get(first_quasi_start..fq_end)
                        .is_some_and(starts_with_hash_graphql);
                    return TemplateScan {
                        next_i: i + 1,
                        plucked,
                        has_hash_graphql: has_hash,
                        lines_crossed: lines,
                        top_interps,
                    };
                }
                // Close nested template literal and resume the enclosing `${ ... }` expression.
                in_template = false;
                i += 1;
                continue;
            }
            if b == b'\\' {
                if i + 1 < len {
                    let next = bytes[i + 1];
                    match next {
                        b'`' => {
                            if is_outermost {
                                plucked.push('`');
                            }
                            i += 2;
                        }
                        b'\n' => {
                            if is_outermost {
                                plucked.push('\\');
                                plucked.push('\n');
                            }
                            lines += 1;
                            i += 2;
                        }
                        b'\r' => {
                            lines += 1;
                            if i + 2 < len && bytes[i + 2] == b'\n' {
                                if is_outermost {
                                    plucked.push('\\');
                                    plucked.push('\r');
                                    plucked.push('\n');
                                }
                                i += 3;
                            } else {
                                if is_outermost {
                                    plucked.push('\\');
                                    plucked.push('\r');
                                }
                                i += 2;
                            }
                        }
                        _ => {
                            // Preserve escape sequences verbatim (`\\`, `\$`, `\n`, `\uXXXX`, ...),
                            // matching `@graphql-tools/graphql-tag-pluck` which only unescapes `\``.
                            if is_outermost {
                                plucked.push('\\');
                                if let Some(ch) =
                                    content.get(i + 1..len).and_then(|s| s.chars().next())
                                {
                                    plucked.push(ch);
                                    i += 1 + ch.len_utf8();
                                } else {
                                    i += 1;
                                }
                            } else {
                                i += 2;
                            }
                        }
                    }
                } else {
                    if is_outermost {
                        plucked.push('\\');
                    }
                    i += 1;
                }
                continue;
            }
            if b == b'$' && i + 1 < len && bytes[i + 1] == b'{' {
                if is_outermost {
                    if first_quasi_end.is_none() {
                        first_quasi_end = Some(i);
                    }
                    cur_top_interp = Some((i + 2, start_line + lines));
                }
                interp_stack.push(1);
                in_template = false;
                i += 2;
                continue;
            }
            if b == b'\n' {
                lines += 1;
            }
            if let Some(ch) = content.get(i..len).and_then(|s| s.chars().next()) {
                if is_outermost {
                    plucked.push(ch);
                }
                i += ch.len_utf8();
            } else {
                i += 1;
            }
        } else {
            // Inside `${ ... }`: balance braces while respecting nested strings, comments, templates.
            match b {
                b'\n' => {
                    lines += 1;
                    i += 1;
                }
                b'{' => {
                    if let Some(depth) = interp_stack.last_mut() {
                        *depth += 1;
                    }
                    i += 1;
                }
                b'}' => {
                    if let Some(depth) = interp_stack.last_mut() {
                        *depth -= 1;
                        if *depth == 0 {
                            interp_stack.pop();
                            if interp_stack.is_empty() {
                                if let Some((interp_start, interp_line)) = cur_top_interp.take() {
                                    top_interps.push((interp_start, i, interp_line));
                                }
                            }
                            in_template = true;
                        }
                    }
                    i += 1;
                }
                b'\'' | b'"' => {
                    let q = b;
                    i += 1;
                    while i < len {
                        if bytes[i] == b'\\' {
                            if i + 1 < len && bytes[i + 1] == b'\n' {
                                lines += 1;
                            }
                            i = (i + 2).min(len);
                        } else if bytes[i] == q {
                            i += 1;
                            break;
                        } else {
                            if bytes[i] == b'\n' {
                                lines += 1;
                            }
                            i += 1;
                        }
                    }
                }
                b'`' => {
                    in_template = true;
                    i += 1;
                }
                b'/' if i + 1 < len && bytes[i + 1] == b'/' => {
                    i += 2;
                    while i < len && bytes[i] != b'\n' {
                        i += 1;
                    }
                }
                b'/' if i + 1 < len && bytes[i + 1] == b'*' => {
                    i += 2;
                    while i + 1 < len && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                        if bytes[i] == b'\n' {
                            lines += 1;
                        }
                        i += 1;
                    }
                    i = (i + 2).min(len);
                }
                _ => i += 1,
            }
        }
    }

    // Unterminated template literal: return cleanly without panicking.
    let fq_end = first_quasi_end.unwrap_or(len);
    let has_hash = content
        .get(first_quasi_start..fq_end)
        .is_some_and(starts_with_hash_graphql);
    TemplateScan {
        next_i: len,
        plucked,
        has_hash_graphql: has_hash,
        lines_crossed: lines,
        top_interps,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use proptest::prelude::*;

    #[test]
    fn extracts_all_supported_ts_forms() {
        let src = r#"
// gql`query IgnoredLineComment { id }`
/* gql`query IgnoredBlockComment { id }` */
const notGraphql = `hello world`;
const inString = "gql`query IgnoredInString { id }`";

export const Q1 = graphql(`
  query GetUser($id: ID!) {
    user(id: $id) { id }
  }
`);

export const Q2 = graphql(/* GraphQL */ `
  query GetPosts {
    posts { id }
  }
`);

export const Q3 = gql`
  fragment UserFields on User {
    id
    name
  }
`;

export const Q4 = gql(`
  query ListUsers {
    users { ...UserFields }
  }
`);

export const Q5 = /* GraphQL */ `
  mutation Ping {
    ping
  }
`;
"#;
        let res = extract_documents("src/queries.ts", src);
        assert!(res.warnings.is_empty(), "warnings: {:?}", res.warnings);
        assert_eq!(res.documents.len(), 5);
        assert!(res.documents[0].body.contains("query GetUser"));
        assert_eq!(res.documents[0].line, 7);
        assert!(res.documents[1].body.contains("query GetPosts"));
        assert_eq!(res.documents[1].line, 13);
        assert!(res.documents[2].body.contains("fragment UserFields"));
        assert_eq!(res.documents[2].line, 19);
        assert!(res.documents[3].body.contains("query ListUsers"));
        assert_eq!(res.documents[3].line, 26);
        assert!(res.documents[4].body.contains("mutation Ping"));
        assert_eq!(res.documents[4].line, 32);
    }

    #[test]
    fn erases_interpolations_like_graphql_tag_pluck_and_ignores_empty() {
        let src = r#"
const USER_FRAG = gql`
  fragment UserFields on User {
    id
  }
`;
const withFrag = gql`
  query GetUser {
    user { ...UserFields }
  }
  ${USER_FRAG}
`;
const onlyInterp = gql`${USER_FRAG}`;
const hashTagged = `#graphql
  query FromHash { ok }
`;
"#;
        let res = extract_documents("src/dyn.tsx", src);
        assert!(res.warnings.is_empty(), "warnings: {:?}", res.warnings);
        assert_eq!(res.documents.len(), 3);
        assert!(res.documents[0].body.contains("fragment UserFields"));
        assert!(res.documents[1].body.contains("query GetUser"));
        assert!(!res.documents[1].body.contains("USER_FRAG"));
        assert_eq!(res.documents[1].body, res.documents[1].raw_sdl);
        assert!(res.documents[2].body.contains("query FromHash"));
    }

    #[test]
    fn deeply_nested_template_interpolations_do_not_overflow_stack() {
        let depth = 5_000usize;
        let mut src = String::from("const x = gql`query Ok { id } ");
        for _ in 0..depth {
            src.push_str("${`");
        }
        src.push('1');
        for _ in 0..depth {
            src.push_str("`}");
        }
        src.push_str("`;\n");
        let res = extract_documents("src/deep_tpl.ts", &src);
        assert_eq!(res.documents.len(), 1);
        assert_eq!(res.documents[0].body.trim(), "query Ok { id }");
    }

    #[test]
    fn vue_script_setup_before_regular_script_orders_regular_first() {
        let vue = r#"<script setup lang="ts">
const re = /"[^"]*"/;
const Q = graphql(`query SetupFirst { id }`);
</script>
<script lang="ts">
const F = graphql(`fragment RegularSecond on Query { id }`);
</script>
"#;
        let res = extract_documents("src/Order.vue", vue);
        assert_eq!(res.documents.len(), 2);
        assert!(res.documents[0].body.contains("fragment RegularSecond"));
        assert!(res.documents[1].body.contains("query SetupFirst"));
    }

    #[test]
    fn extracts_from_vue_sfc_with_exact_line_numbers() {
        let vue = r#"<template>
  <div>
    <template v-if="ok">
      <span>gql`query NotInTemplate { id }`</span>
    </template>
  </div>
</template>

<script lang="ts">
export const Frag = /* GraphQL */ `
  fragment ItemCard on Item {
    id
  }
`;
</script>

<script setup lang="ts">
const query = graphql(`
  query GetItems {
    items { ...ItemCard }
  }
`);
</script>

<style scoped>
.card { color: red; }
</style>
"#;
        let res = extract_documents("src/ItemList.vue", vue);
        assert!(res.warnings.is_empty());
        assert_eq!(res.documents.len(), 2);
        assert!(res.documents[0].body.contains("fragment ItemCard"));
        assert_eq!(res.documents[0].line, 10);
        assert!(res.documents[1].body.contains("query GetItems"));
        assert_eq!(res.documents[1].line, 18);
    }

    #[test]
    fn regex_with_backtick_does_not_corrupt_scanner() {
        let src = r#"
const re = /`/;
const Q = gql`query AfterRegex { id }`;
"#;
        let res = extract_documents("re.ts", src);
        assert_eq!(res.documents.len(), 1);
        assert!(res.documents[0].body.contains("AfterRegex"));
    }

    #[test]
    fn vue_generic_script_setup_ts_generics_casts_and_nested_templates() {
        let vue = r#"<template>
  <div>{{ item }}</div>
</template>
<script setup lang="ts" generic="T extends Record<string, unknown>, U = number">
const Q1 = graphql<Record<string, (x: number) => boolean>>(`query VueGen { id }`);
const Q2 = gql<T>`query VueTaggedGen { name }`;
const Q3 = (/* GraphQL */ `query VueParenCast { count }`) as const;
const IGNORED = /* GraphQL */ `query BareCast { id }` as const;
const NON_GQL = `prefix ${`nested ${"gql`query Fake { id }`"}`} suffix`;
</script>
"#;
        let res = extract_documents("src/Generic.vue", vue);
        assert_eq!(res.documents.len(), 3);
        assert!(res.documents[0].body.contains("VueGen"));
        assert!(res.documents[1].body.contains("VueTaggedGen"));
        assert!(res.documents[2].body.contains("VueParenCast"));

        let ts = r#"
const a = gql<string>(`query A { id }` as const);
const b = gql(`query IgnoredAsString { id }` as string);
const c = `outer ${gql`query InnerReal { id }`} middle ${`#graphql
  query InnerHash { name }
`} end`;
const d = `no false positive ${`inner gql\`query Fake { id }\``}`;
const cmp = gql < 10; const y = x > (`not graphql`);
"#;
        let ts_res = extract_documents("src/generics.ts", ts);
        assert_eq!(ts_res.documents.len(), 3);
        assert!(ts_res.documents[0].body.contains("query A"));
        assert!(ts_res.documents[1].body.contains("InnerReal"));
        assert!(ts_res.documents[2].body.contains("InnerHash"));
    }

    #[test]
    fn deeply_nested_non_graphql_template_literals_never_overflow_stack() {
        let depth = 2_000usize;
        let mut src = String::from("const x = `");
        for _ in 0..depth {
            src.push_str("${`");
        }
        src.push_str("${gql`query DeepLeaf { id }`}");
        for _ in 0..depth {
            src.push_str("`}");
        }
        src.push_str("`;\n");
        let res = extract_documents("src/deep_non_gql.ts", &src);
        assert_eq!(res.documents.len(), 1);
        assert_eq!(res.documents[0].body.trim(), "query DeepLeaf { id }");
    }

    proptest! {
        #[test]
        fn extractor_never_panics_on_arbitrary_ts(input in ".*") {
            let _ = extract_from_js_ts("fuzz.ts", &input);
        }

        #[test]
        fn extractor_never_panics_on_arbitrary_vue(input in ".*") {
            let _ = extract_from_vue("fuzz.vue", &input);
        }

        #[test]
        fn extractor_never_panics_on_structured_noise(
            chunks in prop::collection::vec(
                prop_oneof![
                    Just("<script setup lang=\"ts\">".to_string()),
                    Just("<script setup lang=\"ts\" generic=\"T extends Record<string, unknown>\">".to_string()),
                    Just("</script>".to_string()),
                    Just("<template>".to_string()),
                    Just("</template>".to_string()),
                    Just("<!-- comment -->".to_string()),
                    Just("graphql(`".to_string()),
                    Just("graphql<Record<string, (x: number) => boolean>>(`".to_string()),
                    Just("gql<T>`".to_string()),
                    Just("gql`".to_string()),
                    Just("/* GraphQL */ `".to_string()),
                    Just("` as const".to_string()),
                    Just("` satisfies string".to_string()),
                    Just("`".to_string()),
                    Just("${".to_string()),
                    Just("}".to_string()),
                    Just("// comment\n".to_string()),
                    Just("/*".to_string()),
                    Just("*/".to_string()),
                    Just("\\`".to_string()),
                    Just("/`/g".to_string()),
                    Just("'\"`".to_string()),
                    ".{0,16}",
                ],
                0..40,
            )
        ) {
            let joined = chunks.concat();
            let _ = extract_from_js_ts("fuzz.tsx", &joined);
            let _ = extract_from_vue("fuzz.vue", &joined);
        }
    }
}
