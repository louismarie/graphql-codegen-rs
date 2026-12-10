//! Deterministic path & glob expansion (`*`, `?`, `**`, `{a,b}`) with zero external dependencies.

use std::collections::BTreeSet;
use std::fs;
use std::path::{Component, Path, PathBuf};

/// Safety limit on brace expansion combinations to avoid exponential blowup on adversarial globs.
const MAX_BRACE_EXPANSIONS: usize = 64;

/// Expands balanced `{a,b,c}` brace groups into concrete glob patterns (bounded by
/// [`MAX_BRACE_EXPANSIONS`]). Unbalanced braces are left literal.
fn expand_braces(pattern: &str) -> Vec<String> {
    let mut work = vec![pattern.to_string()];
    let mut out = Vec::new();
    while let Some(cur) = work.pop() {
        if out.len() + work.len() >= MAX_BRACE_EXPANSIONS {
            out.push(cur);
            continue;
        }
        if let Some((open, close, alts)) = find_first_brace_group(&cur) {
            let prefix = &cur[..open];
            let suffix = &cur[close + 1..];
            for alt in alts.into_iter().rev() {
                work.push(format!("{prefix}{alt}{suffix}"));
            }
        } else {
            out.push(cur);
        }
    }
    out
}

/// Finds the first top-level balanced `{a,b}` group containing at least one `,`.
fn find_first_brace_group(s: &str) -> Option<(usize, usize, Vec<&str>)> {
    let bytes = s.as_bytes();
    let mut i = 0;
    while i < bytes.len() {
        if bytes[i] == b'{' {
            let mut depth = 0usize;
            let mut part_start = i + 1;
            let mut parts: Vec<&str> = Vec::new();
            let mut j = i;
            while j < bytes.len() {
                match bytes[j] {
                    b'{' => depth += 1,
                    b',' if depth == 1 => {
                        parts.push(&s[part_start..j]);
                        part_start = j + 1;
                    }
                    b'}' => {
                        depth = depth.saturating_sub(1);
                        if depth == 0 {
                            if !parts.is_empty() {
                                parts.push(&s[part_start..j]);
                                return Some((i, j, parts));
                            }
                            break;
                        }
                    }
                    _ => {}
                }
                j += 1;
            }
        }
        i += 1;
    }
    None
}

/// Resolves a list of file paths or glob patterns relative to `base_dir`, returning sorted,
/// deduplicated file paths. Patterns prefixed with `!` exclude matching files.
pub fn expand_patterns(base_dir: &Path, patterns: &[String]) -> Result<Vec<PathBuf>, String> {
    let mut results = BTreeSet::new();
    let mut excludes = BTreeSet::new();
    for pat in patterns {
        if let Some(neg) = pat.strip_prefix('!') {
            if let Ok(matched) = expand_one(base_dir, neg) {
                for p in matched {
                    excludes.insert(p);
                }
            }
            continue;
        }
        let matched = expand_one(base_dir, pat)?;
        if matched.is_empty() {
            return Err(format!("no files matched pattern \"{pat}\""));
        }
        for p in matched {
            results.insert(p);
        }
    }
    Ok(results.difference(&excludes).cloned().collect())
}

/// Lenient variant of [`expand_patterns`] used by `doctor` so non-matching globs or missing
/// paths yield an empty list rather than aborting workspace analysis.
pub fn expand_patterns_lenient(base_dir: &Path, patterns: &[String]) -> Vec<PathBuf> {
    let mut results = BTreeSet::new();
    let mut excludes = BTreeSet::new();
    for pat in patterns {
        if let Some(neg) = pat.strip_prefix('!') {
            if let Ok(matched) = expand_one(base_dir, neg) {
                for p in matched {
                    excludes.insert(p);
                }
            }
            continue;
        }
        if let Ok(matched) = expand_one(base_dir, pat) {
            for p in matched {
                results.insert(p);
            }
        }
    }
    results.difference(&excludes).cloned().collect()
}

fn has_glob_meta(s: &str) -> bool {
    s.contains('*') || s.contains('?') || (s.contains('{') && s.contains('}'))
}

fn expand_one(base_dir: &Path, pattern: &str) -> Result<Vec<PathBuf>, String> {
    let expanded_patterns = expand_braces(pattern);
    if expanded_patterns.len() > 1 {
        let mut combined = BTreeSet::new();
        for sub in expanded_patterns {
            if let Ok(paths) = expand_one_single(base_dir, &sub) {
                for p in paths {
                    combined.insert(p);
                }
            }
        }
        return Ok(combined.into_iter().collect());
    }
    expand_one_single(base_dir, pattern)
}

fn expand_one_single(base_dir: &Path, pattern: &str) -> Result<Vec<PathBuf>, String> {
    let normalized = pattern.replace('\\', "/");
    if !has_glob_meta(&normalized) {
        let p = PathBuf::from(pattern);
        let full = if p.is_absolute() { p } else { base_dir.join(p) };
        if !full.exists() {
            return Err(format!("path does not exist: {}", full.display()));
        }
        if full.is_dir() {
            let mut files = Vec::new();
            collect_graphql_files(&full, &mut files)?;
            files.sort();
            return Ok(files);
        }
        return Ok(vec![full]);
    }

    // Split into static prefix directory + glob segments
    let pat_path = Path::new(&normalized);
    let mut root = if pat_path.is_absolute() {
        PathBuf::from("/")
    } else {
        base_dir.to_path_buf()
    };

    let mut segments: Vec<String> = Vec::new();
    let mut seen_meta = false;
    for comp in pat_path.components() {
        match comp {
            Component::RootDir => {}
            Component::CurDir => {}
            Component::ParentDir => {
                if !seen_meta {
                    root.push("..");
                } else {
                    segments.push("..".to_string());
                }
            }
            Component::Normal(os) => {
                let s = os.to_string_lossy().to_string();
                if !seen_meta && !has_glob_meta(&s) {
                    root.push(&s);
                } else {
                    seen_meta = true;
                    segments.push(s);
                }
            }
            Component::Prefix(p) => {
                root.push(p.as_os_str());
            }
        }
    }

    if !root.exists() {
        return Ok(Vec::new());
    }

    let mut out = BTreeSet::new();
    walk_glob(&root, &segments, &mut out)?;
    Ok(out.into_iter().collect())
}

fn collect_graphql_files(dir: &Path, out: &mut Vec<PathBuf>) -> Result<(), String> {
    let entries = fs::read_dir(dir).map_err(|e| format!("read_dir {}: {e}", dir.display()))?;
    for entry in entries {
        let entry = entry.map_err(|e| format!("dir entry error: {e}"))?;
        let path = entry.path();
        if path.is_dir() {
            collect_graphql_files(&path, out)?;
        } else if let Some(ext) = path.extension().and_then(|e| e.to_str()) {
            if matches!(ext, "graphql" | "gql" | "graphqls") {
                out.push(path);
            }
        }
    }
    Ok(())
}

fn walk_glob(dir: &Path, segments: &[String], out: &mut BTreeSet<PathBuf>) -> Result<(), String> {
    let Some((head, tail)) = segments.split_first() else {
        if dir.is_file() {
            out.insert(dir.to_path_buf());
        }
        return Ok(());
    };

    if head == "**" {
        // Zero directories matched
        walk_glob(dir, tail, out)?;
        // One or more directories matched
        if dir.is_dir() {
            let entries =
                fs::read_dir(dir).map_err(|e| format!("read_dir {}: {e}", dir.display()))?;
            for entry in entries {
                let entry = entry.map_err(|e| format!("dir entry error: {e}"))?;
                let path = entry.path();
                if path.is_dir() {
                    walk_glob(&path, segments, out)?;
                }
            }
        }
        return Ok(());
    }

    if !dir.is_dir() {
        return Ok(());
    }
    let entries = fs::read_dir(dir).map_err(|e| format!("read_dir {}: {e}", dir.display()))?;
    for entry in entries {
        let entry = entry.map_err(|e| format!("dir entry error: {e}"))?;
        let name = entry.file_name().to_string_lossy().to_string();
        if wildcard_match(head, &name) {
            let path = entry.path();
            if tail.is_empty() {
                if path.is_file() {
                    out.insert(path);
                }
            } else if path.is_dir() {
                walk_glob(&path, tail, out)?;
            }
        }
    }
    Ok(())
}

fn wildcard_match(pattern: &str, text: &str) -> bool {
    let p: Vec<char> = pattern.chars().collect();
    let t: Vec<char> = text.chars().collect();
    let (mut pi, mut ti) = (0usize, 0usize);
    let mut star_idx: Option<usize> = None;
    let mut match_idx = 0usize;

    while ti < t.len() {
        if pi < p.len() && (p[pi] == '?' || p[pi] == t[ti]) {
            pi += 1;
            ti += 1;
        } else if pi < p.len() && p[pi] == '*' {
            star_idx = Some(pi);
            match_idx = ti;
            pi += 1;
        } else if let Some(si) = star_idx {
            pi = si + 1;
            match_idx += 1;
            ti = match_idx;
        } else {
            return false;
        }
    }
    while pi < p.len() && p[pi] == '*' {
        pi += 1;
    }
    pi == p.len()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn wildcard_matching_works() {
        assert!(wildcard_match("*.graphql", "users.graphql"));
        assert!(!wildcard_match("*.graphql", "users.ts"));
        assert!(wildcard_match("op_?.gql", "op_1.gql"));
        assert!(!wildcard_match("op_?.gql", "op_12.gql"));
        assert!(wildcard_match("*query*.*", "user_query.graphql"));
    }

    #[test]
    fn brace_expansion_handles_multi_extension_globs() {
        assert_eq!(
            expand_braces("src/**/*.{graphql,ts,tsx,vue}"),
            vec![
                "src/**/*.graphql",
                "src/**/*.ts",
                "src/**/*.tsx",
                "src/**/*.vue",
            ]
        );
        assert_eq!(expand_braces("src/a.graphql"), vec!["src/a.graphql"]);
        assert_eq!(
            expand_braces("packages/{web,api}/src/*.{ts,tsx}"),
            vec![
                "packages/web/src/*.ts",
                "packages/web/src/*.tsx",
                "packages/api/src/*.ts",
                "packages/api/src/*.tsx",
            ]
        );
    }
}
