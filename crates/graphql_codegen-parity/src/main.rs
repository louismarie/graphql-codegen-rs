#![forbid(unsafe_code)]

use clap::{Parser, Subcommand};
use graphql_codegen_core::{
    build_schema, declared_symbols, generate_with, parse_documents, CodegenConfig, Plugin, Source,
};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command as ProcessCommand;
use std::time::Instant;

#[derive(Debug, Parser)]
#[command(name = "graphql_codegen-parity")]
struct Cli {
    #[command(subcommand)]
    command: Command,
}

#[derive(Debug, Subcommand)]
enum Command {
    /// Run differential parity checks across all fixtures in parity/manifest.json.
    Verify {
        /// Fail with non-zero exit code if any fixture fails.
        #[arg(long)]
        strict: bool,
        /// Run the live upstream @graphql-codegen/cli oracle and tsc --noEmit --strict.
        #[arg(long)]
        live_oracle: bool,
    },
    /// Benchmark graphql-codegen-rs against upstream @graphql-codegen/cli on 90_stress_200_types.
    Bench {
        /// Fixture ID to benchmark (default: 90_stress_200_types).
        #[arg(long, default_value = "90_stress_200_types")]
        fixture: String,
        /// Number of steady-state Rust benchmark iterations.
        #[arg(long, default_value_t = 25)]
        rust_iters: usize,
        /// Number of steady-state upstream oracle iterations.
        #[arg(long, default_value_t = 5)]
        oracle_iters: usize,
    },
}

#[derive(Debug, Deserialize)]
struct Manifest {
    repo: String,
    upstream: String,
    cases: Vec<ManifestCase>,
}

#[derive(Debug, Deserialize)]
struct ManifestCase {
    id: String,
    #[serde(default)]
    category: String,
    description: String,
    fixture: String,
}

#[derive(Debug, Deserialize)]
struct OracleLiveReport {
    upstream: BTreeMap<String, Option<String>>,
    fixtures: Vec<OracleFixtureTiming>,
}

#[derive(Debug, Deserialize)]
struct OracleFixtureTiming {
    id: String,
    median_ms: f64,
}

#[derive(Debug, Deserialize)]
struct TscFileResult {
    pass: bool,
    errors: Vec<String>,
}

#[derive(Debug, Serialize)]
struct CaseReport {
    id: String,
    category: String,
    description: String,
    passed: bool,
    types_exact: bool,
    operations_exact: bool,
    live_oracle_exact: Option<bool>,
    tsc_passed: Option<bool>,
    symbols_emitted: usize,
    elapsed_us: u128,
    upstream_median_ms: Option<f64>,
    detail: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct BenchReport {
    fixture: String,
    types_bytes: usize,
    operations_bytes: usize,
    rust_iters: usize,
    rust_median_ms: f64,
    rust_min_ms: f64,
    oracle_iters: usize,
    upstream_median_ms: Option<f64>,
    speedup: Option<f64>,
}

#[derive(Debug, Serialize)]
struct ParityReport {
    repo: String,
    upstream: String,
    upstream_versions: BTreeMap<String, String>,
    passed: usize,
    total: usize,
    pass_rate_pct: f64,
    live_oracle: bool,
    tsc_passed: Option<usize>,
    tsc_total: Option<usize>,
    cases: Vec<CaseReport>,
}

#[derive(Debug)]
struct FixtureInputs {
    schema: Vec<Source>,
    documents: Vec<Source>,
    config: CodegenConfig,
}

fn load_fixture_inputs(dir: &Path) -> Result<FixtureInputs, Box<dyn std::error::Error>> {
    let schema_path = dir.join("schema.graphql");
    let schema_body = fs::read_to_string(&schema_path)
        .map_err(|e| format!("failed to read {}: {e}", schema_path.display()))?;
    let schema = vec![Source::new("schema.graphql", schema_body)];

    let ops_path = dir.join("operations.graphql");
    let documents = if ops_path.exists() {
        let ops_body = fs::read_to_string(&ops_path)
            .map_err(|e| format!("failed to read {}: {e}", ops_path.display()))?;
        vec![Source::new("operations.graphql", ops_body)]
    } else {
        Vec::new()
    };

    let config_path = dir.join("config.json");
    let config = if config_path.exists() {
        let cfg_str = fs::read_to_string(&config_path)
            .map_err(|e| format!("failed to read {}: {e}", config_path.display()))?;
        CodegenConfig::from_json(&cfg_str)?
    } else {
        CodegenConfig::default()
    };

    Ok(FixtureInputs {
        schema,
        documents,
        config,
    })
}

fn generate_both(inputs: &FixtureInputs) -> Result<(String, String), Box<dyn std::error::Error>> {
    let schema = build_schema(&inputs.schema)?;
    let documents = parse_documents(&inputs.documents)?;
    let types_ts = generate_with(&schema, &documents, &[Plugin::Typescript], &inputs.config)?;
    let ops_ts = generate_with(
        &schema,
        &documents,
        &[Plugin::TypescriptOperations],
        &inputs.config,
    )?;
    Ok((types_ts, ops_ts))
}

fn normalize_newlines(s: &str) -> String {
    s.replace("\r\n", "\n")
}

fn first_diff_summary(label: &str, expected: &str, actual: &str) -> Option<String> {
    let exp = normalize_newlines(expected);
    let act = normalize_newlines(actual);
    if exp == act {
        return None;
    }
    let exp_lines: Vec<&str> = exp.lines().collect();
    let act_lines: Vec<&str> = act.lines().collect();
    let max_lines = exp_lines.len().max(act_lines.len());
    for i in 0..max_lines {
        let e = exp_lines.get(i).copied();
        let a = act_lines.get(i).copied();
        if e != a {
            return Some(format!(
                "{label} mismatch at line {}: expected {:?}, got {:?}",
                i + 1,
                e.unwrap_or("<EOF>"),
                a.unwrap_or("<EOF>")
            ));
        }
    }
    Some(format!(
        "{label} trailing newline mismatch (expected {} bytes, got {} bytes)",
        exp.len(),
        act.len()
    ))
}

fn verify_manifest_completeness(manifest: &Manifest) -> Result<(), Box<dyn std::error::Error>> {
    let fixtures_root = Path::new("parity/fixtures");
    let mut on_disk = BTreeSet::new();
    for entry in fs::read_dir(fixtures_root)? {
        let entry = entry?;
        if entry.file_type()?.is_dir() && entry.path().join("schema.graphql").exists() {
            if let Some(name) = entry.file_name().to_str() {
                on_disk.insert(name.to_string());
            }
        }
    }
    let in_manifest: BTreeSet<String> = manifest.cases.iter().map(|c| c.id.clone()).collect();
    let missing: Vec<_> = on_disk.difference(&in_manifest).cloned().collect();
    if !missing.is_empty() {
        return Err(format!(
            "parity/manifest.json is missing fixture directories present on disk: {missing:?}"
        )
        .into());
    }
    Ok(())
}

fn run_node_oracle_live(
    out_dir: &Path,
    repeat: usize,
    fixture_ids: &[&str],
) -> Result<OracleLiveReport, Box<dyn std::error::Error>> {
    let mut cmd = ProcessCommand::new("node");
    cmd.arg("oracle/run-oracle.mjs")
        .arg("live")
        .arg("--out")
        .arg(out_dir)
        .arg("--repeat")
        .arg(repeat.to_string());
    for id in fixture_ids {
        cmd.arg(id);
    }
    let output = cmd
        .output()
        .map_err(|e| format!("failed to execute `node oracle/run-oracle.mjs live`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        let stdout = String::from_utf8_lossy(&output.stdout);
        return Err(format!(
            "live oracle failed with status {}:\nstderr: {stderr}\nstdout: {stdout}",
            output.status
        )
        .into());
    }
    let report: OracleLiveReport = serde_json::from_slice(&output.stdout)?;
    Ok(report)
}

fn run_node_oracle_tsc(
    files: &[PathBuf],
) -> Result<BTreeMap<String, TscFileResult>, Box<dyn std::error::Error>> {
    let mut cmd = ProcessCommand::new("node");
    cmd.arg("oracle/run-oracle.mjs").arg("tsc");
    for f in files {
        cmd.arg(f);
    }
    let output = cmd
        .output()
        .map_err(|e| format!("failed to execute `node oracle/run-oracle.mjs tsc`: {e}"))?;
    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(format!(
            "oracle tsc runner failed with status {}: {stderr}",
            output.status
        )
        .into());
    }
    let parsed: BTreeMap<String, TscFileResult> = serde_json::from_slice(&output.stdout)?;
    Ok(parsed)
}

fn load_recorded_upstream_versions(manifest: &Manifest) -> BTreeMap<String, String> {
    let mut versions = BTreeMap::new();
    if let Some(first) = manifest.cases.first() {
        let oracle_json = PathBuf::from("parity")
            .join(&first.fixture)
            .join("expected/oracle.json");
        if let Ok(text) = fs::read_to_string(oracle_json) {
            if let Ok(val) = serde_json::from_str::<serde_json::Value>(&text) {
                if let Some(obj) = val.get("upstream").and_then(|v| v.as_object()) {
                    for (k, v) in obj {
                        if let Some(s) = v.as_str() {
                            versions.insert(k.clone(), s.to_string());
                        }
                    }
                }
            }
        }
    }
    versions
}

fn run_verify(strict: bool, live_oracle: bool) -> Result<(), Box<dyn std::error::Error>> {
    let manifest_path = PathBuf::from("parity/manifest.json");
    let manifest: Manifest = serde_json::from_str(&fs::read_to_string(&manifest_path)?)?;
    verify_manifest_completeness(&manifest)?;

    let live_out_dir = PathBuf::from("parity/tmp/live-oracle");
    let rust_out_dir = PathBuf::from("parity/tmp/rust-out");

    let mut upstream_versions = load_recorded_upstream_versions(&manifest);
    let mut live_timings: BTreeMap<String, f64> = BTreeMap::new();

    if live_oracle {
        if live_out_dir.exists() {
            fs::remove_dir_all(&live_out_dir)?;
        }
        if rust_out_dir.exists() {
            fs::remove_dir_all(&rust_out_dir)?;
        }
        fs::create_dir_all(&live_out_dir)?;
        fs::create_dir_all(&rust_out_dir)?;

        println!(
            "Running live upstream @graphql-codegen/cli oracle across {} fixtures...",
            manifest.cases.len()
        );
        let live_report = run_node_oracle_live(&live_out_dir, 1, &[])?;
        upstream_versions.clear();
        for (k, v) in live_report.upstream {
            if let Some(ver) = v {
                upstream_versions.insert(k, ver);
            }
        }
        for fx in live_report.fixtures {
            live_timings.insert(fx.id, fx.median_ms);
        }
    }

    let mut rust_files_for_tsc: Vec<PathBuf> = Vec::new();
    let mut per_case_outputs: Vec<(String, PathBuf, PathBuf)> = Vec::new();
    let mut results = Vec::with_capacity(manifest.cases.len());

    for c in &manifest.cases {
        let dir = PathBuf::from("parity").join(&c.fixture);
        let inputs = load_fixture_inputs(&dir)?;

        let t0 = Instant::now();
        let gen_result = generate_both(&inputs);
        let elapsed_us = t0.elapsed().as_micros();

        match gen_result {
            Err(err) => {
                results.push(CaseReport {
                    id: c.id.clone(),
                    category: c.category.clone(),
                    description: c.description.clone(),
                    passed: false,
                    types_exact: false,
                    operations_exact: false,
                    live_oracle_exact: if live_oracle { Some(false) } else { None },
                    tsc_passed: if live_oracle { Some(false) } else { None },
                    symbols_emitted: 0,
                    elapsed_us,
                    upstream_median_ms: live_timings.get(&c.id).copied(),
                    detail: format!("codegen error: {err}"),
                });
            }
            Ok((types_ts, ops_ts)) => {
                let expected_types = fs::read_to_string(dir.join("expected/types.ts"))?;
                let expected_ops = fs::read_to_string(dir.join("expected/operations.ts"))?;

                let mut diffs = Vec::new();
                let types_exact =
                    match first_diff_summary("expected/types.ts", &expected_types, &types_ts) {
                        None => true,
                        Some(msg) => {
                            diffs.push(msg);
                            false
                        }
                    };
                let operations_exact =
                    match first_diff_summary("expected/operations.ts", &expected_ops, &ops_ts) {
                        None => true,
                        Some(msg) => {
                            diffs.push(msg);
                            false
                        }
                    };

                let live_exact = if live_oracle {
                    let live_types = fs::read_to_string(live_out_dir.join(&c.id).join("types.ts"))?;
                    let live_ops =
                        fs::read_to_string(live_out_dir.join(&c.id).join("operations.ts"))?;
                    let mut ok = true;
                    if let Some(msg) =
                        first_diff_summary("live-oracle/types.ts", &live_types, &types_ts)
                    {
                        diffs.push(msg);
                        ok = false;
                    }
                    if let Some(msg) =
                        first_diff_summary("live-oracle/operations.ts", &live_ops, &ops_ts)
                    {
                        diffs.push(msg);
                        ok = false;
                    }

                    let case_rust_dir = rust_out_dir.join(&c.id);
                    fs::create_dir_all(&case_rust_dir)?;
                    let rust_types_path = fs::canonicalize(&rust_out_dir)?
                        .join(&c.id)
                        .join("types.ts");
                    let rust_ops_path = fs::canonicalize(&rust_out_dir)?
                        .join(&c.id)
                        .join("operations.ts");
                    fs::write(&rust_types_path, &types_ts)?;
                    fs::write(&rust_ops_path, &ops_ts)?;
                    rust_files_for_tsc.push(rust_types_path.clone());
                    rust_files_for_tsc.push(rust_ops_path.clone());
                    per_case_outputs.push((c.id.clone(), rust_types_path, rust_ops_path));

                    Some(ok)
                } else {
                    None
                };

                let symbols_count =
                    declared_symbols(&types_ts).len() + declared_symbols(&ops_ts).len();
                let passed = types_exact && operations_exact && live_exact.unwrap_or(true);
                let detail = if diffs.is_empty() {
                    format!(
                        "exact byte-for-byte match ({symbols_count} symbols, {} + {} bytes)",
                        types_ts.len(),
                        ops_ts.len()
                    )
                } else {
                    diffs.join("; ")
                };

                results.push(CaseReport {
                    id: c.id.clone(),
                    category: c.category.clone(),
                    description: c.description.clone(),
                    passed,
                    types_exact,
                    operations_exact,
                    live_oracle_exact: live_exact,
                    tsc_passed: None,
                    symbols_emitted: symbols_count,
                    elapsed_us,
                    upstream_median_ms: live_timings.get(&c.id).copied(),
                    detail,
                });
            }
        }
    }

    let mut tsc_passed_files: Option<usize> = None;
    let mut tsc_total_files: Option<usize> = None;

    if live_oracle && !rust_files_for_tsc.is_empty() {
        println!(
            "Running `tsc --noEmit --strict` on {} Rust-generated TypeScript files...",
            rust_files_for_tsc.len()
        );
        let tsc_map = run_node_oracle_tsc(&rust_files_for_tsc)?;
        let mut passed_count = 0usize;
        let total_count = rust_files_for_tsc.len();
        for res in tsc_map.values() {
            if res.pass {
                passed_count += 1;
            }
        }
        tsc_passed_files = Some(passed_count);
        tsc_total_files = Some(total_count);

        let mut case_paths: BTreeMap<String, (PathBuf, PathBuf)> = BTreeMap::new();
        for (id, t_path, o_path) in per_case_outputs {
            case_paths.insert(id, (t_path, o_path));
        }

        for r in &mut results {
            if let Some((t_path, o_path)) = case_paths.get(&r.id) {
                let t_key = t_path.to_string_lossy().to_string();
                let o_key = o_path.to_string_lossy().to_string();
                let t_res = tsc_map.get(&t_key);
                let o_res = tsc_map.get(&o_key);
                let t_ok = t_res.is_some_and(|x| x.pass);
                let o_ok = o_res.is_some_and(|x| x.pass);
                let both_ok = t_ok && o_ok;
                r.tsc_passed = Some(both_ok);
                if !both_ok {
                    r.passed = false;
                    let mut errs = Vec::new();
                    if let Some(tr) = t_res {
                        if !tr.pass {
                            errs.push(format!("types.ts tsc: {}", tr.errors.join(" | ")));
                        }
                    }
                    if let Some(or) = o_res {
                        if !or.pass {
                            errs.push(format!("operations.ts tsc: {}", or.errors.join(" | ")));
                        }
                    }
                    if r.detail.starts_with("exact") {
                        r.detail = errs.join("; ");
                    } else {
                        r.detail.push_str("; ");
                        r.detail.push_str(&errs.join("; "));
                    }
                } else if r.passed {
                    r.detail.push_str(" + tsc --noEmit --strict OK");
                }
            }
        }
    }

    let passed = results.iter().filter(|r| r.passed).count();
    let total = results.len();
    let pass_rate_pct = if total == 0 {
        100.0
    } else {
        (passed as f64) * 100.0 / (total as f64)
    };

    let report = ParityReport {
        repo: manifest.repo.clone(),
        upstream: manifest.upstream.clone(),
        upstream_versions,
        passed,
        total,
        pass_rate_pct,
        live_oracle,
        tsc_passed: tsc_passed_files,
        tsc_total: tsc_total_files,
        cases: results,
    };

    fs::write(
        "parity/parity-report.json",
        format!("{}\n", serde_json::to_string_pretty(&report)?),
    )?;

    let md = render_parity_md(&report);
    fs::write("PARITY.md", md)?;

    for c in &report.cases {
        if !c.passed {
            eprintln!("FAIL [{}]: {}", c.id, c.detail);
        }
    }

    println!(
        "Parity ({}): {}/{} ({:.1}%)",
        if live_oracle {
            "live-oracle + tsc"
        } else {
            "recorded corpus"
        },
        report.passed,
        report.total,
        report.pass_rate_pct
    );
    if let (Some(tp), Some(tt)) = (report.tsc_passed, report.tsc_total) {
        println!("TypeScript strict check (`tsc --noEmit --strict`): {tp}/{tt} files passed");
    }

    if strict && passed != total {
        return Err(format!("parity gate failed: {passed}/{total}").into());
    }
    Ok(())
}

fn render_parity_md(report: &ParityReport) -> String {
    let mut md = String::new();
    md.push_str(&format!("# Parity Scoreboard — {}\n\n", report.repo));
    md.push_str(&format!("Upstream target: `{}`\n\n", report.upstream));

    if !report.upstream_versions.is_empty() {
        let versions: Vec<String> = report
            .upstream_versions
            .iter()
            .map(|(k, v)| format!("`{k}@{v}`"))
            .collect();
        md.push_str(&format!("Oracle packages: {}\n\n", versions.join(", ")));
    }

    let mode_label = if report.live_oracle {
        "Live Oracle + Recorded Corpus Score"
    } else {
        "Recorded Corpus Score"
    };
    md.push_str(&format!(
        "**{mode_label}:** `{}/{}` ({:.1}%) — byte-for-byte exact match on both `types.ts` (`typescript` plugin) and `operations.ts` (`typescript-operations` plugin)\n\n",
        report.passed, report.total, report.pass_rate_pct
    ));

    if let (Some(tp), Some(tt)) = (report.tsc_passed, report.tsc_total) {
        md.push_str(&format!(
            "**TypeScript Strict Verification (`tsc --noEmit --strict`):** `{tp}/{tt}` generated files passed\n\n"
        ));
    }

    if report.live_oracle {
        md.push_str("| Case | Category | Status | Rust (us) | Upstream (ms) | `tsc` | Detail |\n");
        md.push_str("|---|---|---|---:|---:|---|---|\n");
        for c in &report.cases {
            let icon = if c.passed { "PASS" } else { "FAIL" };
            let up = c
                .upstream_median_ms
                .map(|m| format!("{m:.2}"))
                .unwrap_or_else(|| "-".to_string());
            let tsc = match c.tsc_passed {
                Some(true) => "PASS",
                Some(false) => "FAIL",
                None => "-",
            };
            md.push_str(&format!(
                "| `{}` | {} | {icon} | {} | {up} | {tsc} | {} |\n",
                c.id,
                c.category,
                c.elapsed_us,
                c.detail.replace('|', "\\|")
            ));
        }
    } else {
        md.push_str("| Case | Category | Status | Rust (us) | Detail |\n");
        md.push_str("|---|---|---|---:|---|\n");
        for c in &report.cases {
            let icon = if c.passed { "PASS" } else { "FAIL" };
            md.push_str(&format!(
                "| `{}` | {} | {icon} | {} | {} |\n",
                c.id,
                c.category,
                c.elapsed_us,
                c.detail.replace('|', "\\|")
            ));
        }
    }

    if let Ok(text) = fs::read_to_string("parity/bench-report.json") {
        if let Ok(bench) = serde_json::from_str::<BenchReport>(&text) {
            md.push_str("\n## Benchmark (`");
            md.push_str(&bench.fixture);
            md.push_str("`)\n\n");
            md.push_str(&format!(
                "Generated output size: `{} bytes` (`types.ts`) + `{} bytes` (`operations.ts`).\n\n",
                bench.types_bytes, bench.operations_bytes
            ));
            md.push_str("| Engine | Mode | Median (ms) | Speedup |\n");
            md.push_str("|---|---|---:|---:|\n");
            if let Some(up_ms) = bench.upstream_median_ms {
                md.push_str(&format!(
                    "| `@graphql-codegen/cli` (Node.js) | in-process steady-state ({} runs) | {:.2} | 1.0x |\n",
                    bench.oracle_iters, up_ms
                ));
            }
            let sp = bench
                .speedup
                .map(|s| format!("**{s:.1}x**"))
                .unwrap_or_else(|| "-".to_string());
            md.push_str(&format!(
                "| `graphql-codegen-rs` (Rust release) | in-process steady-state ({} runs) | {:.2} | {sp} |\n",
                bench.rust_iters, bench.rust_median_ms
            ));
        }
    }

    md
}

fn median_f64(values: &mut [f64]) -> f64 {
    values.sort_by(|a, b| a.total_cmp(b));
    let n = values.len();
    if n == 0 {
        return 0.0;
    }
    if n % 2 == 1 {
        values[n / 2]
    } else {
        (values[n / 2 - 1] + values[n / 2]) / 2.0
    }
}

fn run_bench(
    fixture_id: &str,
    rust_iters: usize,
    oracle_iters: usize,
) -> Result<(), Box<dyn std::error::Error>> {
    let fixture_dir = PathBuf::from("parity/fixtures").join(fixture_id);
    if !fixture_dir.exists() {
        return Err(format!("benchmark fixture not found: {}", fixture_dir.display()).into());
    }
    let inputs = load_fixture_inputs(&fixture_dir)?;

    // Warm-up
    let (types_ts, ops_ts) = generate_both(&inputs)?;

    let mut rust_runs_ms = Vec::with_capacity(rust_iters);
    for _ in 0..rust_iters {
        let t0 = Instant::now();
        let _ = generate_both(&inputs)?;
        rust_runs_ms.push(t0.elapsed().as_secs_f64() * 1000.0);
    }
    let rust_median_ms = median_f64(&mut rust_runs_ms);
    let rust_min_ms = rust_runs_ms.iter().copied().fold(f64::INFINITY, f64::min);

    println!(
        "Fixture `{fixture_id}` ({} bytes types.ts + {} bytes operations.ts):",
        types_ts.len(),
        ops_ts.len()
    );
    println!(
        "  graphql-codegen-rs (Rust, median of {rust_iters} runs): {rust_median_ms:.3} ms (min {rust_min_ms:.3} ms)"
    );

    let mut upstream_median_ms: Option<f64> = None;
    let mut speedup: Option<f64> = None;

    let oracle_nm = Path::new("oracle/node_modules");
    if oracle_nm.exists() {
        let bench_out = PathBuf::from("parity/tmp/bench-oracle");
        fs::create_dir_all(&bench_out)?;
        let oracle_report = run_node_oracle_live(&bench_out, oracle_iters, &[fixture_id])?;
        if let Some(fx) = oracle_report.fixtures.iter().find(|f| f.id == fixture_id) {
            let up_ms = fx.median_ms;
            let sp = if rust_median_ms > 0.0 {
                up_ms / rust_median_ms
            } else {
                0.0
            };
            upstream_median_ms = Some(up_ms);
            speedup = Some(sp);
            println!(
                "  @graphql-codegen/cli (Node.js in-process, median of {oracle_iters} runs): {up_ms:.3} ms"
            );
            println!("  Speedup (in-process steady-state): {sp:.1}x faster");
        }
    } else {
        println!(
            "  @graphql-codegen/cli comparison skipped (install oracle deps with `npm --prefix oracle ci`)"
        );
    }

    let bench_report = BenchReport {
        fixture: fixture_id.to_string(),
        types_bytes: types_ts.len(),
        operations_bytes: ops_ts.len(),
        rust_iters,
        rust_median_ms,
        rust_min_ms,
        oracle_iters,
        upstream_median_ms,
        speedup,
    };
    fs::write(
        "parity/bench-report.json",
        format!("{}\n", serde_json::to_string_pretty(&bench_report)?),
    )?;

    Ok(())
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let cli = Cli::parse();
    match cli.command {
        Command::Verify {
            strict,
            live_oracle,
        } => run_verify(strict, live_oracle),
        Command::Bench {
            fixture,
            rust_iters,
            oracle_iters,
        } => run_bench(&fixture, rust_iters, oracle_iters),
    }
}
