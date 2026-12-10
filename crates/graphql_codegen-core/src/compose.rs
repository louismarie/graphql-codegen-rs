//! Apollo Federation v2 Multi-Subgraph Composer & Conflict Validator (`graphql-codegen-rs compose`).
//!
//! Composes multiple GraphQL Federation v2 subgraph SDLs into a unified, deterministic public API
//! schema (and optional Federation supergraph SDL with `@join__*` metadata) in pure safe Rust:
//!
//! - Resolves `@link` Federation v2 imports (including `federation__` prefixes and custom aliases).
//! - Merges `@key(fields: ...)` entities across subgraphs and validates key field selection sets.
//! - Enforces `@shareable` / non-shareable field ownership rules across subgraphs (treating `@key`
//!   fields as implicitly shareable and root operation types as mergeable on disjoint fields).
//! - Validates `@external`, `@requires(fields: ...)`, and `@provides(fields: ...)` field existence,
//!   resolvability, and selection-set structure.
//! - Handles `@override(from: ...)` ownership transfer, detecting unknown sources, self-overrides,
//!   collisions, cycles, and `@override` on `@external` or interface fields.
//! - Strips `@inaccessible` types, fields, arguments, input fields, enum values, interfaces, and
//!   union members from the public API schema while rejecting dangling references or inaccessible
//!   required inputs/arguments.
//! - Detects incompatible field return types, list wrapping, nullability, argument types, enum
//!   values, input fields, and type-kind mismatches across subgraphs.
//! - Emits structured JSON and OASIS SARIF 2.1.0 diagnostics with exact `file:line:col` spans.

use crate::ast::{
    Argument, Definition, Directive, DirectiveDefinition, Document, EnumTypeDefinition,
    EnumValueDefinition, FieldDefinition, InputObjectTypeDefinition, InputValueDefinition,
    ObjectTypeDefinition, OperationKind, ScalarTypeDefinition, SchemaDefinition, Selection,
    SelectionSet, Span, Type, TypeDefinition, UnionTypeDefinition, Value,
};
use crate::format::format_document;
use crate::naming::natural_compare;
use crate::parser;
use crate::schema::{Schema, BUILT_IN_SCALARS};
use crate::validate::DiagnosticLocation;
use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Federation v2 built-in types/scalars stripped from the public composed API schema.
const FEDERATION_BUILTIN_TYPES: &[&str] = &[
    "_Any",
    "_Entity",
    "_FieldSet",
    "_Service",
    "FieldSet",
    "federation__FieldSet",
    "federation__Policy",
    "federation__Scope",
    "join__FieldSet",
    "join__Graph",
    "link__Import",
    "link__Purpose",
    "core__Purpose",
];

/// Federation v2 query root meta-fields stripped from the public composed API schema.
const FEDERATION_QUERY_FIELDS: &[&str] = &["_entities", "_service"];

/// Standard GraphQL built-in directives retained in public API schemas.
const STANDARD_GRAPHQL_DIRECTIVES: &[&str] =
    &["deprecated", "specifiedBy", "oneOf", "include", "skip"];

/// Canonical Federation v2 directive kinds recognized during composition.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
enum FedDirective {
    Key,
    Shareable,
    External,
    Requires,
    Provides,
    Override,
    Inaccessible,
    Tag,
    Extends,
    InterfaceObject,
    ComposeDirective,
    Link,
}

impl FedDirective {
    fn from_bare_name(name: &str) -> Option<Self> {
        match name {
            "key" => Some(Self::Key),
            "shareable" => Some(Self::Shareable),
            "external" => Some(Self::External),
            "requires" => Some(Self::Requires),
            "provides" => Some(Self::Provides),
            "override" => Some(Self::Override),
            "inaccessible" => Some(Self::Inaccessible),
            "tag" => Some(Self::Tag),
            "extends" => Some(Self::Extends),
            "interfaceObject" => Some(Self::InterfaceObject),
            "composeDirective" => Some(Self::ComposeDirective),
            "link" => Some(Self::Link),
            _ => None,
        }
    }
}

/// Input SDL for a single Federation v2 subgraph.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SubgraphInput {
    /// Logical subgraph name (e.g. `"users"`, `"products"`, `"reviews"`).
    pub name: String,
    /// Source filename or URI used in diagnostics and SARIF locations.
    pub source_name: String,
    /// Raw GraphQL SDL text for this subgraph.
    pub sdl: String,
}

impl SubgraphInput {
    pub fn new(
        name: impl Into<String>,
        source_name: impl Into<String>,
        sdl: impl Into<String>,
    ) -> Self {
        Self {
            name: name.into(),
            source_name: source_name.into(),
            sdl: sdl.into(),
        }
    }
}

/// Options controlling Federation v2 multi-subgraph composition.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ComposeOptions {
    /// Strip `@inaccessible` types, fields, arguments, input fields, and enum values from
    /// the public API schema (default: `true`).
    pub strip_inaccessible: bool,
    /// Strip Federation v2 internal directives (`@key`, `@shareable`, `@external`, `@requires`,
    /// `@provides`, `@override`, `@inaccessible`, `@tag`, `@extends`, `@interfaceObject`, `@link`,
    /// `@composeDirective`) from the public API schema (default: `true`).
    pub strip_federation_directives: bool,
    /// Also generate a Federation supergraph SDL with `@join__graph`/`@join__type`/`@join__field`
    /// directives (default: `true`).
    pub emit_supergraph: bool,
}

impl Default for ComposeOptions {
    fn default() -> Self {
        Self {
            strip_inaccessible: true,
            strip_federation_directives: true,
            emit_supergraph: true,
        }
    }
}

/// Severity of a Federation v2 composition diagnostic.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum CompositionSeverity {
    Error,
    Warning,
}

impl fmt::Display for CompositionSeverity {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            CompositionSeverity::Error => write!(f, "error"),
            CompositionSeverity::Warning => write!(f, "warning"),
        }
    }
}

/// Structured Federation v2 composition diagnostic.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct CompositionDiagnostic {
    pub severity: CompositionSeverity,
    pub code: &'static str,
    pub message: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub path: Option<String>,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    pub subgraphs: Vec<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub location: Option<DiagnosticLocation>,
}

impl fmt::Display for CompositionDiagnostic {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        if let Some(loc) = &self.location {
            write!(f, "{loc}: ")?;
        }
        write!(f, "{} [{}]: {}", self.severity, self.code, self.message)?;
        if !self.subgraphs.is_empty() {
            write!(f, " (subgraphs: {})", self.subgraphs.join(", "))?;
        }
        Ok(())
    }
}

/// Summary of a composed entity type across subgraphs.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ComposedEntitySummary {
    pub name: String,
    pub keys: Vec<String>,
    pub subgraphs: Vec<String>,
}

/// Aggregate counts for a [`CompositionReport`].
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize)]
pub struct CompositionSummary {
    pub subgraphs: usize,
    pub types: usize,
    pub entities: usize,
    pub inaccessible_stripped: usize,
    pub errors: usize,
    pub warnings: usize,
}

/// Complete Federation v2 composition output & diagnostics report.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct CompositionReport {
    pub ok: bool,
    pub subgraphs: Vec<String>,
    pub entities: Vec<ComposedEntitySummary>,
    pub summary: CompositionSummary,
    pub diagnostics: Vec<CompositionDiagnostic>,
    /// Unified public API GraphQL SDL (`Some` when composition succeeds with zero errors).
    #[serde(skip_serializing_if = "Option::is_none")]
    pub api_sdl: Option<String>,
    /// Federation supergraph SDL annotated with `@join__*` metadata (`Some` when enabled & `ok`).
    #[serde(skip_serializing_if = "Option::is_none")]
    pub supergraph_sdl: Option<String>,
}

impl CompositionReport {
    pub fn has_errors(&self) -> bool {
        self.summary.errors > 0
    }

    pub fn has_warnings(&self) -> bool {
        self.summary.warnings > 0
    }

    /// Converts composition diagnostics into an OASIS SARIF 2.1.0 log ready for CI code scanning.
    pub fn to_sarif(&self) -> crate::sarif::SarifLog {
        crate::sarif::compose_report_to_sarif(self)
    }

    /// Parses and builds a semantic [`Schema`] from the composed public API SDL (when `ok`).
    pub fn build_schema(&self) -> Result<Schema, crate::CodegenError> {
        let Some(sdl) = &self.api_sdl else {
            return Err(crate::CodegenError::Schema(
                "cannot build schema from failed Federation v2 composition".into(),
            ));
        };
        let doc = parser::parse_document(sdl)?;
        Schema::build(&[doc])
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
enum SubTypeKind {
    Scalar,
    Object,
    Interface,
    Union,
    Enum,
    InputObject,
}

impl SubTypeKind {
    fn as_str(self) -> &'static str {
        match self {
            SubTypeKind::Scalar => "scalar",
            SubTypeKind::Object => "type",
            SubTypeKind::Interface => "interface",
            SubTypeKind::Union => "union",
            SubTypeKind::Enum => "enum",
            SubTypeKind::InputObject => "input",
        }
    }
}

#[derive(Debug, Clone)]
struct FedResolver {
    prefix: String,
    aliases: BTreeMap<String, FedDirective>,
}

impl FedResolver {
    fn from_document(doc: &Document) -> Self {
        let mut prefix = "federation__".to_string();
        let mut aliases: BTreeMap<String, FedDirective> = BTreeMap::new();

        for def in &doc.definitions {
            let dirs = match def {
                Definition::Schema(s) | Definition::SchemaExtension(s) => &s.directives,
                _ => continue,
            };
            for d in dirs {
                if d.name != "link" {
                    continue;
                }
                let url = directive_first_string_arg(d, "url").unwrap_or("");
                if !url.contains("federation") {
                    continue;
                }
                if let Some(as_name) = directive_first_string_arg(d, "as") {
                    if !as_name.is_empty() {
                        prefix = format!("{as_name}__");
                    }
                }
                for arg in &d.arguments {
                    if arg.name != "import" {
                        continue;
                    }
                    if let Value::List(items) = &arg.value {
                        for item in items {
                            match item {
                                Value::String { value, .. } => {
                                    let bare = value.strip_prefix('@').unwrap_or(value);
                                    if let Some(fd) = FedDirective::from_bare_name(bare) {
                                        aliases.insert(bare.to_string(), fd);
                                    }
                                }
                                Value::Object(fields) => {
                                    let orig = fields.iter().find_map(|(k, v)| {
                                        if k == "name" {
                                            if let Value::String { value, .. } = v {
                                                return Some(
                                                    value.strip_prefix('@').unwrap_or(value),
                                                );
                                            }
                                        }
                                        None
                                    });
                                    let alias = fields.iter().find_map(|(k, v)| {
                                        if k == "as" {
                                            if let Value::String { value, .. } = v {
                                                return Some(
                                                    value.strip_prefix('@').unwrap_or(value),
                                                );
                                            }
                                        }
                                        None
                                    });
                                    if let (Some(o), Some(a)) = (orig, alias) {
                                        if let Some(fd) = FedDirective::from_bare_name(o) {
                                            aliases.insert(a.to_string(), fd);
                                        }
                                    }
                                }
                                _ => {}
                            }
                        }
                    }
                }
            }
        }

        Self { prefix, aliases }
    }

    fn resolve(&self, name: &str) -> Option<FedDirective> {
        if let Some(fd) = self.aliases.get(name) {
            return Some(*fd);
        }
        if let Some(bare) = name.strip_prefix(&self.prefix) {
            if let Some(fd) = FedDirective::from_bare_name(bare) {
                return Some(fd);
            }
        }
        if let Some(bare) = name.strip_prefix("federation__") {
            if let Some(fd) = FedDirective::from_bare_name(bare) {
                return Some(fd);
            }
        }
        FedDirective::from_bare_name(name)
    }

    fn is_federation_directive(&self, name: &str) -> bool {
        self.resolve(name).is_some()
            || name.starts_with("federation__")
            || name.starts_with("join__")
            || name.starts_with("link__")
            || name.starts_with("core__")
            || name.starts_with(&self.prefix)
    }
}

#[derive(Debug, Clone)]
struct KeyDecl {
    fields: String,
    resolvable: bool,
    span: Span,
}

#[derive(Debug, Clone)]
struct SubField {
    name: String,
    description: Option<String>,
    ty: Type,
    args: BTreeMap<String, SubInputValue>,
    directives: Vec<Directive>,
    span: Span,
    is_external: bool,
    is_shareable: bool,
    is_inaccessible: bool,
    is_key_field: bool,
    requires: Option<(String, Span)>,
    provides: Option<(String, Span)>,
    override_from: Option<(String, Span)>,
}

#[derive(Debug, Clone)]
struct SubInputValue {
    description: Option<String>,
    ty: Type,
    default_value: Option<Value>,
    directives: Vec<Directive>,
    span: Span,
    is_inaccessible: bool,
}

#[derive(Debug, Clone)]
struct SubEnumValue {
    description: Option<String>,
    directives: Vec<Directive>,
    span: Span,
    is_inaccessible: bool,
}

#[derive(Debug, Clone)]
struct SubType {
    name: String,
    kind: SubTypeKind,
    description: Option<String>,
    interfaces: BTreeSet<String>,
    fields: BTreeMap<String, SubField>,
    union_members: BTreeSet<String>,
    enum_values: BTreeMap<String, SubEnumValue>,
    input_fields: BTreeMap<String, SubInputValue>,
    directives: Vec<Directive>,
    span: Span,
    keys: Vec<KeyDecl>,
    is_shareable: bool,
    is_inaccessible: bool,
    is_interface_object: bool,
}

#[derive(Debug, Clone)]
struct ParsedSubgraph {
    name: String,
    source_name: String,
    resolver: FedResolver,
    query_type: Option<String>,
    mutation_type: Option<String>,
    subscription_type: Option<String>,
    has_explicit_schema: bool,
    types: BTreeMap<String, SubType>,
    directive_defs: BTreeMap<String, DirectiveDefinition>,
}

/// Composes multiple Federation v2 subgraph SDLs into a unified deterministic public API schema
/// (and optional supergraph SDL), returning structured diagnostics on any composition conflict.
pub fn compose_subgraphs(
    subgraphs: &[SubgraphInput],
    options: &ComposeOptions,
) -> CompositionReport {
    let mut diagnostics: Vec<CompositionDiagnostic> = Vec::new();
    let subgraph_names: Vec<String> = subgraphs.iter().map(|s| s.name.clone()).collect();

    if subgraphs.is_empty() {
        diagnostics.push(CompositionDiagnostic {
            severity: CompositionSeverity::Error,
            code: "EMPTY_SUBGRAPHS",
            message: "At least one subgraph SDL is required for Federation v2 composition.".into(),
            path: None,
            subgraphs: Vec::new(),
            location: None,
        });
        return finalize_report(subgraph_names, Vec::new(), diagnostics, 0, 0, None, None);
    }

    // 1. Validate unique subgraph names and parse every subgraph SDL
    let mut seen_names: BTreeSet<String> = BTreeSet::new();
    let mut parsed_subgraphs: Vec<ParsedSubgraph> = Vec::with_capacity(subgraphs.len());

    for sub in subgraphs {
        if sub.name.trim().is_empty() {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "INVALID_SUBGRAPH_NAME",
                message: format!(
                    "Subgraph \"{}\" has an empty logical name.",
                    sub.source_name
                ),
                path: None,
                subgraphs: vec![sub.name.clone()],
                location: DiagnosticLocation::new(&sub.source_name, Span::new(1, 1)),
            });
            continue;
        }
        if !seen_names.insert(sub.name.clone()) {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "DUPLICATE_SUBGRAPH_NAME",
                message: format!(
                    "Duplicate subgraph name \"{}\": each subgraph must have a unique name.",
                    sub.name
                ),
                path: None,
                subgraphs: vec![sub.name.clone()],
                location: DiagnosticLocation::new(&sub.source_name, Span::new(1, 1)),
            });
            continue;
        }
        if let Some(parsed) = parse_single_subgraph(sub, &mut diagnostics) {
            parsed_subgraphs.push(parsed);
        }
    }

    // Sort subgraphs by name for 100% deterministic composition order regardless of CLI arg order.
    parsed_subgraphs.sort_by(|a, b| a.name.cmp(&b.name));
    let known_subgraphs: BTreeSet<String> =
        parsed_subgraphs.iter().map(|s| s.name.clone()).collect();

    // 2. Resolve unified root operation type names
    let (query_root, mutation_root, subscription_root) =
        resolve_root_operation_types(&parsed_subgraphs, &mut diagnostics);

    // 3. Validate @key field sets inside each subgraph and mark key fields
    for sg in &mut parsed_subgraphs {
        validate_and_mark_subgraph_keys(sg, &mut diagnostics);
    }

    // 4. Group all user types across subgraphs (ignoring Federation built-in types)
    let mut by_type_name: BTreeMap<String, Vec<usize>> = BTreeMap::new();
    for (idx, sg) in parsed_subgraphs.iter().enumerate() {
        for tname in sg.types.keys() {
            if is_federation_builtin_type(tname) || BUILT_IN_SCALARS.contains(&tname.as_str()) {
                continue;
            }
            by_type_name.entry(tname.clone()).or_default().push(idx);
        }
    }

    // 5. Determine merged kind per type and check type kind mismatches (supporting @interfaceObject)
    let mut merged_kinds: BTreeMap<String, SubTypeKind> = BTreeMap::new();
    let mut type_inaccessible: BTreeSet<String> = BTreeSet::new();
    let mut entity_keys: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
    let mut entity_subgraphs: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();

    for (tname, sg_indices) in &by_type_name {
        let mut kind_sources: Vec<(SubTypeKind, bool, &ParsedSubgraph, &SubType)> = Vec::new();
        for &idx in sg_indices {
            if let Some(sg) = parsed_subgraphs.get(idx) {
                if let Some(st) = sg.types.get(tname) {
                    if st.is_inaccessible {
                        type_inaccessible.insert(tname.clone());
                    }
                    for k in &st.keys {
                        entity_keys
                            .entry(tname.clone())
                            .or_default()
                            .insert(normalize_field_set(&k.fields));
                        entity_subgraphs
                            .entry(tname.clone())
                            .or_default()
                            .insert(sg.name.clone());
                    }
                    kind_sources.push((st.kind, st.is_interface_object, sg, st));
                }
            }
        }
        let has_interface = kind_sources
            .iter()
            .any(|(k, _, _, _)| *k == SubTypeKind::Interface);
        let canonical_kind = if has_interface {
            SubTypeKind::Interface
        } else if let Some((first_kind, _, _, _)) = kind_sources.first() {
            *first_kind
        } else {
            continue;
        };

        let mut kind_ok = true;
        for (k, is_iface_obj, sg, st) in &kind_sources {
            if *k == canonical_kind {
                continue;
            }
            if canonical_kind == SubTypeKind::Interface
                && *k == SubTypeKind::Object
                && *is_iface_obj
            {
                // Valid Federation v2.3+ `@interfaceObject` extension of an entity interface!
                continue;
            }
            kind_ok = false;
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "TYPE_KIND_MISMATCH",
                message: format!(
                    "Type \"{tname}\" has conflicting kinds across subgraphs: \"{}\" vs \"{}\" in subgraph \"{}\".",
                    canonical_kind.as_str(),
                    k.as_str(),
                    sg.name
                ),
                path: Some(tname.clone()),
                subgraphs: sg_indices
                    .iter()
                    .filter_map(|&i| parsed_subgraphs.get(i).map(|s| s.name.clone()))
                    .collect(),
                location: DiagnosticLocation::new(&sg.source_name, st.span),
            });
        }
        if kind_ok {
            merged_kinds.insert(tname.clone(), canonical_kind);
        }
    }

    // 6. Track which enums are used in input vs output positions for Federation v2 enum merging
    let (input_used_enums, output_used_enums) =
        collect_enum_usage(&parsed_subgraphs, &merged_kinds);

    // 7. Compose every type (fields, ownership, @override, @shareable, @external, args, enums, inputs)
    let mut composed_types: BTreeMap<String, ComposedType> = BTreeMap::new();
    let mut inaccessible_stripped_count: usize = 0;

    for (tname, sg_indices) in &by_type_name {
        let Some(&kind) = merged_kinds.get(tname) else {
            continue;
        };
        let is_root_type = query_root.as_deref() == Some(tname.as_str())
            || mutation_root.as_deref() == Some(tname.as_str())
            || subscription_root.as_deref() == Some(tname.as_str());
        let is_query_root = query_root.as_deref() == Some(tname.as_str());

        let is_type_inaccessible = type_inaccessible.contains(tname);
        if is_type_inaccessible && options.strip_inaccessible {
            inaccessible_stripped_count += 1;
        }

        let mut description: Option<String> = None;
        let mut retained_directives: Vec<Directive> = Vec::new();
        let mut subgraph_origins: BTreeSet<String> = BTreeSet::new();
        let mut one_of = false;

        for &idx in sg_indices {
            if let Some(sg) = parsed_subgraphs.get(idx) {
                if let Some(st) = sg.types.get(tname) {
                    subgraph_origins.insert(sg.name.clone());
                    if description.is_none() && st.description.is_some() {
                        description.clone_from(&st.description);
                    }
                    if st.directives.iter().any(|d| d.name == "oneOf") {
                        one_of = true;
                    }
                    collect_retained_directives(
                        &mut retained_directives,
                        &st.directives,
                        &sg.resolver,
                        options.strip_federation_directives,
                    );
                }
            }
        }

        let body = match kind {
            SubTypeKind::Scalar => ComposedTypeBody::Scalar,
            SubTypeKind::Object | SubTypeKind::Interface => compose_object_or_interface(
                tname,
                kind,
                is_root_type,
                is_query_root,
                is_type_inaccessible,
                sg_indices,
                &parsed_subgraphs,
                &known_subgraphs,
                options,
                &mut inaccessible_stripped_count,
                &mut diagnostics,
            ),
            SubTypeKind::Union => compose_union(
                tname,
                is_type_inaccessible,
                sg_indices,
                &parsed_subgraphs,
                &type_inaccessible,
                options,
                &mut inaccessible_stripped_count,
                &mut diagnostics,
            ),
            SubTypeKind::Enum => compose_enum(
                tname,
                is_type_inaccessible,
                input_used_enums.contains(tname),
                output_used_enums.contains(tname),
                sg_indices,
                &parsed_subgraphs,
                options,
                &mut inaccessible_stripped_count,
                &mut diagnostics,
            ),
            SubTypeKind::InputObject => compose_input_object(
                tname,
                is_type_inaccessible,
                one_of,
                sg_indices,
                &parsed_subgraphs,
                options,
                &mut inaccessible_stripped_count,
                &mut diagnostics,
            ),
        };

        composed_types.insert(
            tname.clone(),
            ComposedType {
                name: tname.clone(),
                kind,
                description,
                directives: retained_directives,
                inaccessible: is_type_inaccessible,
                subgraphs: subgraph_origins,
                body,
            },
        );
    }

    // 7b. Propagate `@interfaceObject` fields onto concrete implementing objects (Federation v2.3+)
    propagate_interface_object_fields(&parsed_subgraphs, &mut composed_types);

    // 8. Validate `@requires` and `@provides` against both local subgraphs and composed types
    validate_requires_and_provides(
        &parsed_subgraphs,
        &composed_types,
        &entity_keys,
        &mut diagnostics,
    );

    // 9. Validate unknown type references, `@inaccessible` referential integrity, and interface implementations
    validate_composed_integrity(
        &parsed_subgraphs,
        &composed_types,
        &type_inaccessible,
        options,
        &mut diagnostics,
    );

    // 10. Collect non-federation custom directive definitions across subgraphs
    let merged_directive_defs = merge_custom_directive_defs(&parsed_subgraphs, options);

    // Sort diagnostics deterministically
    diagnostics.sort_by(|a, b| {
        a.severity
            .cmp(&b.severity)
            .then_with(|| a.code.cmp(b.code))
            .then_with(|| a.path.cmp(&b.path))
            .then_with(|| a.location.cmp(&b.location))
            .then_with(|| a.message.cmp(&b.message))
    });

    let entities: Vec<ComposedEntitySummary> = entity_keys
        .into_iter()
        .filter(|(name, _)| !(options.strip_inaccessible && type_inaccessible.contains(name)))
        .map(|(name, keys)| ComposedEntitySummary {
            subgraphs: entity_subgraphs
                .remove(&name)
                .map(|s| s.into_iter().collect())
                .unwrap_or_default(),
            name,
            keys: keys.into_iter().collect(),
        })
        .collect();

    let has_errors = diagnostics
        .iter()
        .any(|d| d.severity == CompositionSeverity::Error);

    let (api_sdl, supergraph_sdl, visible_type_count) = if has_errors {
        (None, None, 0)
    } else {
        let (api_doc, visible_count) = build_public_api_document(
            &composed_types,
            &merged_directive_defs,
            query_root.as_deref(),
            mutation_root.as_deref(),
            subscription_root.as_deref(),
            options,
        );
        let api_text = format_document(&api_doc);
        let sg_text = if options.emit_supergraph {
            Some(build_supergraph_sdl(
                &parsed_subgraphs,
                &composed_types,
                &merged_directive_defs,
                query_root.as_deref(),
                mutation_root.as_deref(),
                subscription_root.as_deref(),
            ))
        } else {
            None
        };
        (Some(api_text), sg_text, visible_count)
    };

    finalize_report(
        subgraph_names,
        entities,
        diagnostics,
        visible_type_count,
        inaccessible_stripped_count,
        api_sdl,
        supergraph_sdl,
    )
}

fn finalize_report(
    subgraphs: Vec<String>,
    entities: Vec<ComposedEntitySummary>,
    diagnostics: Vec<CompositionDiagnostic>,
    types: usize,
    inaccessible_stripped: usize,
    api_sdl: Option<String>,
    supergraph_sdl: Option<String>,
) -> CompositionReport {
    let errors = diagnostics
        .iter()
        .filter(|d| d.severity == CompositionSeverity::Error)
        .count();
    let warnings = diagnostics
        .iter()
        .filter(|d| d.severity == CompositionSeverity::Warning)
        .count();
    CompositionReport {
        ok: errors == 0,
        summary: CompositionSummary {
            subgraphs: subgraphs.len(),
            types,
            entities: entities.len(),
            inaccessible_stripped,
            errors,
            warnings,
        },
        subgraphs,
        entities,
        diagnostics,
        api_sdl,
        supergraph_sdl,
    }
}

fn is_federation_builtin_type(name: &str) -> bool {
    FEDERATION_BUILTIN_TYPES.contains(&name)
        || name.starts_with("federation__")
        || name.starts_with("join__")
        || name.starts_with("link__")
        || name.starts_with("core__")
}

fn directive_first_string_arg<'a>(dir: &'a Directive, arg_name: &str) -> Option<&'a str> {
    dir.arguments.iter().find_map(|a| {
        if a.name == arg_name {
            if let Value::String { value, .. } = &a.value {
                return Some(value.as_str());
            }
        }
        None
    })
}

fn directive_bool_arg(dir: &Directive, arg_name: &str) -> Option<bool> {
    dir.arguments.iter().find_map(|a| {
        if a.name == arg_name {
            if let Value::Boolean(b) = a.value {
                return Some(b);
            }
        }
        None
    })
}

fn same_directive(a: &Directive, b: &Directive) -> bool {
    a.name == b.name
        && a.arguments.len() == b.arguments.len()
        && a.arguments
            .iter()
            .zip(b.arguments.iter())
            .all(|(x, y)| x.name == y.name && x.value == y.value)
}

fn collect_retained_directives(
    target: &mut Vec<Directive>,
    incoming: &[Directive],
    resolver: &FedResolver,
    strip_federation: bool,
) {
    for d in incoming {
        if strip_federation && resolver.is_federation_directive(&d.name) {
            continue;
        }
        if !target.iter().any(|e| same_directive(e, d)) {
            target.push(d.clone());
        }
    }
}

fn parse_single_subgraph(
    input: &SubgraphInput,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> Option<ParsedSubgraph> {
    let doc = match parser::parse_document(&input.sdl) {
        Ok(d) => d,
        Err(err) => {
            let (line, col, msg) = match err {
                crate::CodegenError::Syntax {
                    line,
                    column,
                    message,
                } => (line, column, message),
                other => (1, 1, other.to_string()),
            };
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "SYNTAX_ERROR",
                message: format!("Failed to parse subgraph \"{}\" SDL: {msg}", input.name),
                path: None,
                subgraphs: vec![input.name.clone()],
                location: DiagnosticLocation::new(&input.source_name, Span::new(line, col)),
            });
            return None;
        }
    };

    let resolver = FedResolver::from_document(&doc);
    let mut query_type: Option<String> = None;
    let mut mutation_type: Option<String> = None;
    let mut subscription_type: Option<String> = None;
    let mut has_explicit_schema = false;
    let mut types: BTreeMap<String, SubType> = BTreeMap::new();
    let mut directive_defs: BTreeMap<String, DirectiveDefinition> = BTreeMap::new();

    for def in &doc.definitions {
        match def {
            Definition::Schema(s) | Definition::SchemaExtension(s) => {
                if matches!(def, Definition::Schema(_)) {
                    has_explicit_schema = true;
                }
                for (kind, name) in &s.operation_types {
                    match kind {
                        OperationKind::Query => query_type = Some(name.clone()),
                        OperationKind::Mutation => mutation_type = Some(name.clone()),
                        OperationKind::Subscription => subscription_type = Some(name.clone()),
                    }
                }
            }
            Definition::Directive(d) => {
                directive_defs.insert(d.name.clone(), d.clone());
            }
            Definition::Type(td) | Definition::TypeExtension(td) => {
                merge_subgraph_type_def(
                    &input.name,
                    &input.source_name,
                    &resolver,
                    &mut types,
                    td,
                    diagnostics,
                );
            }
            Definition::Operation(op) => {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "EXECUTABLE_DEFINITION_IN_SUBGRAPH",
                    message: format!(
                        "Subgraph \"{}\" contains an executable operation definition; only SDL type definitions are allowed.",
                        input.name
                    ),
                    path: op.name.clone(),
                    subgraphs: vec![input.name.clone()],
                    location: DiagnosticLocation::new(&input.source_name, op.span),
                });
            }
            Definition::Fragment(frag) => {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "EXECUTABLE_DEFINITION_IN_SUBGRAPH",
                    message: format!(
                        "Subgraph \"{}\" contains an executable fragment definition \"{}\"; only SDL type definitions are allowed.",
                        input.name, frag.name
                    ),
                    path: Some(frag.name.clone()),
                    subgraphs: vec![input.name.clone()],
                    location: DiagnosticLocation::new(&input.source_name, frag.span),
                });
            }
        }
    }

    if !has_explicit_schema {
        if query_type.is_none() && types.contains_key("Query") {
            query_type = Some("Query".to_string());
        }
        if mutation_type.is_none() && types.contains_key("Mutation") {
            mutation_type = Some("Mutation".to_string());
        }
        if subscription_type.is_none() && types.contains_key("Subscription") {
            subscription_type = Some("Subscription".to_string());
        }
    }

    Some(ParsedSubgraph {
        name: input.name.clone(),
        source_name: input.source_name.clone(),
        resolver,
        query_type,
        mutation_type,
        subscription_type,
        has_explicit_schema,
        types,
        directive_defs,
    })
}

fn merge_subgraph_type_def(
    subgraph_name: &str,
    source_name: &str,
    resolver: &FedResolver,
    types: &mut BTreeMap<String, SubType>,
    td: &TypeDefinition,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    let name = td.name().to_string();
    let kind = match td {
        TypeDefinition::Scalar(_) => SubTypeKind::Scalar,
        TypeDefinition::Object(_) => SubTypeKind::Object,
        TypeDefinition::Interface(_) => SubTypeKind::Interface,
        TypeDefinition::Union(_) => SubTypeKind::Union,
        TypeDefinition::Enum(_) => SubTypeKind::Enum,
        TypeDefinition::InputObject(_) => SubTypeKind::InputObject,
    };

    let (desc, dirs, span) = match td {
        TypeDefinition::Scalar(t) => (&t.description, &t.directives, t.span),
        TypeDefinition::Object(t) | TypeDefinition::Interface(t) => {
            (&t.description, &t.directives, t.span)
        }
        TypeDefinition::Union(t) => (&t.description, &t.directives, t.span),
        TypeDefinition::Enum(t) => (&t.description, &t.directives, t.span),
        TypeDefinition::InputObject(t) => (&t.description, &t.directives, t.span),
    };

    let entry = types.entry(name.clone()).or_insert_with(|| SubType {
        name: name.clone(),
        kind,
        description: None,
        interfaces: BTreeSet::new(),
        fields: BTreeMap::new(),
        union_members: BTreeSet::new(),
        enum_values: BTreeMap::new(),
        input_fields: BTreeMap::new(),
        directives: Vec::new(),
        span,
        keys: Vec::new(),
        is_shareable: false,
        is_inaccessible: false,
        is_interface_object: false,
    });

    if entry.kind != kind {
        diagnostics.push(CompositionDiagnostic {
            severity: CompositionSeverity::Error,
            code: "TYPE_KIND_MISMATCH",
            message: format!(
                "Type \"{name}\" is defined as \"{}\" and redefined/extended as \"{}\" within subgraph \"{subgraph_name}\".",
                entry.kind.as_str(),
                kind.as_str()
            ),
            path: Some(name.clone()),
            subgraphs: vec![subgraph_name.to_string()],
            location: DiagnosticLocation::new(source_name, span),
        });
        return;
    }

    if entry.description.is_none() && desc.is_some() {
        entry.description.clone_from(desc);
    }
    for d in dirs {
        if !entry.directives.iter().any(|e| same_directive(e, d)) {
            entry.directives.push(d.clone());
        }
        match resolver.resolve(&d.name) {
            Some(FedDirective::Shareable) => entry.is_shareable = true,
            Some(FedDirective::Inaccessible) => entry.is_inaccessible = true,
            Some(FedDirective::InterfaceObject) => entry.is_interface_object = true,
            Some(FedDirective::Key) => {
                let fields = directive_first_string_arg(d, "fields")
                    .unwrap_or("")
                    .to_string();
                let resolvable = directive_bool_arg(d, "resolvable").unwrap_or(true);
                entry.keys.push(KeyDecl {
                    fields,
                    resolvable,
                    span,
                });
            }
            _ => {}
        }
    }

    match td {
        TypeDefinition::Scalar(_) => {}
        TypeDefinition::Object(o) | TypeDefinition::Interface(o) => {
            for iface in &o.interfaces {
                entry.interfaces.insert(iface.clone());
            }
            for f in &o.fields {
                if let Some(existing) = entry.fields.get(&f.name) {
                    if existing.ty != f.ty {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "FIELD_TYPE_MISMATCH",
                            message: format!(
                                "Field \"{name}.{}\" is declared multiple times in subgraph \"{subgraph_name}\" with conflicting types \"{}\" vs \"{}\".",
                                f.name, existing.ty, f.ty
                            ),
                            path: Some(format!("{name}.{}", f.name)),
                            subgraphs: vec![subgraph_name.to_string()],
                            location: DiagnosticLocation::new(source_name, f.span),
                        });
                    }
                    continue;
                }
                entry
                    .fields
                    .insert(f.name.clone(), convert_sub_field(f, resolver));
            }
        }
        TypeDefinition::Union(u) => {
            for m in &u.members {
                entry.union_members.insert(m.clone());
            }
        }
        TypeDefinition::Enum(e) => {
            for v in &e.values {
                let is_inaccessible = v
                    .directives
                    .iter()
                    .any(|d| resolver.resolve(&d.name) == Some(FedDirective::Inaccessible));
                entry
                    .enum_values
                    .entry(v.name.clone())
                    .or_insert_with(|| SubEnumValue {
                        description: v.description.clone(),
                        directives: v.directives.clone(),
                        span: v.span,
                        is_inaccessible,
                    });
            }
        }
        TypeDefinition::InputObject(io) => {
            for f in &io.fields {
                if let Some(existing) = entry.input_fields.get(&f.name) {
                    if existing.ty != f.ty {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "INPUT_FIELD_TYPE_MISMATCH",
                            message: format!(
                                "Input field \"{name}.{}\" is declared multiple times in subgraph \"{subgraph_name}\" with conflicting types \"{}\" vs \"{}\".",
                                f.name, existing.ty, f.ty
                            ),
                            path: Some(format!("{name}.{}", f.name)),
                            subgraphs: vec![subgraph_name.to_string()],
                            location: DiagnosticLocation::new(source_name, f.span),
                        });
                    }
                    continue;
                }
                entry
                    .input_fields
                    .insert(f.name.clone(), convert_sub_input_value(f, resolver));
            }
        }
    }
}

fn convert_sub_input_value(iv: &InputValueDefinition, resolver: &FedResolver) -> SubInputValue {
    let is_inaccessible = iv
        .directives
        .iter()
        .any(|d| resolver.resolve(&d.name) == Some(FedDirective::Inaccessible));
    SubInputValue {
        description: iv.description.clone(),
        ty: iv.ty.clone(),
        default_value: iv.default_value.clone(),
        directives: iv.directives.clone(),
        span: iv.span,
        is_inaccessible,
    }
}

fn convert_sub_field(f: &FieldDefinition, resolver: &FedResolver) -> SubField {
    let mut is_external = false;
    let mut is_shareable = false;
    let mut is_inaccessible = false;
    let mut requires: Option<(String, Span)> = None;
    let mut provides: Option<(String, Span)> = None;
    let mut override_from: Option<(String, Span)> = None;

    for d in &f.directives {
        match resolver.resolve(&d.name) {
            Some(FedDirective::External) => is_external = true,
            Some(FedDirective::Shareable) => is_shareable = true,
            Some(FedDirective::Inaccessible) => is_inaccessible = true,
            Some(FedDirective::Requires) => {
                let val = directive_first_string_arg(d, "fields")
                    .unwrap_or("")
                    .to_string();
                requires = Some((val, f.span));
            }
            Some(FedDirective::Provides) => {
                let val = directive_first_string_arg(d, "fields")
                    .unwrap_or("")
                    .to_string();
                provides = Some((val, f.span));
            }
            Some(FedDirective::Override) => {
                let val = directive_first_string_arg(d, "from")
                    .unwrap_or("")
                    .to_string();
                override_from = Some((val, f.span));
            }
            _ => {}
        }
    }

    let mut args = BTreeMap::new();
    for a in &f.arguments {
        args.insert(a.name.clone(), convert_sub_input_value(a, resolver));
    }

    SubField {
        name: f.name.clone(),
        description: f.description.clone(),
        ty: f.ty.clone(),
        args,
        directives: f.directives.clone(),
        span: f.span,
        is_external,
        is_shareable,
        is_inaccessible,
        is_key_field: false,
        requires,
        provides,
        override_from,
    }
}

fn resolve_root_operation_types(
    subgraphs: &[ParsedSubgraph],
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> (Option<String>, Option<String>, Option<String>) {
    let mut query_name: Option<String> = None;
    let mut mutation_name: Option<String> = None;
    let mut subscription_name: Option<String> = None;

    for sg in subgraphs {
        if let Some(q) = &sg.query_type {
            match &query_name {
                None => query_name = Some(q.clone()),
                Some(prev) if prev != q => {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "ROOT_OPERATION_TYPE_MISMATCH",
                        message: format!(
                            "Conflicting Query root operation type names across subgraphs: \"{prev}\" vs \"{q}\" in subgraph \"{}\".",
                            sg.name
                        ),
                        path: Some("schema.query".into()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, Span::new(1, 1)),
                    });
                }
                _ => {}
            }
        }
        if let Some(m) = &sg.mutation_type {
            match &mutation_name {
                None => mutation_name = Some(m.clone()),
                Some(prev) if prev != m => {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "ROOT_OPERATION_TYPE_MISMATCH",
                        message: format!(
                            "Conflicting Mutation root operation type names across subgraphs: \"{prev}\" vs \"{m}\" in subgraph \"{}\".",
                            sg.name
                        ),
                        path: Some("schema.mutation".into()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, Span::new(1, 1)),
                    });
                }
                _ => {}
            }
        }
        if let Some(s) = &sg.subscription_type {
            match &subscription_name {
                None => subscription_name = Some(s.clone()),
                Some(prev) if prev != s => {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "ROOT_OPERATION_TYPE_MISMATCH",
                        message: format!(
                            "Conflicting Subscription root operation type names across subgraphs: \"{prev}\" vs \"{s}\" in subgraph \"{}\".",
                            sg.name
                        ),
                        path: Some("schema.subscription".into()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, Span::new(1, 1)),
                    });
                }
                _ => {}
            }
        }
        let _ = sg.has_explicit_schema;
    }

    (query_name, mutation_name, subscription_name)
}

fn parse_field_set(fields: &str) -> Result<SelectionSet, String> {
    let trimmed = fields.trim();
    if trimmed.is_empty() {
        return Err("field set cannot be empty".into());
    }
    let wrapped = format!("{{ {trimmed} }}");
    let doc = parser::parse_document(&wrapped).map_err(|e| e.to_string())?;
    if doc.definitions.len() != 1 {
        return Err("expected a single GraphQL field selection set".into());
    }
    match doc.definitions.into_iter().next() {
        Some(Definition::Operation(op)) => {
            if op.selection_set.selections.is_empty() {
                return Err("field set cannot be empty".into());
            }
            Ok(op.selection_set)
        }
        _ => Err("expected a GraphQL field selection set".into()),
    }
}

fn normalize_field_set(fields: &str) -> String {
    match parse_field_set(fields) {
        Ok(set) => {
            let mut buf = String::new();
            format_selection_set_compact(&set, &mut buf);
            buf
        }
        Err(_) => fields.split_whitespace().collect::<Vec<_>>().join(" "),
    }
}

fn format_selection_set_compact(set: &SelectionSet, out: &mut String) {
    for (i, sel) in set.selections.iter().enumerate() {
        if i > 0 {
            out.push(' ');
        }
        match sel {
            Selection::Field(f) => {
                out.push_str(&f.name);
                if let Some(sub) = &f.selection_set {
                    out.push_str(" { ");
                    format_selection_set_compact(sub, out);
                    out.push_str(" }");
                }
            }
            Selection::InlineFragment(inl) => {
                out.push_str("...");
                if let Some(tc) = &inl.type_condition {
                    out.push_str(" on ");
                    out.push_str(tc);
                }
                out.push_str(" { ");
                format_selection_set_compact(&inl.selection_set, out);
                out.push_str(" }");
            }
            Selection::FragmentSpread(sp) => {
                out.push_str("...");
                out.push_str(&sp.name);
            }
        }
    }
}

fn validate_and_mark_subgraph_keys(
    sg: &mut ParsedSubgraph,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    let mut key_fields_to_mark: Vec<(String, String)> = Vec::new();
    let type_names: Vec<String> = sg.types.keys().cloned().collect();

    for tname in &type_names {
        let Some(st) = sg.types.get(tname) else {
            continue;
        };
        if st.keys.is_empty() {
            continue;
        }
        if !matches!(st.kind, SubTypeKind::Object | SubTypeKind::Interface) {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "KEY_INVALID_ON_TYPE",
                message: format!(
                    "Directive @key on \"{tname}\" in subgraph \"{}\" is only valid on object or interface types.",
                    sg.name
                ),
                path: Some(tname.clone()),
                subgraphs: vec![sg.name.clone()],
                location: DiagnosticLocation::new(&sg.source_name, st.span),
            });
            continue;
        }
        let keys = st.keys.clone();
        for key in &keys {
            match parse_field_set(&key.fields) {
                Ok(sel_set) => {
                    validate_key_selection_set(
                        sg,
                        tname,
                        &sel_set,
                        key.span,
                        0,
                        &mut key_fields_to_mark,
                        diagnostics,
                    );
                }
                Err(err) => {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "KEY_INVALID_FIELDS",
                        message: format!(
                            "Invalid @key(fields: \"{}\") on \"{tname}\" in subgraph \"{}\": {err}.",
                            key.fields, sg.name
                        ),
                        path: Some(tname.clone()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, key.span),
                    });
                }
            }
        }
    }

    for (tname, fname) in key_fields_to_mark {
        if let Some(st) = sg.types.get_mut(&tname) {
            if let Some(f) = st.fields.get_mut(&fname) {
                f.is_key_field = true;
            }
        }
    }
}

const MAX_FIELD_SET_DEPTH: usize = 32;

fn validate_key_selection_set(
    sg: &ParsedSubgraph,
    parent_type: &str,
    set: &SelectionSet,
    span: Span,
    depth: usize,
    mark: &mut Vec<(String, String)>,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    if depth > MAX_FIELD_SET_DEPTH {
        diagnostics.push(CompositionDiagnostic {
            severity: CompositionSeverity::Error,
            code: "KEY_INVALID_FIELDS",
            message: format!(
                "@key selection set on \"{parent_type}\" in subgraph \"{}\" exceeds maximum nesting depth.",
                sg.name
            ),
            path: Some(parent_type.to_string()),
            subgraphs: vec![sg.name.clone()],
            location: DiagnosticLocation::new(&sg.source_name, span),
        });
        return;
    }

    let Some(parent_st) = sg.types.get(parent_type) else {
        return;
    };

    for sel in &set.selections {
        match sel {
            Selection::Field(field) => {
                let Some(fdef) = parent_st.fields.get(&field.name) else {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "KEY_UNKNOWN_FIELD",
                        message: format!(
                            "@key on \"{parent_type}\" in subgraph \"{}\" references unknown field \"{}\".",
                            sg.name, field.name
                        ),
                        path: Some(format!("{parent_type}.{}", field.name)),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, span),
                    });
                    continue;
                };
                if !fdef.args.is_empty() {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "KEY_FIELD_HAS_ARGUMENTS",
                        message: format!(
                            "@key on \"{parent_type}\" in subgraph \"{}\" cannot include field \"{}\" because it takes arguments.",
                            sg.name, field.name
                        ),
                        path: Some(format!("{parent_type}.{}", field.name)),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, span),
                    });
                }
                mark.push((parent_type.to_string(), field.name.clone()));

                let target_name = fdef.ty.named();
                let target_kind = sg.types.get(target_name).map(|t| t.kind);
                match (target_kind, &field.selection_set) {
                    (Some(SubTypeKind::Union), _) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "KEY_FIELDS_SELECT_INVALID_TYPE",
                            message: format!(
                                "@key on \"{parent_type}\" in subgraph \"{}\" cannot select field \"{}\" of union type \"{target_name}\".",
                                sg.name, field.name
                            ),
                            path: Some(format!("{parent_type}.{}", field.name)),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    (Some(SubTypeKind::Object | SubTypeKind::Interface), Some(sub)) => {
                        validate_key_selection_set(
                            sg,
                            target_name,
                            sub,
                            span,
                            depth + 1,
                            mark,
                            diagnostics,
                        );
                    }
                    (Some(SubTypeKind::Object | SubTypeKind::Interface), None) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "KEY_INVALID_SELECTION",
                            message: format!(
                                "@key field \"{parent_type}.{}\" in subgraph \"{}\" returns composite type \"{target_name}\" and must have a sub-selection.",
                                field.name, sg.name
                            ),
                            path: Some(format!("{parent_type}.{}", field.name)),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    (_, Some(_)) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "KEY_INVALID_SELECTION",
                            message: format!(
                                "@key field \"{parent_type}.{}\" in subgraph \"{}\" returns leaf type \"{target_name}\" and must not have a sub-selection.",
                                field.name, sg.name
                            ),
                            path: Some(format!("{parent_type}.{}", field.name)),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    _ => {}
                }
            }
            Selection::FragmentSpread(_) | Selection::InlineFragment(_) => {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "KEY_INVALID_FIELDS",
                    message: format!(
                        "@key on \"{parent_type}\" in subgraph \"{}\" cannot contain fragment spreads or inline fragments.",
                        sg.name
                    ),
                    path: Some(parent_type.to_string()),
                    subgraphs: vec![sg.name.clone()],
                    location: DiagnosticLocation::new(&sg.source_name, span),
                });
            }
        }
    }
}

fn collect_enum_usage(
    subgraphs: &[ParsedSubgraph],
    merged_kinds: &BTreeMap<String, SubTypeKind>,
) -> (BTreeSet<String>, BTreeSet<String>) {
    let mut input_used = BTreeSet::new();
    let mut output_used = BTreeSet::new();

    for sg in subgraphs {
        for st in sg.types.values() {
            match st.kind {
                SubTypeKind::Object | SubTypeKind::Interface => {
                    for f in st.fields.values() {
                        let out_name = f.ty.named();
                        if merged_kinds.get(out_name) == Some(&SubTypeKind::Enum) {
                            output_used.insert(out_name.to_string());
                        }
                        for arg in f.args.values() {
                            let arg_name = arg.ty.named();
                            if merged_kinds.get(arg_name) == Some(&SubTypeKind::Enum) {
                                input_used.insert(arg_name.to_string());
                            }
                        }
                    }
                }
                SubTypeKind::InputObject => {
                    for f in st.input_fields.values() {
                        let f_name = f.ty.named();
                        if merged_kinds.get(f_name) == Some(&SubTypeKind::Enum) {
                            input_used.insert(f_name.to_string());
                        }
                    }
                }
                _ => {}
            }
        }
    }

    (input_used, output_used)
}

#[derive(Debug, Clone)]
struct ComposedType {
    name: String,
    kind: SubTypeKind,
    description: Option<String>,
    directives: Vec<Directive>,
    inaccessible: bool,
    subgraphs: BTreeSet<String>,
    body: ComposedTypeBody,
}

#[derive(Debug, Clone)]
enum ComposedTypeBody {
    Scalar,
    ObjectOrInterface {
        interfaces: BTreeSet<String>,
        fields: BTreeMap<String, ComposedField>,
    },
    Union {
        members: BTreeSet<String>,
    },
    Enum {
        values: BTreeMap<String, ComposedEnumValue>,
    },
    InputObject {
        fields: BTreeMap<String, ComposedInputValue>,
        one_of: bool,
    },
}

#[derive(Debug, Clone)]
struct ComposedField {
    name: String,
    description: Option<String>,
    ty: Type,
    args: BTreeMap<String, ComposedInputValue>,
    directives: Vec<Directive>,
    inaccessible: bool,
    owners: BTreeSet<String>,
    subgraphs: BTreeSet<String>,
}

#[derive(Debug, Clone)]
struct ComposedInputValue {
    name: String,
    description: Option<String>,
    ty: Type,
    default_value: Option<Value>,
    directives: Vec<Directive>,
    inaccessible: bool,
}

#[derive(Debug, Clone)]
struct ComposedEnumValue {
    name: String,
    description: Option<String>,
    directives: Vec<Directive>,
    inaccessible: bool,
}

fn list_depth(ty: &Type) -> usize {
    match ty {
        Type::Named(_) => 0,
        Type::NonNull(inner) => list_depth(inner),
        Type::List(inner) => 1 + list_depth(inner),
    }
}

fn describe_type_mismatch(a: &Type, b: &Type) -> &'static str {
    if a.named() != b.named() {
        "incompatible named types"
    } else if list_depth(a) != list_depth(b) {
        "incompatible list nesting"
    } else {
        "incompatible nullability"
    }
}

#[allow(clippy::too_many_arguments)]
fn compose_object_or_interface(
    type_name: &str,
    kind: SubTypeKind,
    is_root_type: bool,
    is_query_root: bool,
    is_type_inaccessible: bool,
    sg_indices: &[usize],
    subgraphs: &[ParsedSubgraph],
    known_subgraphs: &BTreeSet<String>,
    options: &ComposeOptions,
    inaccessible_stripped: &mut usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> ComposedTypeBody {
    let mut interfaces: BTreeSet<String> = BTreeSet::new();
    let mut field_names: BTreeSet<String> = BTreeSet::new();

    for &idx in sg_indices {
        if let Some(sg) = subgraphs.get(idx) {
            if let Some(st) = sg.types.get(type_name) {
                for iface in &st.interfaces {
                    interfaces.insert(iface.clone());
                }
                for fname in st.fields.keys() {
                    if is_query_root && FEDERATION_QUERY_FIELDS.contains(&fname.as_str()) {
                        continue;
                    }
                    field_names.insert(fname.clone());
                }
            }
        }
    }

    let mut composed_fields: BTreeMap<String, ComposedField> = BTreeMap::new();

    for fname in field_names {
        let mut contribs: Vec<(&ParsedSubgraph, &SubType, &SubField)> = Vec::new();
        for &idx in sg_indices {
            if let Some(sg) = subgraphs.get(idx) {
                if let Some(st) = sg.types.get(type_name) {
                    if let Some(f) = st.fields.get(&fname) {
                        contribs.push((sg, st, f));
                    }
                }
            }
        }
        let Some((first_sg, _, first_f)) = contribs.first().copied() else {
            continue;
        };

        let field_path = format!("{type_name}.{fname}");
        let field_inaccessible = contribs.iter().any(|(_, _, f)| f.is_inaccessible);
        if field_inaccessible && !is_type_inaccessible && options.strip_inaccessible {
            *inaccessible_stripped += 1;
        }

        // 1. Validate return type & nullability compatibility across all contributing subgraphs
        for &(sg, _, f) in contribs.iter().skip(1) {
            if f.ty != first_f.ty {
                let reason = describe_type_mismatch(&first_f.ty, &f.ty);
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "FIELD_TYPE_MISMATCH",
                    message: format!(
                        "Field \"{field_path}\" has {reason} across subgraphs: \"{}\" in \"{}\" vs \"{}\" in \"{}\".",
                        first_f.ty, first_sg.name, f.ty, sg.name
                    ),
                    path: Some(field_path.clone()),
                    subgraphs: vec![first_sg.name.clone(), sg.name.clone()],
                    location: DiagnosticLocation::new(&sg.source_name, f.span),
                });
            }
        }

        // 2. Validate `@override(from: ...)` declarations on this field
        let mut override_edges: Vec<(String, String, &ParsedSubgraph, Span)> = Vec::new();
        for &(sg, _, f) in &contribs {
            if let Some((from, span)) = &f.override_from {
                if kind == SubTypeKind::Interface {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_ON_INTERFACE",
                        message: format!(
                            "Field \"{field_path}\" in subgraph \"{}\" cannot use @override on an interface type.",
                            sg.name
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                    continue;
                }
                if f.is_external {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_ON_EXTERNAL",
                        message: format!(
                            "Field \"{field_path}\" in subgraph \"{}\" cannot declare both @override and @external.",
                            sg.name
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                    continue;
                }
                if from.trim().is_empty() {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_INVALID_FROM",
                        message: format!(
                            "Field \"{field_path}\" in subgraph \"{}\" has an empty @override(from: ...) subgraph name.",
                            sg.name
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                    continue;
                }
                if from == &sg.name {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_FROM_SELF",
                        message: format!(
                            "Field \"{field_path}\" in subgraph \"{}\" cannot @override from itself.",
                            sg.name
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                    continue;
                }
                if !known_subgraphs.contains(from) {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_UNKNOWN_SUBGRAPH",
                        message: format!(
                            "Field \"{field_path}\" in subgraph \"{}\" specifies @override(from: \"{from}\"), but subgraph \"{from}\" does not exist.",
                            sg.name
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![sg.name.clone(), from.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                    continue;
                }
                let source_has_field = contribs
                    .iter()
                    .any(|(c_sg, _, c_f)| c_sg.name == *from && !c_f.is_external);
                if !source_has_field {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Warning,
                        code: "OVERRIDE_SOURCE_MISSING_FIELD",
                        message: format!(
                            "Field \"{field_path}\" in subgraph \"{}\" specifies @override(from: \"{from}\"), but \"{from}\" does not currently define \"{field_path}\".",
                            sg.name
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![sg.name.clone(), from.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                }
                override_edges.push((sg.name.clone(), from.clone(), sg, *span));
            }
        }

        // Check override collisions (multiple subgraphs overriding from the same source) & cycles
        let mut by_from: BTreeMap<&str, Vec<(&str, &ParsedSubgraph, Span)>> = BTreeMap::new();
        let mut override_map: BTreeMap<&str, &str> = BTreeMap::new();
        for (to_sub, from_sub, sg, span) in &override_edges {
            by_from
                .entry(from_sub.as_str())
                .or_default()
                .push((to_sub.as_str(), *sg, *span));
            override_map.insert(to_sub.as_str(), from_sub.as_str());
        }
        for (from_sub, targets) in &by_from {
            if targets.len() > 1 {
                let mut involved: Vec<String> =
                    targets.iter().map(|(t, _, _)| (*t).to_string()).collect();
                involved.push((*from_sub).to_string());
                involved.sort();
                if let Some((_, sg, span)) = targets.first() {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_COLLISION",
                        message: format!(
                            "Field \"{field_path}\" is overridden from \"{from_sub}\" by multiple subgraphs ({}).",
                            targets.iter().map(|(t, _, _)| *t).collect::<Vec<_>>().join(", ")
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: involved,
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                }
            }
        }
        for (start, _, sg, span) in &override_edges {
            let mut visited: BTreeSet<&str> = BTreeSet::new();
            let mut cur = start.as_str();
            while let Some(&next) = override_map.get(cur) {
                if next == start.as_str() {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "OVERRIDE_CYCLE",
                        message: format!(
                            "Field \"{field_path}\" has a circular @override dependency involving subgraph \"{start}\"."
                        ),
                        path: Some(field_path.clone()),
                        subgraphs: vec![start.clone(), cur.to_string()],
                        location: DiagnosticLocation::new(&sg.source_name, *span),
                    });
                    break;
                }
                if !visited.insert(next) {
                    break;
                }
                cur = next;
            }
        }

        let overridden_sources: BTreeSet<&str> = override_edges
            .iter()
            .map(|(_, from, _, _)| from.as_str())
            .collect();

        // 3. Determine active resolving owners and enforce `@external` & `@shareable` rules
        let mut owners: Vec<(&ParsedSubgraph, &SubType, &SubField)> = Vec::new();
        let mut any_external = false;
        for &(sg, st, f) in &contribs {
            if f.is_external {
                any_external = true;
                continue;
            }
            if overridden_sources.contains(sg.name.as_str()) {
                continue;
            }
            owners.push((sg, st, f));
        }

        if kind == SubTypeKind::Object && owners.is_empty() && any_external {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "EXTERNAL_MISSING_ON_BASE",
                message: format!(
                    "Field \"{field_path}\" is marked @external in {} but is not resolved by any subgraph.",
                    contribs
                        .iter()
                        .map(|(sg, _, _)| format!("\"{}\"", sg.name))
                        .collect::<Vec<_>>()
                        .join(", ")
                ),
                path: Some(field_path.clone()),
                subgraphs: contribs.iter().map(|(sg, _, _)| sg.name.clone()).collect(),
                location: DiagnosticLocation::new(&first_sg.source_name, first_f.span),
            });
        }

        if kind == SubTypeKind::Object && owners.len() > 1 {
            // In Federation v2, every resolving subgraph for a multi-owned object field MUST mark
            // the field (or its enclosing type) `@shareable`, unless the field is part of a `@key`.
            let non_shareable: Vec<(&ParsedSubgraph, &SubField)> = owners
                .iter()
                .filter(|(_, st, f)| !f.is_shareable && !st.is_shareable && !f.is_key_field)
                .map(|(sg, _, f)| (*sg, *f))
                .collect();

            if !non_shareable.is_empty() {
                let all_owner_names: Vec<String> =
                    owners.iter().map(|(sg, _, _)| sg.name.clone()).collect();
                let missing_names: Vec<String> = non_shareable
                    .iter()
                    .map(|(sg, _)| format!("\"{}\"", sg.name))
                    .collect();
                let loc = non_shareable
                    .first()
                    .and_then(|(sg, f)| DiagnosticLocation::new(&sg.source_name, f.span));
                let scope_hint = if is_root_type {
                    "root operation field"
                } else {
                    "field"
                };
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "NON_SHAREABLE_FIELD_CONFLICT",
                    message: format!(
                        "Non-shareable {scope_hint} \"{field_path}\" is resolved by multiple subgraphs ({}) without @shareable in {}.",
                        all_owner_names.join(", "),
                        missing_names.join(", ")
                    ),
                    path: Some(field_path.clone()),
                    subgraphs: all_owner_names,
                    location: loc,
                });
            }
        }

        // 4. Merge & validate field arguments across subgraphs
        let merged_args = compose_field_arguments(
            &field_path,
            field_inaccessible || is_type_inaccessible,
            &contribs,
            &overridden_sources,
            options,
            inaccessible_stripped,
            diagnostics,
        );

        let mut description: Option<String> = None;
        let mut directives: Vec<Directive> = Vec::new();
        for &(sg, _, f) in &contribs {
            if description.is_none() && f.description.is_some() {
                description.clone_from(&f.description);
            }
            collect_retained_directives(
                &mut directives,
                &f.directives,
                &sg.resolver,
                options.strip_federation_directives,
            );
        }

        let owner_names: BTreeSet<String> =
            owners.iter().map(|(sg, _, _)| sg.name.clone()).collect();
        let contrib_names: BTreeSet<String> =
            contribs.iter().map(|(sg, _, _)| sg.name.clone()).collect();

        composed_fields.insert(
            fname.clone(),
            ComposedField {
                name: fname,
                description,
                ty: first_f.ty.clone(),
                args: merged_args,
                directives,
                inaccessible: field_inaccessible,
                owners: owner_names,
                subgraphs: contrib_names,
            },
        );
    }

    ComposedTypeBody::ObjectOrInterface {
        interfaces,
        fields: composed_fields,
    }
}

#[allow(clippy::too_many_arguments)]
fn compose_field_arguments(
    field_path: &str,
    enclosing_inaccessible: bool,
    contribs: &[(&ParsedSubgraph, &SubType, &SubField)],
    overridden_sources: &BTreeSet<&str>,
    options: &ComposeOptions,
    inaccessible_stripped: &mut usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> BTreeMap<String, ComposedInputValue> {
    // Only non-external, non-overridden subgraphs (falling back to all contribs if none) govern argument presence.
    let active: Vec<(&ParsedSubgraph, &SubField)> = {
        let owners: Vec<(&ParsedSubgraph, &SubField)> = contribs
            .iter()
            .filter(|(sg, _, f)| !f.is_external && !overridden_sources.contains(sg.name.as_str()))
            .map(|(sg, _, f)| (*sg, *f))
            .collect();
        if owners.is_empty() {
            contribs.iter().map(|(sg, _, f)| (*sg, *f)).collect()
        } else {
            owners
        }
    };

    let mut all_arg_names: BTreeSet<String> = BTreeSet::new();
    for &(_, f) in &active {
        for aname in f.args.keys() {
            all_arg_names.insert(aname.clone());
        }
    }

    let mut out = BTreeMap::new();
    for aname in all_arg_names {
        let mut arg_contribs: Vec<(&ParsedSubgraph, &SubInputValue)> = Vec::new();
        let mut missing_in: Vec<&ParsedSubgraph> = Vec::new();
        for &(sg, f) in &active {
            if let Some(a) = f.args.get(&aname) {
                arg_contribs.push((sg, a));
            } else {
                missing_in.push(sg);
            }
        }
        let Some((first_sg, first_a)) = arg_contribs.first().copied() else {
            continue;
        };
        let arg_path = format!("{field_path}({aname}:)");
        let arg_inaccessible = arg_contribs.iter().any(|(_, a)| a.is_inaccessible);
        let is_required = first_a.ty.is_non_null() && first_a.default_value.is_none();

        if arg_inaccessible && !enclosing_inaccessible && is_required && options.strip_inaccessible
        {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "INACCESSIBLE_REQUIRED_ARGUMENT",
                message: format!(
                    "Required argument \"{arg_path}\" cannot be marked @inaccessible on accessible field \"{field_path}\"."
                ),
                path: Some(arg_path.clone()),
                subgraphs: arg_contribs.iter().map(|(sg, _)| sg.name.clone()).collect(),
                location: DiagnosticLocation::new(&first_sg.source_name, first_a.span),
            });
        }
        if arg_inaccessible && !enclosing_inaccessible && options.strip_inaccessible {
            *inaccessible_stripped += 1;
        }

        for &(sg, a) in arg_contribs.iter().skip(1) {
            if a.ty != first_a.ty {
                let reason = describe_type_mismatch(&first_a.ty, &a.ty);
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "FIELD_ARGUMENT_TYPE_MISMATCH",
                    message: format!(
                        "Argument \"{arg_path}\" has {reason} across subgraphs: \"{}\" in \"{}\" vs \"{}\" in \"{}\".",
                        first_a.ty, first_sg.name, a.ty, sg.name
                    ),
                    path: Some(arg_path.clone()),
                    subgraphs: vec![first_sg.name.clone(), sg.name.clone()],
                    location: DiagnosticLocation::new(&sg.source_name, a.span),
                });
            }
        }

        if !missing_in.is_empty() {
            let any_required = arg_contribs
                .iter()
                .any(|(_, a)| a.ty.is_non_null() && a.default_value.is_none());
            if any_required {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "REQUIRED_ARGUMENT_MISSING_IN_SOME_SUBGRAPH",
                    message: format!(
                        "Required argument \"{arg_path}\" is defined in subgraph \"{}\" but missing in subgraph(s) {}.",
                        first_sg.name,
                        missing_in
                            .iter()
                            .map(|sg| format!("\"{}\"", sg.name))
                            .collect::<Vec<_>>()
                            .join(", ")
                    ),
                    path: Some(arg_path.clone()),
                    subgraphs: missing_in.iter().map(|sg| sg.name.clone()).collect(),
                    location: DiagnosticLocation::new(&first_sg.source_name, first_a.span),
                });
            }
            // Optional argument missing from some resolving subgraph is omitted from intersection.
            continue;
        }

        let mut description = None;
        let mut default_value = None;
        let mut directives = Vec::new();
        for &(sg, a) in &arg_contribs {
            if description.is_none() && a.description.is_some() {
                description.clone_from(&a.description);
            }
            if default_value.is_none() && a.default_value.is_some() {
                default_value.clone_from(&a.default_value);
            }
            collect_retained_directives(
                &mut directives,
                &a.directives,
                &sg.resolver,
                options.strip_federation_directives,
            );
        }

        out.insert(
            aname.clone(),
            ComposedInputValue {
                name: aname,
                description,
                ty: first_a.ty.clone(),
                default_value,
                directives,
                inaccessible: arg_inaccessible,
            },
        );
    }
    out
}

#[allow(clippy::too_many_arguments)]
fn compose_union(
    type_name: &str,
    is_type_inaccessible: bool,
    sg_indices: &[usize],
    subgraphs: &[ParsedSubgraph],
    type_inaccessible: &BTreeSet<String>,
    options: &ComposeOptions,
    _inaccessible_stripped: &mut usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> ComposedTypeBody {
    let mut members: BTreeSet<String> = BTreeSet::new();
    let mut first_loc: Option<DiagnosticLocation> = None;
    let mut sub_names: Vec<String> = Vec::new();

    for &idx in sg_indices {
        if let Some(sg) = subgraphs.get(idx) {
            if let Some(st) = sg.types.get(type_name) {
                if first_loc.is_none() {
                    first_loc = DiagnosticLocation::new(&sg.source_name, st.span);
                }
                sub_names.push(sg.name.clone());
                for m in &st.union_members {
                    members.insert(m.clone());
                }
            }
        }
    }

    if !is_type_inaccessible && options.strip_inaccessible {
        let visible_members = members
            .iter()
            .filter(|m| !type_inaccessible.contains(*m))
            .count();
        if visible_members == 0 && !members.is_empty() {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "EMPTY_MERGED_TYPE",
                message: format!(
                    "Union \"{type_name}\" has no remaining accessible member types after stripping @inaccessible types."
                ),
                path: Some(type_name.to_string()),
                subgraphs: sub_names,
                location: first_loc,
            });
        }
    }

    ComposedTypeBody::Union { members }
}

#[allow(clippy::too_many_arguments)]
fn compose_enum(
    type_name: &str,
    is_type_inaccessible: bool,
    used_as_input: bool,
    used_as_output: bool,
    sg_indices: &[usize],
    subgraphs: &[ParsedSubgraph],
    options: &ComposeOptions,
    inaccessible_stripped: &mut usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> ComposedTypeBody {
    let mut all_value_names: BTreeSet<String> = BTreeSet::new();
    let mut sg_entries: Vec<(&ParsedSubgraph, &SubType)> = Vec::new();

    for &idx in sg_indices {
        if let Some(sg) = subgraphs.get(idx) {
            if let Some(st) = sg.types.get(type_name) {
                sg_entries.push((sg, st));
                for vname in st.enum_values.keys() {
                    all_value_names.insert(vname.clone());
                }
            }
        }
    }

    let mut composed_values: BTreeMap<String, ComposedEnumValue> = BTreeMap::new();

    for vname in &all_value_names {
        let mut present_in: Vec<(&ParsedSubgraph, &SubEnumValue)> = Vec::new();
        let mut missing_in: Vec<&ParsedSubgraph> = Vec::new();
        for &(sg, st) in &sg_entries {
            if let Some(ev) = st.enum_values.get(vname) {
                present_in.push((sg, ev));
            } else {
                missing_in.push(sg);
            }
        }
        let val_inaccessible = present_in.iter().any(|(_, ev)| ev.is_inaccessible);
        if val_inaccessible && !is_type_inaccessible && options.strip_inaccessible {
            *inaccessible_stripped += 1;
        }

        // Federation v2 enum merging:
        // - Input + Output: non-inaccessible values must match across all defining subgraphs.
        // - Input-only: intersection across subgraphs.
        // - Output-only (or unused): union across subgraphs.
        if !missing_in.is_empty() && !val_inaccessible {
            if used_as_input && used_as_output {
                if let Some((sg, ev)) = present_in.first() {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "ENUM_VALUE_MISMATCH",
                        message: format!(
                            "Enum \"{type_name}\" is used as both input and output, but value \"{vname}\" is present in subgraph \"{}\" and missing in {}.",
                            sg.name,
                            missing_in
                                .iter()
                                .map(|m| format!("\"{}\"", m.name))
                                .collect::<Vec<_>>()
                                .join(", ")
                        ),
                        path: Some(format!("{type_name}.{vname}")),
                        subgraphs: sg_entries.iter().map(|(s, _)| s.name.clone()).collect(),
                        location: DiagnosticLocation::new(&sg.source_name, ev.span),
                    });
                }
            } else if used_as_input && !used_as_output {
                // Input-only enum uses intersection
                continue;
            }
        }

        let mut description = None;
        let mut directives = Vec::new();
        for &(sg, ev) in &present_in {
            if description.is_none() && ev.description.is_some() {
                description.clone_from(&ev.description);
            }
            collect_retained_directives(
                &mut directives,
                &ev.directives,
                &sg.resolver,
                options.strip_federation_directives,
            );
        }

        composed_values.insert(
            vname.clone(),
            ComposedEnumValue {
                name: vname.clone(),
                description,
                directives,
                inaccessible: val_inaccessible,
            },
        );
    }

    if !is_type_inaccessible {
        let visible_count = composed_values
            .values()
            .filter(|v| !(options.strip_inaccessible && v.inaccessible))
            .count();
        if visible_count == 0 {
            let loc = sg_entries
                .first()
                .and_then(|(sg, st)| DiagnosticLocation::new(&sg.source_name, st.span));
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "EMPTY_MERGED_TYPE",
                message: format!(
                    "Enum \"{type_name}\" has no remaining accessible values after composition."
                ),
                path: Some(type_name.to_string()),
                subgraphs: sg_entries.iter().map(|(s, _)| s.name.clone()).collect(),
                location: loc,
            });
        }
    }

    ComposedTypeBody::Enum {
        values: composed_values,
    }
}

#[allow(clippy::too_many_arguments)]
fn compose_input_object(
    type_name: &str,
    is_type_inaccessible: bool,
    one_of: bool,
    sg_indices: &[usize],
    subgraphs: &[ParsedSubgraph],
    options: &ComposeOptions,
    inaccessible_stripped: &mut usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) -> ComposedTypeBody {
    let mut all_fields: BTreeSet<String> = BTreeSet::new();
    let mut sg_entries: Vec<(&ParsedSubgraph, &SubType)> = Vec::new();

    for &idx in sg_indices {
        if let Some(sg) = subgraphs.get(idx) {
            if let Some(st) = sg.types.get(type_name) {
                sg_entries.push((sg, st));
                for fname in st.input_fields.keys() {
                    all_fields.insert(fname.clone());
                }
            }
        }
    }

    let mut composed_fields: BTreeMap<String, ComposedInputValue> = BTreeMap::new();
    for fname in all_fields {
        let mut present: Vec<(&ParsedSubgraph, &SubInputValue)> = Vec::new();
        let mut missing: Vec<&ParsedSubgraph> = Vec::new();
        for &(sg, st) in &sg_entries {
            if let Some(iv) = st.input_fields.get(&fname) {
                present.push((sg, iv));
            } else {
                missing.push(sg);
            }
        }
        let Some((first_sg, first_iv)) = present.first().copied() else {
            continue;
        };
        let fpath = format!("{type_name}.{fname}");
        let field_inaccessible = present.iter().any(|(_, iv)| iv.is_inaccessible);
        let is_required = first_iv.ty.is_non_null() && first_iv.default_value.is_none();

        if field_inaccessible && !is_type_inaccessible && is_required && options.strip_inaccessible
        {
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "INACCESSIBLE_REQUIRED_INPUT_FIELD",
                message: format!(
                    "Required input field \"{fpath}\" cannot be marked @inaccessible on accessible input type \"{type_name}\"."
                ),
                path: Some(fpath.clone()),
                subgraphs: present.iter().map(|(s, _)| s.name.clone()).collect(),
                location: DiagnosticLocation::new(&first_sg.source_name, first_iv.span),
            });
        }
        if field_inaccessible && !is_type_inaccessible && options.strip_inaccessible {
            *inaccessible_stripped += 1;
        }

        for &(sg, iv) in present.iter().skip(1) {
            if iv.ty != first_iv.ty {
                let reason = describe_type_mismatch(&first_iv.ty, &iv.ty);
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "INPUT_FIELD_TYPE_MISMATCH",
                    message: format!(
                        "Input field \"{fpath}\" has {reason} across subgraphs: \"{}\" in \"{}\" vs \"{}\" in \"{}\".",
                        first_iv.ty, first_sg.name, iv.ty, sg.name
                    ),
                    path: Some(fpath.clone()),
                    subgraphs: vec![first_sg.name.clone(), sg.name.clone()],
                    location: DiagnosticLocation::new(&sg.source_name, iv.span),
                });
            }
        }

        if !missing.is_empty() {
            let any_required = present
                .iter()
                .any(|(_, iv)| iv.ty.is_non_null() && iv.default_value.is_none());
            if any_required {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "REQUIRED_INPUT_FIELD_MISSING_IN_SOME_SUBGRAPH",
                    message: format!(
                        "Required input field \"{fpath}\" is defined in subgraph \"{}\" but missing in {}.",
                        first_sg.name,
                        missing
                            .iter()
                            .map(|m| format!("\"{}\"", m.name))
                            .collect::<Vec<_>>()
                            .join(", ")
                    ),
                    path: Some(fpath.clone()),
                    subgraphs: missing.iter().map(|m| m.name.clone()).collect(),
                    location: DiagnosticLocation::new(&first_sg.source_name, first_iv.span),
                });
            }
            // Input objects merge by intersection across subgraphs.
            continue;
        }

        let mut description = None;
        let mut default_value = None;
        let mut directives = Vec::new();
        for &(sg, iv) in &present {
            if description.is_none() && iv.description.is_some() {
                description.clone_from(&iv.description);
            }
            if default_value.is_none() && iv.default_value.is_some() {
                default_value.clone_from(&iv.default_value);
            }
            collect_retained_directives(
                &mut directives,
                &iv.directives,
                &sg.resolver,
                options.strip_federation_directives,
            );
        }

        composed_fields.insert(
            fname.clone(),
            ComposedInputValue {
                name: fname,
                description,
                ty: first_iv.ty.clone(),
                default_value,
                directives,
                inaccessible: field_inaccessible,
            },
        );
    }

    if !is_type_inaccessible {
        let visible_count = composed_fields
            .values()
            .filter(|f| !(options.strip_inaccessible && f.inaccessible))
            .count();
        if visible_count == 0 {
            let loc = sg_entries
                .first()
                .and_then(|(sg, st)| DiagnosticLocation::new(&sg.source_name, st.span));
            diagnostics.push(CompositionDiagnostic {
                severity: CompositionSeverity::Error,
                code: "EMPTY_MERGED_TYPE",
                message: format!(
                    "Input object \"{type_name}\" has no remaining accessible fields after composition."
                ),
                path: Some(type_name.to_string()),
                subgraphs: sg_entries.iter().map(|(s, _)| s.name.clone()).collect(),
                location: loc,
            });
        }
    }

    ComposedTypeBody::InputObject {
        fields: composed_fields,
        one_of,
    }
}

fn propagate_interface_object_fields(
    subgraphs: &[ParsedSubgraph],
    composed_types: &mut BTreeMap<String, ComposedType>,
) {
    // Collect fields contributed by `@interfaceObject` types onto entity interfaces.
    let mut iface_extra_fields: BTreeMap<String, Vec<ComposedField>> = BTreeMap::new();
    for sg in subgraphs {
        for st in sg.types.values() {
            if !st.is_interface_object {
                continue;
            }
            if let Some(ct) = composed_types.get(&st.name) {
                if ct.kind == SubTypeKind::Interface {
                    if let ComposedTypeBody::ObjectOrInterface { fields, .. } = &ct.body {
                        for fname in st.fields.keys() {
                            if let Some(cf) = fields.get(fname) {
                                iface_extra_fields
                                    .entry(st.name.clone())
                                    .or_default()
                                    .push(cf.clone());
                            }
                        }
                    }
                }
            }
        }
    }

    if iface_extra_fields.is_empty() {
        return;
    }

    for ct in composed_types.values_mut() {
        if ct.kind != SubTypeKind::Object {
            continue;
        }
        if let ComposedTypeBody::ObjectOrInterface { interfaces, fields } = &mut ct.body {
            let impl_ifaces: Vec<String> = interfaces.iter().cloned().collect();
            for iface in impl_ifaces {
                if let Some(extras) = iface_extra_fields.get(&iface) {
                    for extra in extras {
                        fields
                            .entry(extra.name.clone())
                            .or_insert_with(|| extra.clone());
                    }
                }
            }
        }
    }
}

fn validate_requires_and_provides(
    subgraphs: &[ParsedSubgraph],
    composed_types: &BTreeMap<String, ComposedType>,
    entity_keys: &BTreeMap<String, BTreeSet<String>>,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    for sg in subgraphs {
        for st in sg.types.values() {
            if !matches!(st.kind, SubTypeKind::Object | SubTypeKind::Interface) {
                continue;
            }
            for f in st.fields.values() {
                let field_path = format!("{}.{}", st.name, f.name);

                // Validate @requires(fields: "...")
                if let Some((req_fields, span)) = &f.requires {
                    if !entity_keys.contains_key(&st.name) {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REQUIRES_ON_NON_ENTITY",
                            message: format!(
                                "Field \"{field_path}\" in subgraph \"{}\" declares @requires, but \"{}\" is not a Federation entity (missing @key).",
                                sg.name, st.name
                            ),
                            path: Some(field_path.clone()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, *span),
                        });
                    }
                    if f.is_external {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REQUIRES_ON_EXTERNAL",
                            message: format!(
                                "Field \"{field_path}\" in subgraph \"{}\" cannot declare both @requires and @external.",
                                sg.name
                            ),
                            path: Some(field_path.clone()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, *span),
                        });
                    }
                    match parse_field_set(req_fields) {
                        Ok(sel_set) => {
                            validate_requires_selection_set(
                                sg,
                                composed_types,
                                &st.name,
                                &field_path,
                                &sel_set,
                                *span,
                                0,
                                diagnostics,
                            );
                        }
                        Err(err) => {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "REQUIRES_INVALID_FIELDS",
                                message: format!(
                                    "Invalid @requires(fields: \"{req_fields}\") on \"{field_path}\" in subgraph \"{}\": {err}.",
                                    sg.name
                                ),
                                path: Some(field_path.clone()),
                                subgraphs: vec![sg.name.clone()],
                                location: DiagnosticLocation::new(&sg.source_name, *span),
                            });
                        }
                    }
                }

                // Validate @provides(fields: "...")
                if let Some((prov_fields, span)) = &f.provides {
                    let return_name = f.ty.named();
                    let return_is_composite = composed_types.get(return_name).is_some_and(|ct| {
                        matches!(ct.kind, SubTypeKind::Object | SubTypeKind::Interface)
                    });
                    if !return_is_composite {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "PROVIDES_ON_NON_COMPOSITE",
                            message: format!(
                                "Field \"{field_path}\" in subgraph \"{}\" declares @provides, but its return type \"{return_name}\" is not an object or interface.",
                                sg.name
                            ),
                            path: Some(field_path.clone()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, *span),
                        });
                    } else {
                        match parse_field_set(prov_fields) {
                            Ok(sel_set) => {
                                validate_provides_selection_set(
                                    sg,
                                    composed_types,
                                    return_name,
                                    &field_path,
                                    &sel_set,
                                    *span,
                                    0,
                                    diagnostics,
                                );
                            }
                            Err(err) => {
                                diagnostics.push(CompositionDiagnostic {
                                    severity: CompositionSeverity::Error,
                                    code: "PROVIDES_INVALID_FIELDS",
                                    message: format!(
                                        "Invalid @provides(fields: \"{prov_fields}\") on \"{field_path}\" in subgraph \"{}\": {err}.",
                                        sg.name
                                    ),
                                    path: Some(field_path.clone()),
                                    subgraphs: vec![sg.name.clone()],
                                    location: DiagnosticLocation::new(&sg.source_name, *span),
                                });
                            }
                        }
                    }
                }
            }
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn validate_requires_selection_set(
    sg: &ParsedSubgraph,
    composed_types: &BTreeMap<String, ComposedType>,
    parent_type: &str,
    owner_field_path: &str,
    set: &SelectionSet,
    span: Span,
    depth: usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    if depth > MAX_FIELD_SET_DEPTH {
        diagnostics.push(CompositionDiagnostic {
            severity: CompositionSeverity::Error,
            code: "REQUIRES_INVALID_FIELDS",
            message: format!(
                "@requires selection set on \"{owner_field_path}\" in subgraph \"{}\" exceeds maximum depth.",
                sg.name
            ),
            path: Some(owner_field_path.to_string()),
            subgraphs: vec![sg.name.clone()],
            location: DiagnosticLocation::new(&sg.source_name, span),
        });
        return;
    }

    let local_parent = sg.types.get(parent_type);
    let composed_parent = composed_types.get(parent_type);

    for sel in &set.selections {
        match sel {
            Selection::Field(field) => {
                if field.name == "__typename" {
                    continue;
                }
                let local_field = local_parent.and_then(|t| t.fields.get(&field.name));
                let composed_field = composed_parent.and_then(|ct| match &ct.body {
                    ComposedTypeBody::ObjectOrInterface { fields, .. } => fields.get(&field.name),
                    _ => None,
                });

                let Some(lf) = local_field else {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "REQUIRES_UNKNOWN_FIELD",
                        message: format!(
                            "@requires on \"{owner_field_path}\" in subgraph \"{}\" references unknown field \"{parent_type}.{}\".",
                            sg.name, field.name
                        ),
                        path: Some(owner_field_path.to_string()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, span),
                    });
                    continue;
                };

                // At the root of `@requires`, the required field must be `@external` (unless it's a key field).
                if depth == 0 && !lf.is_external && !lf.is_key_field {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "REQUIRES_NOT_EXTERNAL",
                        message: format!(
                            "@requires on \"{owner_field_path}\" in subgraph \"{}\" references field \"{parent_type}.{}\" which is not marked @external in subgraph \"{}\".",
                            sg.name, field.name, sg.name
                        ),
                        path: Some(owner_field_path.to_string()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, span),
                    });
                }

                if let Some(cf) = composed_field {
                    if cf.owners.is_empty() {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REQUIRES_UNRESOLVABLE_FIELD",
                            message: format!(
                                "@requires on \"{owner_field_path}\" in subgraph \"{}\" references field \"{parent_type}.{}\" which has no resolving subgraph.",
                                sg.name, field.name
                            ),
                            path: Some(owner_field_path.to_string()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                }

                let target_name = lf.ty.named();
                let target_is_composite = composed_types.get(target_name).is_some_and(|ct| {
                    matches!(
                        ct.kind,
                        SubTypeKind::Object | SubTypeKind::Interface | SubTypeKind::Union
                    )
                });
                match (target_is_composite, &field.selection_set) {
                    (true, Some(sub)) => {
                        validate_requires_selection_set(
                            sg,
                            composed_types,
                            target_name,
                            owner_field_path,
                            sub,
                            span,
                            depth + 1,
                            diagnostics,
                        );
                    }
                    (true, None) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REQUIRES_INVALID_FIELDS",
                            message: format!(
                                "@requires on \"{owner_field_path}\" in subgraph \"{}\" selects composite field \"{parent_type}.{}\" without a sub-selection.",
                                sg.name, field.name
                            ),
                            path: Some(owner_field_path.to_string()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    (false, Some(_)) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REQUIRES_INVALID_FIELDS",
                            message: format!(
                                "@requires on \"{owner_field_path}\" in subgraph \"{}\" has a sub-selection on leaf field \"{parent_type}.{}\".",
                                sg.name, field.name
                            ),
                            path: Some(owner_field_path.to_string()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    (false, None) => {}
                }
            }
            Selection::InlineFragment(inl) => {
                let target = inl.type_condition.as_deref().unwrap_or(parent_type);
                validate_requires_selection_set(
                    sg,
                    composed_types,
                    target,
                    owner_field_path,
                    &inl.selection_set,
                    span,
                    depth + 1,
                    diagnostics,
                );
            }
            Selection::FragmentSpread(_) => {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "REQUIRES_INVALID_FIELDS",
                    message: format!(
                        "@requires on \"{owner_field_path}\" in subgraph \"{}\" cannot use named fragment spreads.",
                        sg.name
                    ),
                    path: Some(owner_field_path.to_string()),
                    subgraphs: vec![sg.name.clone()],
                    location: DiagnosticLocation::new(&sg.source_name, span),
                });
            }
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn validate_provides_selection_set(
    sg: &ParsedSubgraph,
    composed_types: &BTreeMap<String, ComposedType>,
    parent_type: &str,
    owner_field_path: &str,
    set: &SelectionSet,
    span: Span,
    depth: usize,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    if depth > MAX_FIELD_SET_DEPTH {
        diagnostics.push(CompositionDiagnostic {
            severity: CompositionSeverity::Error,
            code: "PROVIDES_INVALID_FIELDS",
            message: format!(
                "@provides selection set on \"{owner_field_path}\" in subgraph \"{}\" exceeds maximum depth.",
                sg.name
            ),
            path: Some(owner_field_path.to_string()),
            subgraphs: vec![sg.name.clone()],
            location: DiagnosticLocation::new(&sg.source_name, span),
        });
        return;
    }

    let local_parent = sg.types.get(parent_type);
    let composed_parent = composed_types.get(parent_type);

    for sel in &set.selections {
        match sel {
            Selection::Field(field) => {
                if field.name == "__typename" {
                    continue;
                }
                let local_field = local_parent.and_then(|t| t.fields.get(&field.name));
                let composed_field = composed_parent.and_then(|ct| match &ct.body {
                    ComposedTypeBody::ObjectOrInterface { fields, .. } => fields.get(&field.name),
                    _ => None,
                });

                let Some(lf) = local_field else {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "PROVIDES_UNKNOWN_FIELD",
                        message: format!(
                            "@provides on \"{owner_field_path}\" in subgraph \"{}\" references unknown field \"{parent_type}.{}\".",
                            sg.name, field.name
                        ),
                        path: Some(owner_field_path.to_string()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, span),
                    });
                    continue;
                };

                if composed_field.is_none() {
                    diagnostics.push(CompositionDiagnostic {
                        severity: CompositionSeverity::Error,
                        code: "PROVIDES_UNKNOWN_FIELD",
                        message: format!(
                            "@provides on \"{owner_field_path}\" in subgraph \"{}\" references field \"{parent_type}.{}\" missing from the composed schema.",
                            sg.name, field.name
                        ),
                        path: Some(owner_field_path.to_string()),
                        subgraphs: vec![sg.name.clone()],
                        location: DiagnosticLocation::new(&sg.source_name, span),
                    });
                    continue;
                }

                let target_name = lf.ty.named();
                let target_is_composite = composed_types.get(target_name).is_some_and(|ct| {
                    matches!(
                        ct.kind,
                        SubTypeKind::Object | SubTypeKind::Interface | SubTypeKind::Union
                    )
                });
                match (target_is_composite, &field.selection_set) {
                    (true, Some(sub)) => {
                        validate_provides_selection_set(
                            sg,
                            composed_types,
                            target_name,
                            owner_field_path,
                            sub,
                            span,
                            depth + 1,
                            diagnostics,
                        );
                    }
                    (true, None) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "PROVIDES_INVALID_FIELDS",
                            message: format!(
                                "@provides on \"{owner_field_path}\" in subgraph \"{}\" selects composite field \"{parent_type}.{}\" without a sub-selection.",
                                sg.name, field.name
                            ),
                            path: Some(owner_field_path.to_string()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    (false, Some(_)) => {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "PROVIDES_INVALID_FIELDS",
                            message: format!(
                                "@provides on \"{owner_field_path}\" in subgraph \"{}\" has a sub-selection on leaf field \"{parent_type}.{}\".",
                                sg.name, field.name
                            ),
                            path: Some(owner_field_path.to_string()),
                            subgraphs: vec![sg.name.clone()],
                            location: DiagnosticLocation::new(&sg.source_name, span),
                        });
                    }
                    (false, None) => {}
                }
            }
            Selection::InlineFragment(inl) => {
                let target = inl.type_condition.as_deref().unwrap_or(parent_type);
                validate_provides_selection_set(
                    sg,
                    composed_types,
                    target,
                    owner_field_path,
                    &inl.selection_set,
                    span,
                    depth + 1,
                    diagnostics,
                );
            }
            Selection::FragmentSpread(_) => {
                diagnostics.push(CompositionDiagnostic {
                    severity: CompositionSeverity::Error,
                    code: "PROVIDES_INVALID_FIELDS",
                    message: format!(
                        "@provides on \"{owner_field_path}\" in subgraph \"{}\" cannot use named fragment spreads.",
                        sg.name
                    ),
                    path: Some(owner_field_path.to_string()),
                    subgraphs: vec![sg.name.clone()],
                    location: DiagnosticLocation::new(&sg.source_name, span),
                });
            }
        }
    }
}

fn find_field_location(
    subgraphs: &[ParsedSubgraph],
    type_name: &str,
    field_name: Option<&str>,
) -> Option<DiagnosticLocation> {
    for sg in subgraphs {
        if let Some(st) = sg.types.get(type_name) {
            if let Some(fname) = field_name {
                if let Some(f) = st.fields.get(fname) {
                    return DiagnosticLocation::new(&sg.source_name, f.span);
                }
                if let Some(iv) = st.input_fields.get(fname) {
                    return DiagnosticLocation::new(&sg.source_name, iv.span);
                }
            }
            return DiagnosticLocation::new(&sg.source_name, st.span);
        }
    }
    None
}

fn type_exists(name: &str, composed_types: &BTreeMap<String, ComposedType>) -> bool {
    BUILT_IN_SCALARS.contains(&name) || composed_types.contains_key(name)
}

fn validate_composed_integrity(
    subgraphs: &[ParsedSubgraph],
    composed_types: &BTreeMap<String, ComposedType>,
    type_inaccessible: &BTreeSet<String>,
    options: &ComposeOptions,
    diagnostics: &mut Vec<CompositionDiagnostic>,
) {
    for ct in composed_types.values() {
        let sub_vec: Vec<String> = ct.subgraphs.iter().cloned().collect();
        match &ct.body {
            ComposedTypeBody::ObjectOrInterface { interfaces, fields } => {
                // Check visible field count when stripping @inaccessible
                if !ct.inaccessible && options.strip_inaccessible {
                    let visible = fields.values().filter(|f| !f.inaccessible).count();
                    if visible == 0 {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "EMPTY_MERGED_TYPE",
                            message: format!(
                                "{} \"{}\" has no remaining accessible fields after stripping @inaccessible elements.",
                                ct.kind.as_str(),
                                ct.name
                            ),
                            path: Some(ct.name.clone()),
                            subgraphs: sub_vec.clone(),
                            location: find_field_location(subgraphs, &ct.name, None),
                        });
                    }
                }

                // Check referenced interfaces exist and are interfaces, and all interface fields are implemented
                for iface_name in interfaces {
                    match composed_types.get(iface_name) {
                        None => {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "UNKNOWN_TYPE_REFERENCE",
                                message: format!(
                                    "Type \"{}\" implements unknown interface \"{iface_name}\".",
                                    ct.name
                                ),
                                path: Some(ct.name.clone()),
                                subgraphs: sub_vec.clone(),
                                location: find_field_location(subgraphs, &ct.name, None),
                            });
                        }
                        Some(ict) if ict.kind != SubTypeKind::Interface => {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "INVALID_INTERFACE_IMPLEMENTATION",
                                message: format!(
                                    "Type \"{}\" cannot implement \"{iface_name}\" because \"{iface_name}\" is a {}, not an interface.",
                                    ct.name,
                                    ict.kind.as_str()
                                ),
                                path: Some(ct.name.clone()),
                                subgraphs: sub_vec.clone(),
                                location: find_field_location(subgraphs, &ct.name, None),
                            });
                        }
                        Some(ict) => {
                            if let ComposedTypeBody::ObjectOrInterface {
                                fields: iface_fields,
                                ..
                            } = &ict.body
                            {
                                for (ifname, ifield) in iface_fields {
                                    if options.strip_inaccessible
                                        && (ict.inaccessible || ifield.inaccessible)
                                    {
                                        continue;
                                    }
                                    match fields.get(ifname) {
                                        None => {
                                            diagnostics.push(CompositionDiagnostic {
                                                severity: CompositionSeverity::Error,
                                                code: "INTERFACE_FIELD_MISSING",
                                                message: format!(
                                                    "Type \"{}\" implements interface \"{iface_name}\" but is missing field \"{ifname}\".",
                                                    ct.name
                                                ),
                                                path: Some(format!("{}.{ifname}", ct.name)),
                                                subgraphs: sub_vec.clone(),
                                                location: find_field_location(
                                                    subgraphs,
                                                    &ct.name,
                                                    None,
                                                ),
                                            });
                                        }
                                        Some(of)
                                            if !is_covariant_subtype(
                                                &of.ty,
                                                &ifield.ty,
                                                composed_types,
                                            ) =>
                                        {
                                            diagnostics.push(CompositionDiagnostic {
                                                severity: CompositionSeverity::Error,
                                                code: "INTERFACE_FIELD_TYPE_MISMATCH",
                                                message: format!(
                                                    "Field \"{}.{ifname}\" has type \"{}\" which is incompatible with interface \"{iface_name}.{ifname}\" type \"{}\".",
                                                    ct.name, of.ty, ifield.ty
                                                ),
                                                path: Some(format!("{}.{ifname}", ct.name)),
                                                subgraphs: sub_vec.clone(),
                                                location: find_field_location(
                                                    subgraphs,
                                                    &ct.name,
                                                    Some(ifname),
                                                ),
                                            });
                                        }
                                        _ => {}
                                    }
                                }
                            }
                        }
                    }
                }

                // Check field & argument type references and `@inaccessible` referential integrity
                for (fname, f) in fields {
                    let fpath = format!("{}.{fname}", ct.name);
                    let ret_name = f.ty.named();
                    if !type_exists(ret_name, composed_types) {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "UNKNOWN_TYPE_REFERENCE",
                            message: format!(
                                "Field \"{fpath}\" references unknown type \"{ret_name}\"."
                            ),
                            path: Some(fpath.clone()),
                            subgraphs: f.subgraphs.iter().cloned().collect(),
                            location: find_field_location(subgraphs, &ct.name, Some(fname)),
                        });
                    } else if options.strip_inaccessible
                        && !ct.inaccessible
                        && !f.inaccessible
                        && type_inaccessible.contains(ret_name)
                    {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REFERENCED_INACCESSIBLE",
                            message: format!(
                                "Accessible field \"{fpath}\" returns @inaccessible type \"{ret_name}\"."
                            ),
                            path: Some(fpath.clone()),
                            subgraphs: f.subgraphs.iter().cloned().collect(),
                            location: find_field_location(subgraphs, &ct.name, Some(fname)),
                        });
                    }

                    for (aname, arg) in &f.args {
                        let arg_tname = arg.ty.named();
                        let apath = format!("{fpath}({aname}:)");
                        if !type_exists(arg_tname, composed_types) {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "UNKNOWN_TYPE_REFERENCE",
                                message: format!(
                                    "Argument \"{apath}\" references unknown type \"{arg_tname}\"."
                                ),
                                path: Some(apath),
                                subgraphs: f.subgraphs.iter().cloned().collect(),
                                location: find_field_location(subgraphs, &ct.name, Some(fname)),
                            });
                        } else if options.strip_inaccessible
                            && !ct.inaccessible
                            && !f.inaccessible
                            && !arg.inaccessible
                            && type_inaccessible.contains(arg_tname)
                        {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "REFERENCED_INACCESSIBLE",
                                message: format!(
                                    "Accessible argument \"{apath}\" references @inaccessible type \"{arg_tname}\"."
                                ),
                                path: Some(apath),
                                subgraphs: f.subgraphs.iter().cloned().collect(),
                                location: find_field_location(subgraphs, &ct.name, Some(fname)),
                            });
                        }
                    }
                }
            }
            ComposedTypeBody::Union { members } => {
                for m in members {
                    match composed_types.get(m) {
                        None => {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "UNKNOWN_TYPE_REFERENCE",
                                message: format!(
                                    "Union \"{}\" references unknown member type \"{m}\".",
                                    ct.name
                                ),
                                path: Some(ct.name.clone()),
                                subgraphs: sub_vec.clone(),
                                location: find_field_location(subgraphs, &ct.name, None),
                            });
                        }
                        Some(mct) if mct.kind != SubTypeKind::Object => {
                            diagnostics.push(CompositionDiagnostic {
                                severity: CompositionSeverity::Error,
                                code: "INVALID_UNION_MEMBER",
                                message: format!(
                                    "Union \"{}\" can only include object types, but \"{m}\" is a {}.",
                                    ct.name,
                                    mct.kind.as_str()
                                ),
                                path: Some(ct.name.clone()),
                                subgraphs: sub_vec.clone(),
                                location: find_field_location(subgraphs, &ct.name, None),
                            });
                        }
                        _ => {}
                    }
                }
            }
            ComposedTypeBody::InputObject { fields, .. } => {
                for (fname, iv) in fields {
                    let fpath = format!("{}.{fname}", ct.name);
                    let tname = iv.ty.named();
                    if !type_exists(tname, composed_types) {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "UNKNOWN_TYPE_REFERENCE",
                            message: format!(
                                "Input field \"{fpath}\" references unknown type \"{tname}\"."
                            ),
                            path: Some(fpath),
                            subgraphs: sub_vec.clone(),
                            location: find_field_location(subgraphs, &ct.name, Some(fname)),
                        });
                    } else if options.strip_inaccessible
                        && !ct.inaccessible
                        && !iv.inaccessible
                        && type_inaccessible.contains(tname)
                    {
                        diagnostics.push(CompositionDiagnostic {
                            severity: CompositionSeverity::Error,
                            code: "REFERENCED_INACCESSIBLE",
                            message: format!(
                                "Accessible input field \"{fpath}\" references @inaccessible type \"{tname}\"."
                            ),
                            path: Some(fpath),
                            subgraphs: sub_vec.clone(),
                            location: find_field_location(subgraphs, &ct.name, Some(fname)),
                        });
                    }
                }
            }
            ComposedTypeBody::Scalar | ComposedTypeBody::Enum { .. } => {}
        }
    }
}

fn is_covariant_subtype(
    sub_ty: &Type,
    super_ty: &Type,
    composed_types: &BTreeMap<String, ComposedType>,
) -> bool {
    match (sub_ty, super_ty) {
        (Type::NonNull(sub_inner), Type::NonNull(sup_inner)) => {
            is_covariant_subtype(sub_inner, sup_inner, composed_types)
        }
        (Type::NonNull(sub_inner), sup) => is_covariant_subtype(sub_inner, sup, composed_types),
        (_, Type::NonNull(_)) => false,
        (Type::List(sub_inner), Type::List(sup_inner)) => {
            is_covariant_subtype(sub_inner, sup_inner, composed_types)
        }
        (Type::Named(a), Type::Named(b)) => {
            if a == b {
                return true;
            }
            if let Some(sup) = composed_types.get(b) {
                match &sup.body {
                    ComposedTypeBody::Union { members } => return members.contains(a),
                    ComposedTypeBody::ObjectOrInterface { .. }
                        if sup.kind == SubTypeKind::Interface =>
                    {
                        if let Some(sub) = composed_types.get(a) {
                            if let ComposedTypeBody::ObjectOrInterface { interfaces, .. } =
                                &sub.body
                            {
                                return interfaces.contains(b);
                            }
                        }
                    }
                    _ => {}
                }
            }
            false
        }
        _ => false,
    }
}

fn merge_custom_directive_defs(
    subgraphs: &[ParsedSubgraph],
    options: &ComposeOptions,
) -> Vec<DirectiveDefinition> {
    let mut map: BTreeMap<String, DirectiveDefinition> = BTreeMap::new();
    for sg in subgraphs {
        for (name, def) in &sg.directive_defs {
            if STANDARD_GRAPHQL_DIRECTIVES.contains(&name.as_str()) {
                continue;
            }
            if options.strip_federation_directives && sg.resolver.is_federation_directive(name) {
                continue;
            }
            map.entry(name.clone()).or_insert_with(|| {
                let mut cloned = def.clone();
                cloned
                    .arguments
                    .sort_by(|a, b| natural_compare(&a.name, &b.name));
                cloned.locations.sort_by(|a, b| natural_compare(a, b));
                cloned
            });
        }
    }
    let mut out: Vec<DirectiveDefinition> = map.into_values().collect();
    out.sort_by(|a, b| natural_compare(&a.name, &b.name));
    out
}

fn build_public_api_document(
    composed_types: &BTreeMap<String, ComposedType>,
    directive_defs: &[DirectiveDefinition],
    query_root: Option<&str>,
    mutation_root: Option<&str>,
    subscription_root: Option<&str>,
    options: &ComposeOptions,
) -> (Document, usize) {
    let mut definitions: Vec<Definition> = Vec::new();

    let is_default_roots = query_root.is_none_or(|q| q == "Query")
        && mutation_root.is_none_or(|m| m == "Mutation")
        && subscription_root.is_none_or(|s| s == "Subscription");
    if !is_default_roots {
        let mut ops = Vec::new();
        if let Some(q) = query_root {
            ops.push((OperationKind::Query, q.to_string()));
        }
        if let Some(m) = mutation_root {
            ops.push((OperationKind::Mutation, m.to_string()));
        }
        if let Some(s) = subscription_root {
            ops.push((OperationKind::Subscription, s.to_string()));
        }
        if !ops.is_empty() {
            definitions.push(Definition::Schema(SchemaDefinition {
                description: None,
                directives: Vec::new(),
                operation_types: ops,
                span: Span::default(),
            }));
        }
    }

    for d in directive_defs {
        definitions.push(Definition::Directive(d.clone()));
    }

    let mut ordered_types: Vec<&ComposedType> = composed_types
        .values()
        .filter(|ct| !(options.strip_inaccessible && ct.inaccessible))
        .collect();
    ordered_types.sort_by(|a, b| natural_compare(&a.name, &b.name));
    let visible_count = ordered_types.len();

    for ct in ordered_types {
        let td = match &ct.body {
            ComposedTypeBody::Scalar => TypeDefinition::Scalar(ScalarTypeDefinition {
                description: ct.description.clone(),
                name: ct.name.clone(),
                directives: ct.directives.clone(),
                span: Span::default(),
            }),
            ComposedTypeBody::ObjectOrInterface { interfaces, fields } => {
                let mut visible_ifaces: Vec<String> = interfaces
                    .iter()
                    .filter(|i| {
                        !(options.strip_inaccessible
                            && composed_types.get(*i).is_some_and(|x| x.inaccessible))
                    })
                    .cloned()
                    .collect();
                visible_ifaces.sort_by(|a, b| natural_compare(a, b));

                let mut visible_fields: Vec<FieldDefinition> = fields
                    .values()
                    .filter(|f| !(options.strip_inaccessible && f.inaccessible))
                    .map(|f| {
                        let mut args: Vec<InputValueDefinition> = f
                            .args
                            .values()
                            .filter(|a| !(options.strip_inaccessible && a.inaccessible))
                            .map(to_ast_input_value)
                            .collect();
                        args.sort_by(|a, b| natural_compare(&a.name, &b.name));
                        FieldDefinition {
                            description: f.description.clone(),
                            name: f.name.clone(),
                            arguments: args,
                            ty: f.ty.clone(),
                            directives: f.directives.clone(),
                            span: Span::default(),
                            type_span: Span::default(),
                        }
                    })
                    .collect();
                visible_fields.sort_by(|a, b| natural_compare(&a.name, &b.name));

                let obj = ObjectTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    interfaces: visible_ifaces,
                    directives: ct.directives.clone(),
                    fields: visible_fields,
                    span: Span::default(),
                };
                if ct.kind == SubTypeKind::Interface {
                    TypeDefinition::Interface(obj)
                } else {
                    TypeDefinition::Object(obj)
                }
            }
            ComposedTypeBody::Union { members } => {
                let mut visible_members: Vec<String> = members
                    .iter()
                    .filter(|m| {
                        !(options.strip_inaccessible
                            && composed_types.get(*m).is_some_and(|x| x.inaccessible))
                    })
                    .cloned()
                    .collect();
                visible_members.sort_by(|a, b| natural_compare(a, b));
                TypeDefinition::Union(UnionTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    directives: ct.directives.clone(),
                    members: visible_members,
                    span: Span::default(),
                })
            }
            ComposedTypeBody::Enum { values } => {
                let mut visible_values: Vec<EnumValueDefinition> = values
                    .values()
                    .filter(|v| !(options.strip_inaccessible && v.inaccessible))
                    .map(|v| EnumValueDefinition {
                        description: v.description.clone(),
                        name: v.name.clone(),
                        directives: v.directives.clone(),
                        span: Span::default(),
                    })
                    .collect();
                visible_values.sort_by(|a, b| natural_compare(&a.name, &b.name));
                TypeDefinition::Enum(EnumTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    directives: ct.directives.clone(),
                    values: visible_values,
                    span: Span::default(),
                })
            }
            ComposedTypeBody::InputObject { fields, one_of } => {
                let mut dirs = ct.directives.clone();
                if *one_of && !dirs.iter().any(|d| d.name == "oneOf") {
                    dirs.push(Directive {
                        name: "oneOf".to_string(),
                        arguments: Vec::new(),
                    });
                }
                let mut visible_fields: Vec<InputValueDefinition> = fields
                    .values()
                    .filter(|f| !(options.strip_inaccessible && f.inaccessible))
                    .map(to_ast_input_value)
                    .collect();
                visible_fields.sort_by(|a, b| natural_compare(&a.name, &b.name));
                TypeDefinition::InputObject(InputObjectTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    directives: dirs,
                    fields: visible_fields,
                    span: Span::default(),
                })
            }
        };
        definitions.push(Definition::Type(td));
    }

    (Document { definitions }, visible_count)
}

fn to_ast_input_value(iv: &ComposedInputValue) -> InputValueDefinition {
    InputValueDefinition {
        description: iv.description.clone(),
        name: iv.name.clone(),
        ty: iv.ty.clone(),
        default_value: iv.default_value.clone(),
        directives: iv.directives.clone(),
        span: Span::default(),
        type_span: Span::default(),
    }
}

fn subgraph_enum_ident(name: &str) -> String {
    let mut out = String::with_capacity(name.len());
    for ch in name.chars() {
        if ch.is_ascii_alphanumeric() {
            out.push(ch.to_ascii_uppercase());
        } else {
            out.push('_');
        }
    }
    if out.is_empty() || out.chars().next().is_some_and(|c| c.is_ascii_digit()) {
        out.insert_str(0, "SUBGRAPH_");
    }
    out
}

fn build_supergraph_sdl(
    subgraphs: &[ParsedSubgraph],
    composed_types: &BTreeMap<String, ComposedType>,
    directive_defs: &[DirectiveDefinition],
    query_root: Option<&str>,
    mutation_root: Option<&str>,
    subscription_root: Option<&str>,
) -> String {
    let mut definitions: Vec<Definition> = Vec::new();
    let mut ops = Vec::new();
    if let Some(q) = query_root {
        ops.push((OperationKind::Query, q.to_string()));
    }
    if let Some(m) = mutation_root {
        ops.push((OperationKind::Mutation, m.to_string()));
    }
    if let Some(s) = subscription_root {
        ops.push((OperationKind::Subscription, s.to_string()));
    }

    definitions.push(Definition::Schema(SchemaDefinition {
        description: None,
        directives: vec![
            Directive {
                name: "link".to_string(),
                arguments: vec![Argument {
                    name: "url".to_string(),
                    value: Value::String {
                        value: "https://specs.apollo.dev/link/v1.0".to_string(),
                        block: false,
                    },
                    span: Span::default(),
                }],
            },
            Directive {
                name: "link".to_string(),
                arguments: vec![
                    Argument {
                        name: "url".to_string(),
                        value: Value::String {
                            value: "https://specs.apollo.dev/join/v0.3".to_string(),
                            block: false,
                        },
                        span: Span::default(),
                    },
                    Argument {
                        name: "for".to_string(),
                        value: Value::Enum("EXECUTION".to_string()),
                        span: Span::default(),
                    },
                ],
            },
        ],
        operation_types: ops,
        span: Span::default(),
    }));

    // Emit `enum join__Graph`
    let graph_values: Vec<EnumValueDefinition> = subgraphs
        .iter()
        .map(|sg| EnumValueDefinition {
            description: None,
            name: subgraph_enum_ident(&sg.name),
            directives: vec![Directive {
                name: "join__graph".to_string(),
                arguments: vec![
                    Argument {
                        name: "name".to_string(),
                        value: Value::String {
                            value: sg.name.clone(),
                            block: false,
                        },
                        span: Span::default(),
                    },
                    Argument {
                        name: "url".to_string(),
                        value: Value::String {
                            value: format!("https://{}.subgraph.local/graphql", sg.name),
                            block: false,
                        },
                        span: Span::default(),
                    },
                ],
            }],
            span: Span::default(),
        })
        .collect();
    definitions.push(Definition::Type(TypeDefinition::Enum(EnumTypeDefinition {
        description: None,
        name: "join__Graph".to_string(),
        directives: Vec::new(),
        values: graph_values,
        span: Span::default(),
    })));

    for d in directive_defs {
        definitions.push(Definition::Directive(d.clone()));
    }

    let mut ordered_types: Vec<&ComposedType> = composed_types.values().collect();
    ordered_types.sort_by(|a, b| natural_compare(&a.name, &b.name));

    for ct in ordered_types {
        let mut type_dirs = ct.directives.clone();
        if ct.inaccessible {
            type_dirs.push(Directive {
                name: "inaccessible".to_string(),
                arguments: Vec::new(),
            });
        }
        // Attach `@join__type` per defining subgraph (and key if entity)
        for sg_name in &ct.subgraphs {
            let graph_enum = subgraph_enum_ident(sg_name);
            let sg_keys: Vec<(String, bool)> = subgraphs
                .iter()
                .find(|s| s.name == *sg_name)
                .and_then(|s| s.types.get(&ct.name))
                .map(|st| {
                    st.keys
                        .iter()
                        .map(|k| (normalize_field_set(&k.fields), k.resolvable))
                        .collect()
                })
                .unwrap_or_default();
            if sg_keys.is_empty() {
                type_dirs.push(Directive {
                    name: "join__type".to_string(),
                    arguments: vec![Argument {
                        name: "graph".to_string(),
                        value: Value::Enum(graph_enum),
                        span: Span::default(),
                    }],
                });
            } else {
                for (key_str, resolvable) in sg_keys {
                    let mut args = vec![
                        Argument {
                            name: "graph".to_string(),
                            value: Value::Enum(graph_enum.clone()),
                            span: Span::default(),
                        },
                        Argument {
                            name: "key".to_string(),
                            value: Value::String {
                                value: key_str,
                                block: false,
                            },
                            span: Span::default(),
                        },
                    ];
                    if !resolvable {
                        args.push(Argument {
                            name: "resolvable".to_string(),
                            value: Value::Boolean(false),
                            span: Span::default(),
                        });
                    }
                    type_dirs.push(Directive {
                        name: "join__type".to_string(),
                        arguments: args,
                    });
                }
            }
        }

        let td = match &ct.body {
            ComposedTypeBody::Scalar => TypeDefinition::Scalar(ScalarTypeDefinition {
                description: ct.description.clone(),
                name: ct.name.clone(),
                directives: type_dirs,
                span: Span::default(),
            }),
            ComposedTypeBody::ObjectOrInterface { interfaces, fields } => {
                let mut iface_vec: Vec<String> = interfaces.iter().cloned().collect();
                iface_vec.sort_by(|a, b| natural_compare(a, b));

                let mut field_defs: Vec<FieldDefinition> = fields
                    .values()
                    .map(|f| {
                        let mut fdirs = f.directives.clone();
                        if f.inaccessible {
                            fdirs.push(Directive {
                                name: "inaccessible".to_string(),
                                arguments: Vec::new(),
                            });
                        }
                        for owner in &f.owners {
                            let mut jargs = vec![Argument {
                                name: "graph".to_string(),
                                value: Value::Enum(subgraph_enum_ident(owner)),
                                span: Span::default(),
                            }];
                            if let Some(sub_f) = subgraphs
                                .iter()
                                .find(|s| s.name == *owner)
                                .and_then(|s| s.types.get(&ct.name))
                                .and_then(|st| st.fields.get(&f.name))
                            {
                                if let Some((req, _)) = &sub_f.requires {
                                    jargs.push(Argument {
                                        name: "requires".to_string(),
                                        value: Value::String {
                                            value: normalize_field_set(req),
                                            block: false,
                                        },
                                        span: Span::default(),
                                    });
                                }
                                if let Some((prov, _)) = &sub_f.provides {
                                    jargs.push(Argument {
                                        name: "provides".to_string(),
                                        value: Value::String {
                                            value: normalize_field_set(prov),
                                            block: false,
                                        },
                                        span: Span::default(),
                                    });
                                }
                                if let Some((ov, _)) = &sub_f.override_from {
                                    jargs.push(Argument {
                                        name: "override".to_string(),
                                        value: Value::String {
                                            value: ov.clone(),
                                            block: false,
                                        },
                                        span: Span::default(),
                                    });
                                }
                            }
                            fdirs.push(Directive {
                                name: "join__field".to_string(),
                                arguments: jargs,
                            });
                        }

                        let mut args: Vec<InputValueDefinition> = f
                            .args
                            .values()
                            .map(|a| {
                                let mut iv = to_ast_input_value(a);
                                if a.inaccessible {
                                    iv.directives.push(Directive {
                                        name: "inaccessible".to_string(),
                                        arguments: Vec::new(),
                                    });
                                }
                                iv
                            })
                            .collect();
                        args.sort_by(|a, b| natural_compare(&a.name, &b.name));
                        FieldDefinition {
                            description: f.description.clone(),
                            name: f.name.clone(),
                            arguments: args,
                            ty: f.ty.clone(),
                            directives: fdirs,
                            span: Span::default(),
                            type_span: Span::default(),
                        }
                    })
                    .collect();
                field_defs.sort_by(|a, b| natural_compare(&a.name, &b.name));

                let obj = ObjectTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    interfaces: iface_vec,
                    directives: type_dirs,
                    fields: field_defs,
                    span: Span::default(),
                };
                if ct.kind == SubTypeKind::Interface {
                    TypeDefinition::Interface(obj)
                } else {
                    TypeDefinition::Object(obj)
                }
            }
            ComposedTypeBody::Union { members } => {
                let mut mvec: Vec<String> = members.iter().cloned().collect();
                mvec.sort_by(|a, b| natural_compare(a, b));
                TypeDefinition::Union(UnionTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    directives: type_dirs,
                    members: mvec,
                    span: Span::default(),
                })
            }
            ComposedTypeBody::Enum { values } => {
                let mut vdefs: Vec<EnumValueDefinition> = values
                    .values()
                    .map(|v| {
                        let mut vdirs = v.directives.clone();
                        if v.inaccessible {
                            vdirs.push(Directive {
                                name: "inaccessible".to_string(),
                                arguments: Vec::new(),
                            });
                        }
                        EnumValueDefinition {
                            description: v.description.clone(),
                            name: v.name.clone(),
                            directives: vdirs,
                            span: Span::default(),
                        }
                    })
                    .collect();
                vdefs.sort_by(|a, b| natural_compare(&a.name, &b.name));
                TypeDefinition::Enum(EnumTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    directives: type_dirs,
                    values: vdefs,
                    span: Span::default(),
                })
            }
            ComposedTypeBody::InputObject { fields, one_of } => {
                if *one_of && !type_dirs.iter().any(|d| d.name == "oneOf") {
                    type_dirs.push(Directive {
                        name: "oneOf".to_string(),
                        arguments: Vec::new(),
                    });
                }
                let mut fdefs: Vec<InputValueDefinition> = fields
                    .values()
                    .map(|f| {
                        let mut iv = to_ast_input_value(f);
                        if f.inaccessible {
                            iv.directives.push(Directive {
                                name: "inaccessible".to_string(),
                                arguments: Vec::new(),
                            });
                        }
                        iv
                    })
                    .collect();
                fdefs.sort_by(|a, b| natural_compare(&a.name, &b.name));
                TypeDefinition::InputObject(InputObjectTypeDefinition {
                    description: ct.description.clone(),
                    name: ct.name.clone(),
                    directives: type_dirs,
                    fields: fdefs,
                    span: Span::default(),
                })
            }
        };
        definitions.push(Definition::Type(td));
    }

    format_document(&Document { definitions })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn composes_multi_subgraph_federation_v2_and_strips_inaccessible() {
        let users = SubgraphInput::new(
            "users",
            "subgraphs/users.graphql",
            r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.3", import: ["@key", "@shareable", "@inaccessible"])

type User @key(fields: "id") {
  id: ID!
  email: String!
  displayName: String! @shareable
  internalRiskScore: Int! @inaccessible
}

type InternalAuditLog @inaccessible {
  id: ID!
  note: String!
}

type Query {
  user(id: ID!): User
  _service: _Service!
}
"#,
        );
        let products = SubgraphInput::new(
            "products",
            "subgraphs/products.graphql",
            r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.3", import: ["@key", "@shareable", "@override"])

type Product @key(fields: "sku") {
  sku: String!
  title: String! @shareable
  weightGrams: Int!
  legacyPriceCents: Int!
}

type Query {
  product(sku: String!): Product
}
"#,
        );
        let pricing = SubgraphInput::new(
            "pricing",
            "subgraphs/pricing.graphql",
            r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.3", import: ["@key", "@external", "@requires", "@override", "@shareable"])

type Product @key(fields: "sku") {
  sku: String!
  title: String! @shareable
  weightGrams: Int! @external
  legacyPriceCents: Int! @override(from: "products")
  shippingEstimateCents: Int! @requires(fields: "weightGrams")
}
"#,
        );
        let reviews = SubgraphInput::new(
            "reviews",
            "subgraphs/reviews.graphql",
            r#"
extend schema @link(url: "https://specs.apollo.dev/federation/v2.3", import: ["@key", "@shareable", "@provides"])

type User @key(fields: "id") {
  id: ID!
  displayName: String! @shareable
  reviews: [Review!]!
}

type Product @key(fields: "sku") {
  sku: String!
  title: String! @shareable
  reviews: [Review!]!
}

type Review @key(fields: "id") {
  id: ID!
  rating: Int!
  author: User! @provides(fields: "displayName")
  product: Product! @provides(fields: "title")
}

type Query {
  recentReviews(limit: Int = 10): [Review!]!
}
"#,
        );

        let report = compose_subgraphs(
            &[users, products, pricing, reviews],
            &ComposeOptions::default(),
        );
        assert!(
            report.ok,
            "expected clean composition, got diagnostics: {:?}",
            report.diagnostics
        );
        assert_eq!(report.summary.subgraphs, 4);
        assert_eq!(report.summary.entities, 3);
        assert_eq!(report.summary.inaccessible_stripped, 2);

        let api_sdl = report.api_sdl.as_deref().expect("api_sdl present");
        assert!(api_sdl.contains("type Product"));
        assert!(api_sdl.contains("shippingEstimateCents: Int!"));
        assert!(api_sdl.contains("legacyPriceCents: Int!"));
        assert!(api_sdl.contains("recentReviews(limit: Int = 10): [Review!]!"));
        assert!(!api_sdl.contains("internalRiskScore"));
        assert!(!api_sdl.contains("InternalAuditLog"));
        assert!(!api_sdl.contains("_service"));
        assert!(!api_sdl.contains("@key"));

        let schema = report
            .build_schema()
            .expect("composed schema builds cleanly");
        assert!(schema.field("Product", "shippingEstimateCents").is_some());
        assert!(schema.field("User", "internalRiskScore").is_none());

        let supergraph = report
            .supergraph_sdl
            .as_deref()
            .expect("supergraph_sdl present");
        assert!(supergraph.contains("enum join__Graph"));
        assert!(supergraph.contains("@join__type(graph: PRODUCTS, key: \"sku\")"));
        assert!(supergraph.contains("override: \"products\""));
        assert!(supergraph.contains("requires: \"weightGrams\""));
    }

    #[test]
    fn detects_non_shareable_field_ownership_conflict() {
        let a = SubgraphInput::new(
            "catalog",
            "catalog.graphql",
            r#"
type Product @key(fields: "sku") {
  sku: String!
  name: String!
}
"#,
        );
        let b = SubgraphInput::new(
            "search",
            "search.graphql",
            r#"
type Product @key(fields: "sku") {
  sku: String!
  name: String! @shareable
}
"#,
        );
        let report = compose_subgraphs(&[a, b], &ComposeOptions::default());
        assert!(!report.ok);
        assert!(report
            .diagnostics
            .iter()
            .any(|d| d.code == "NON_SHAREABLE_FIELD_CONFLICT"
                && d.path.as_deref() == Some("Product.name")));
    }

    #[test]
    fn detects_incompatible_return_type_and_nullability() {
        let a = SubgraphInput::new(
            "a",
            "a.graphql",
            r#"
type Product @key(fields: "sku") {
  sku: String!
  title: String! @shareable
  price: Float! @shareable
}
"#,
        );
        let b = SubgraphInput::new(
            "b",
            "b.graphql",
            r#"
type Product @key(fields: "sku") {
  sku: String!
  title: String @shareable
  price: Int! @shareable
}
"#,
        );
        let report = compose_subgraphs(&[a, b], &ComposeOptions::default());
        assert!(!report.ok);
        let mismatches: Vec<&CompositionDiagnostic> = report
            .diagnostics
            .iter()
            .filter(|d| d.code == "FIELD_TYPE_MISMATCH")
            .collect();
        assert_eq!(mismatches.len(), 2);
        assert!(mismatches
            .iter()
            .any(|d| d.message.contains("incompatible nullability")));
        assert!(mismatches
            .iter()
            .any(|d| d.message.contains("incompatible named types")));
    }

    #[test]
    fn detects_external_requires_provides_override_and_inaccessible_errors() {
        let a = SubgraphInput::new(
            "a",
            "a.graphql",
            r#"
type Secret @inaccessible {
  token: String!
}

type Item @key(fields: "id") {
  id: ID!
  ghost: String! @external
  computed: String! @requires(fields: "missingField")
  leaked: Secret
  migrated: String! @override(from: "nonexistent")
}

type Wrapper {
  item: Item @provides(fields: "noSuchField")
}
"#,
        );
        let report = compose_subgraphs(&[a], &ComposeOptions::default());
        assert!(!report.ok);
        let codes: BTreeSet<&str> = report.diagnostics.iter().map(|d| d.code).collect();
        assert!(codes.contains("EXTERNAL_MISSING_ON_BASE"), "{codes:?}");
        assert!(codes.contains("REQUIRES_UNKNOWN_FIELD"), "{codes:?}");
        assert!(codes.contains("PROVIDES_UNKNOWN_FIELD"), "{codes:?}");
        assert!(codes.contains("OVERRIDE_UNKNOWN_SUBGRAPH"), "{codes:?}");
        assert!(codes.contains("REFERENCED_INACCESSIBLE"), "{codes:?}");
    }
}
