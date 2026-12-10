//! Explicit schema / fragment / document dependency graph for incremental `--watch` rebuilds.
//!
//! Tracks per-file SHA-256 content hashes, parsed ASTs, defined fragments, and reverse
//! fragment consumer edges (`fragment -> files spreading it`) so editing a single `.vue`,
//! `.ts`, `.tsx`, or `.graphql` file in a 500-file monorepo invalidates and regenerates
//! **only** the affected outputs in sub-millisecond to low-single-digit millisecond time.

use crate::ast::{
    print_fragment, Definition, Document, FragmentDefinition, Selection, SelectionSet,
};
use crate::cache::sha256_bytes;
use crate::client_preset::{
    generate_client_preset_from_loaded, ClientPresetConfig, ClientPresetOutput, LoadedSource,
};
use crate::config::CodegenConfig;
use crate::extract::ExtractionWarning;
use crate::near_operation_file::{
    compute_output_path_for_fragment, emit_single_near_operation_file, NearOperationFileConfig,
    RegisteredFragment,
};
use crate::schema::Schema;
use crate::validate::{validate_sourced_documents, SourcedDocument, ValidationOptions};
use crate::{
    extract_and_parse_one, extract_and_parse_sources_parallel, generate_with_output_path,
    introspection, is_blank, parser, CodegenError, Plugin, Source,
};
use std::collections::{BTreeMap, BTreeSet, HashMap, VecDeque};

#[derive(Debug, Clone)]
struct CachedSchemaFile {
    content_hash: [u8; 32],
    document: Option<Document>,
}

#[derive(Debug, Clone)]
struct CachedDocFile {
    content_hash: [u8; 32],
    /// `(raw_sdl, parsed_document)` entries extracted from this source file.
    docs: Vec<(String, Document)>,
    warnings: Vec<ExtractionWarning>,
    /// Fragments defined in this file (`fragment_name -> canonical printed body`).
    defined_fragments: BTreeMap<String, String>,
    /// Direct fragment spreads referenced by definitions in this file.
    referenced_fragments: BTreeSet<String>,
}

/// Result of applying one or more file changes to an [`IncrementalGraph`].
#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct InvalidationResult {
    /// True when the GraphQL schema changed (all targets/outputs depending on the schema are affected).
    pub schema_changed: bool,
    /// Document source files whose content changed.
    pub changed_doc_files: BTreeSet<String>,
    /// Exact transitive set of document source files whose generated outputs must be rebuilt
    /// (changed files + any files transitively spreading fragments modified/added/removed).
    pub affected_doc_files: BTreeSet<String>,
    /// Document source files removed from the workspace.
    pub removed_doc_files: BTreeSet<String>,
    /// Extraction warnings from newly parsed files.
    pub warnings: Vec<ExtractionWarning>,
}

impl InvalidationResult {
    pub fn is_empty(&self) -> bool {
        !self.schema_changed
            && self.changed_doc_files.is_empty()
            && self.affected_doc_files.is_empty()
            && self.removed_doc_files.is_empty()
    }
}

/// Incremental schema/fragment/document dependency graph backing `--watch` mode.
#[derive(Debug, Clone)]
pub struct IncrementalGraph {
    schema_files: BTreeMap<String, CachedSchemaFile>,
    schema: Schema,
    doc_files: BTreeMap<String, CachedDocFile>,
    /// Reverse index: `fragment_name -> set of source files that define it`.
    fragment_definers: BTreeMap<String, BTreeSet<String>>,
    /// Reverse index: `fragment_name -> set of source files that spread it`.
    fragment_consumers: BTreeMap<String, BTreeSet<String>>,
}

fn collect_spread_names(set: &SelectionSet, out: &mut BTreeSet<String>) {
    let mut stack: Vec<&SelectionSet> = vec![set];
    while let Some(cur) = stack.pop() {
        for sel in &cur.selections {
            match sel {
                Selection::Field(f) => {
                    if let Some(sub) = &f.selection_set {
                        stack.push(sub);
                    }
                }
                Selection::InlineFragment(i) => stack.push(&i.selection_set),
                Selection::FragmentSpread(s) => {
                    out.insert(s.name.clone());
                }
            }
        }
    }
}

fn summarize_doc_file(
    content_hash: [u8; 32],
    docs: Vec<(String, Document)>,
    warnings: Vec<ExtractionWarning>,
) -> CachedDocFile {
    let mut defined_fragments = BTreeMap::new();
    let mut referenced_fragments = BTreeSet::new();
    for (_, doc) in &docs {
        for def in &doc.definitions {
            match def {
                Definition::Fragment(f) => {
                    defined_fragments.insert(f.name.clone(), print_fragment(f));
                    collect_spread_names(&f.selection_set, &mut referenced_fragments);
                }
                Definition::Operation(op) => {
                    collect_spread_names(&op.selection_set, &mut referenced_fragments);
                }
                _ => {}
            }
        }
    }
    CachedDocFile {
        content_hash,
        docs,
        warnings,
        defined_fragments,
        referenced_fragments,
    }
}

fn parse_schema_source(s: &Source) -> Result<CachedSchemaFile, CodegenError> {
    let content_hash = sha256_bytes(s.body.as_bytes());
    let doc = if introspection::is_introspection_json(&s.name, &s.body) {
        Some(
            introspection::parse_introspection_json(&s.body).map_err(|e| {
                CodegenError::InSource {
                    source_name: s.name.clone(),
                    error: Box::new(e),
                }
            })?,
        )
    } else if is_blank(&s.body) {
        None
    } else {
        Some(
            parser::parse_document(&s.body).map_err(|e| CodegenError::InSource {
                source_name: s.name.clone(),
                error: Box::new(e),
            })?,
        )
    };
    Ok(CachedSchemaFile {
        content_hash,
        document: doc,
    })
}

fn rebuild_schema(
    schema_files: &BTreeMap<String, CachedSchemaFile>,
) -> Result<Schema, CodegenError> {
    let docs: Vec<Document> = schema_files
        .values()
        .filter_map(|c| c.document.clone())
        .collect();
    if docs.is_empty() {
        return Err(CodegenError::Schema(
            "no type definitions found in schema sources".into(),
        ));
    }
    Schema::build(&docs)
}

impl IncrementalGraph {
    /// Builds the initial dependency graph from schema and document sources (extracting and
    /// parsing documents in parallel across CPU cores).
    pub fn build(schema_sources: &[Source], doc_sources: &[Source]) -> Result<Self, CodegenError> {
        let mut schema_files = BTreeMap::new();
        for s in schema_sources {
            schema_files.insert(s.name.clone(), parse_schema_source(s)?);
        }
        let schema = rebuild_schema(&schema_files)?;

        let mut sorted: Vec<&Source> = doc_sources.iter().collect();
        sorted.sort_by(|a, b| a.name.cmp(&b.name));
        let parsed_items = extract_and_parse_sources_parallel(&sorted)?;

        let mut doc_files = BTreeMap::new();
        let mut fragment_definers: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
        let mut fragment_consumers: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();

        for (src, item) in sorted.iter().zip(parsed_items) {
            let hash = sha256_bytes(src.body.as_bytes());
            let cached = summarize_doc_file(hash, item.docs, item.warnings);
            for frag_name in cached.defined_fragments.keys() {
                fragment_definers
                    .entry(frag_name.clone())
                    .or_default()
                    .insert(src.name.clone());
            }
            for frag_name in &cached.referenced_fragments {
                fragment_consumers
                    .entry(frag_name.clone())
                    .or_default()
                    .insert(src.name.clone());
            }
            doc_files.insert(src.name.clone(), cached);
        }

        Ok(IncrementalGraph {
            schema_files,
            schema,
            doc_files,
            fragment_definers,
            fragment_consumers,
        })
    }

    pub fn schema(&self) -> &Schema {
        &self.schema
    }

    pub fn schema_file_count(&self) -> usize {
        self.schema_files.len()
    }

    pub fn doc_file_count(&self) -> usize {
        self.doc_files.len()
    }

    pub fn doc_file_names(&self) -> BTreeSet<String> {
        self.doc_files.keys().cloned().collect()
    }

    /// Returns all document files that transitively depend on `fragment_name`.
    pub fn fragment_dependents(&self, fragment_name: &str) -> BTreeSet<String> {
        self.transitive_dependents_of_fragments([fragment_name.to_string()])
    }

    /// Returns all document files that transitively depend on any fragment defined in `file_name`.
    pub fn file_dependents(&self, file_name: &str) -> BTreeSet<String> {
        let Some(entry) = self.doc_files.get(file_name) else {
            return BTreeSet::new();
        };
        let mut deps =
            self.transitive_dependents_of_fragments(entry.defined_fragments.keys().cloned());
        deps.remove(file_name);
        deps
    }

    fn transitive_dependents_of_fragments<I>(&self, seeds: I) -> BTreeSet<String>
    where
        I: IntoIterator<Item = String>,
    {
        let mut affected_files: BTreeSet<String> = BTreeSet::new();
        let mut visited_frags: BTreeSet<String> = BTreeSet::new();
        let mut queue: VecDeque<String> = VecDeque::new();
        for frag in seeds {
            if visited_frags.insert(frag.clone()) {
                queue.push_back(frag);
            }
        }
        while let Some(frag) = queue.pop_front() {
            if let Some(consumers) = self.fragment_consumers.get(&frag) {
                for consumer_file in consumers {
                    if affected_files.insert(consumer_file.clone()) {
                        if let Some(cached) = self.doc_files.get(consumer_file) {
                            for re_exported in cached.defined_fragments.keys() {
                                if visited_frags.insert(re_exported.clone()) {
                                    queue.push_back(re_exported.clone());
                                }
                            }
                        }
                    }
                }
            }
        }
        affected_files
    }

    fn detach_file_indexes(&mut self, file_name: &str, old: &CachedDocFile) {
        for frag_name in old.defined_fragments.keys() {
            if let Some(set) = self.fragment_definers.get_mut(frag_name) {
                set.remove(file_name);
                if set.is_empty() {
                    self.fragment_definers.remove(frag_name);
                }
            }
        }
        for frag_name in &old.referenced_fragments {
            if let Some(set) = self.fragment_consumers.get_mut(frag_name) {
                set.remove(file_name);
                if set.is_empty() {
                    self.fragment_consumers.remove(frag_name);
                }
            }
        }
    }

    fn attach_file_indexes(&mut self, file_name: &str, entry: &CachedDocFile) {
        for frag_name in entry.defined_fragments.keys() {
            self.fragment_definers
                .entry(frag_name.clone())
                .or_default()
                .insert(file_name.to_string());
        }
        for frag_name in &entry.referenced_fragments {
            self.fragment_consumers
                .entry(frag_name.clone())
                .or_default()
                .insert(file_name.to_string());
        }
    }

    /// Incrementally updates a single schema file. Returns `Ok(true)` if the schema changed.
    pub fn update_schema_file(&mut self, source: &Source) -> Result<bool, CodegenError> {
        let new_hash = sha256_bytes(source.body.as_bytes());
        if self
            .schema_files
            .get(&source.name)
            .is_some_and(|old| old.content_hash == new_hash)
        {
            return Ok(false);
        }
        let parsed = parse_schema_source(source)?;
        let prev = self.schema_files.insert(source.name.clone(), parsed);
        match rebuild_schema(&self.schema_files) {
            Ok(schema) => {
                self.schema = schema;
                Ok(true)
            }
            Err(err) => {
                // Roll back so the graph stays consistent if a user is mid-edit.
                match prev {
                    Some(old) => {
                        self.schema_files.insert(source.name.clone(), old);
                    }
                    None => {
                        self.schema_files.remove(&source.name);
                    }
                }
                Err(err)
            }
        }
    }

    /// Removes a schema file from the graph and rebuilds the schema.
    pub fn remove_schema_file(&mut self, name: &str) -> Result<bool, CodegenError> {
        let Some(prev) = self.schema_files.remove(name) else {
            return Ok(false);
        };
        match rebuild_schema(&self.schema_files) {
            Ok(schema) => {
                self.schema = schema;
                Ok(true)
            }
            Err(err) => {
                self.schema_files.insert(name.to_string(), prev);
                Err(err)
            }
        }
    }

    /// Incrementally updates a single document file (`.graphql`, `.gql`, `.ts`, `.tsx`, `.vue`),
    /// re-parsing **only** that file and computing the exact transitive set of affected files via
    /// the reverse fragment dependency index.
    pub fn update_document_file(
        &mut self,
        source: &Source,
    ) -> Result<InvalidationResult, CodegenError> {
        let new_hash = sha256_bytes(source.body.as_bytes());
        if self
            .doc_files
            .get(&source.name)
            .is_some_and(|old| old.content_hash == new_hash)
        {
            return Ok(InvalidationResult::default());
        }

        let parsed = extract_and_parse_one(source)?;
        let warnings = parsed.warnings.clone();
        let new_entry = summarize_doc_file(new_hash, parsed.docs, parsed.warnings);

        let mut changed_fragments: BTreeSet<String> = BTreeSet::new();
        if let Some(old_entry) = self.doc_files.remove(&source.name) {
            for (frag, old_body) in &old_entry.defined_fragments {
                if new_entry.defined_fragments.get(frag) != Some(old_body) {
                    changed_fragments.insert(frag.clone());
                }
            }
            for frag in new_entry.defined_fragments.keys() {
                if !old_entry.defined_fragments.contains_key(frag) {
                    changed_fragments.insert(frag.clone());
                }
            }
            self.detach_file_indexes(&source.name, &old_entry);
        } else {
            for frag in new_entry.defined_fragments.keys() {
                changed_fragments.insert(frag.clone());
            }
        }

        self.attach_file_indexes(&source.name, &new_entry);
        self.doc_files.insert(source.name.clone(), new_entry);

        let mut affected = self.transitive_dependents_of_fragments(changed_fragments);
        affected.insert(source.name.clone());

        let mut changed_doc_files = BTreeSet::new();
        changed_doc_files.insert(source.name.clone());

        Ok(InvalidationResult {
            schema_changed: false,
            changed_doc_files,
            affected_doc_files: affected,
            removed_doc_files: BTreeSet::new(),
            warnings,
        })
    }

    /// Removes a document file from the graph and returns all transitively affected dependents.
    pub fn remove_document_file(&mut self, name: &str) -> InvalidationResult {
        let Some(old_entry) = self.doc_files.remove(name) else {
            return InvalidationResult::default();
        };
        let removed_frags: BTreeSet<String> = old_entry.defined_fragments.keys().cloned().collect();
        self.detach_file_indexes(name, &old_entry);
        let mut affected = self.transitive_dependents_of_fragments(removed_frags);
        affected.remove(name);
        let mut removed_doc_files = BTreeSet::new();
        removed_doc_files.insert(name.to_string());
        InvalidationResult {
            schema_changed: false,
            changed_doc_files: BTreeSet::new(),
            affected_doc_files: affected,
            removed_doc_files,
            warnings: Vec::new(),
        }
    }

    /// Collects the transitive fragment closure required to validate and emit `affected` files,
    /// touching **only** the affected files and the fragment-defining files they reference (O(1)
    /// with respect to unrelated files in a 500-file workspace!).
    fn collect_needed_fragment_files(&self, affected: &BTreeSet<String>) -> BTreeSet<String> {
        let mut needed_files: BTreeSet<String> = BTreeSet::new();
        let mut visited_frags: BTreeSet<String> = BTreeSet::new();
        let mut queue: VecDeque<String> = VecDeque::new();

        for file in affected {
            if let Some(entry) = self.doc_files.get(file) {
                for frag in &entry.referenced_fragments {
                    if visited_frags.insert(frag.clone()) {
                        queue.push_back(frag.clone());
                    }
                }
            }
        }

        while let Some(frag) = queue.pop_front() {
            if let Some(definers) = self.fragment_definers.get(&frag) {
                for def_file in definers {
                    if needed_files.insert(def_file.clone()) {
                        if let Some(entry) = self.doc_files.get(def_file) {
                            for sub_frag in &entry.referenced_fragments {
                                if visited_frags.insert(sub_frag.clone()) {
                                    queue.push_back(sub_frag.clone());
                                }
                            }
                        }
                    }
                }
            }
        }
        needed_files
    }

    /// Regenerates **only** the `near-operation-file` outputs for `affected` source files,
    /// using the cached schema and O(affected + referenced fragments) lookup.
    pub fn regenerate_near_operation_files(
        &self,
        affected: &BTreeSet<String>,
        base_output_dir: &str,
        config: &CodegenConfig,
        preset: &NearOperationFileConfig,
    ) -> Result<BTreeMap<String, String>, CodegenError> {
        config.validate()?;
        if affected.is_empty() {
            return Ok(BTreeMap::new());
        }

        let needed_frag_files = self.collect_needed_fragment_files(affected);
        let mut validation_scope: BTreeSet<&str> = BTreeSet::new();
        for f in affected {
            validation_scope.insert(f.as_str());
        }
        for f in &needed_frag_files {
            validation_scope.insert(f.as_str());
        }

        let mut sourced_for_validation: Vec<SourcedDocument<'_>> = Vec::new();
        let mut all_fragments: Vec<&FragmentDefinition> = Vec::new();
        let mut fragment_registry: HashMap<String, RegisteredFragment<'_>> = HashMap::new();

        for file_name in validation_scope {
            let Some(entry) = self.doc_files.get(file_name) else {
                continue;
            };
            for (_, doc) in &entry.docs {
                sourced_for_validation.push(SourcedDocument {
                    source_name: file_name,
                    document: doc,
                });
                for def in &doc.definitions {
                    if let Definition::Fragment(f) = def {
                        let gen_path = compute_output_path_for_fragment(file_name, &f.name, preset);
                        all_fragments.push(f);
                        let possible_types: Vec<String> = self
                            .schema
                            .possible_types(&f.type_condition)
                            .into_iter()
                            .map(str::to_string)
                            .collect();
                        fragment_registry.insert(
                            f.name.clone(),
                            RegisteredFragment {
                                file_path: gen_path,
                                possible_types,
                                def: f,
                            },
                        );
                    }
                }
            }
        }

        if !sourced_for_validation.is_empty() {
            let val_opts =
                ValidationOptions::for_codegen(config.skip_documents_validation.as_ref());
            validate_sourced_documents(&self.schema, &sourced_for_validation, &val_opts)
                .into_codegen_result()?;
        }

        let mut out_files = BTreeMap::new();
        for file_name in affected {
            let Some(entry) = self.doc_files.get(file_name) else {
                continue;
            };
            if entry.docs.is_empty() {
                continue;
            }
            let file_docs: Vec<Document> = entry.docs.iter().map(|(_, d)| d.clone()).collect();
            let (out_path, rendered) = emit_single_near_operation_file(
                &self.schema,
                file_name,
                &file_docs,
                &all_fragments,
                &fragment_registry,
                base_output_dir,
                config,
                preset,
            )?;
            out_files.insert(out_path, rendered);
        }
        Ok(out_files)
    }

    /// Regenerates a plugin target using the cached schema and cached parsed documents
    /// (zero re-extraction or re-parsing of unchanged files).
    pub fn regenerate_plugins(
        &self,
        plugins: &[Plugin],
        config: &CodegenConfig,
        output_path: Option<&str>,
    ) -> Result<String, CodegenError> {
        let mut sourced: Vec<SourcedDocument<'_>> = Vec::new();
        let mut docs: Vec<Document> = Vec::new();
        for (name, entry) in &self.doc_files {
            for (_, doc) in &entry.docs {
                sourced.push(SourcedDocument {
                    source_name: name.as_str(),
                    document: doc,
                });
                docs.push(doc.clone());
            }
        }
        if !sourced.is_empty() {
            let val_opts =
                ValidationOptions::for_codegen(config.skip_documents_validation.as_ref());
            validate_sourced_documents(&self.schema, &sourced, &val_opts).into_codegen_result()?;
        }
        generate_with_output_path(&self.schema, &docs, plugins, config, output_path)
    }

    /// Regenerates a `client-preset` target using the cached schema and cached parsed documents
    /// (zero re-extraction or re-parsing of unchanged files).
    pub fn regenerate_client_preset(
        &self,
        config: &CodegenConfig,
        preset: &ClientPresetConfig,
    ) -> Result<ClientPresetOutput, CodegenError> {
        let mut loaded = Vec::new();
        let mut warnings = Vec::new();
        for (name, entry) in &self.doc_files {
            warnings.extend(entry.warnings.iter().cloned());
            for (raw_sdl, doc) in &entry.docs {
                loaded.push(LoadedSource {
                    source_name: name.clone(),
                    raw_sdl: raw_sdl.clone(),
                    document: doc.clone(),
                });
            }
        }
        generate_client_preset_from_loaded(&self.schema, loaded, warnings, config, preset)
    }
}
