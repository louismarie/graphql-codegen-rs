//! Relay-style executable document optimizer backing `flattenGeneratedTypes` and
//! `flattenGeneratedTypesIncludeFragments` (clean-room Rust port of
//! `@graphql-tools/relay-operation-optimizer` / `@ardatan/relay-compiler` transforms:
//! `ApplyFragmentArgumentTransform`, `InlineFragmentsTransform`, `FlattenTransform`, and
//! `SkipRedundantNodesTransform`).
//!
//! Zero `unsafe` code, zero `.unwrap()`/`.expect()`, depth-bounded against cyclic fragments.

use crate::ast::{
    print_directive, Definition, Directive, Document, Field, FragmentDefinition, InlineFragment,
    OperationDefinition, Selection, SelectionSet, Value,
};
use crate::parser::MAX_DEPTH;
use crate::schema::Schema;
use crate::CodegenError;
use std::collections::{BTreeMap, HashMap, HashSet};

/// Optimizes executable documents identically to `@graphql-codegen/visitor-plugin-common`'s
/// `optimizeOperations(schema, documents, { includeFragments })`.
pub fn optimize_documents(
    schema: &Schema,
    documents: &[Document],
    include_fragments: bool,
) -> Result<Vec<Document>, CodegenError> {
    let mut fragments_by_name: HashMap<&str, &FragmentDefinition> = HashMap::new();
    let mut operations: Vec<&OperationDefinition> = Vec::new();
    for doc in documents {
        for def in &doc.definitions {
            match def {
                Definition::Fragment(f) => {
                    fragments_by_name.entry(f.name.as_str()).or_insert(f);
                }
                Definition::Operation(op) => operations.push(op),
                _ => {}
            }
        }
    }

    // 1. Collect referenced fragments in pre-order DFS encounter order from operations
    //    (matching `ApplyFragmentArgumentTransform`: unreferenced fragments are excluded).
    let mut referenced_order: Vec<String> = Vec::new();
    let mut referenced_set: HashSet<String> = HashSet::new();
    let mut resolved_ops: Vec<OperationDefinition> = Vec::with_capacity(operations.len());
    for op in &operations {
        let mut op_copy = (*op).clone();
        op_copy.selection_set = prune_static_conditions_and_collect_refs(
            &op.selection_set,
            &fragments_by_name,
            &mut referenced_set,
            &mut referenced_order,
            0,
        )?;
        resolved_ops.push(op_copy);
    }

    let mut out_docs: Vec<Document> = Vec::new();

    // 2. When `include_fragments` is enabled, emit flattened + deduplicated fragments first
    //    (in pre-order DFS encounter order, without inlining fragment spreads).
    if include_fragments {
        for frag_name in &referenced_order {
            if let Some(frag) = fragments_by_name.get(frag_name.as_str()) {
                let mut f_copy = (*frag).clone();
                f_copy.selection_set = prune_static_conditions(&frag.selection_set, 0)?;
                f_copy.selection_set = flatten_selection_set(
                    schema,
                    &f_copy.selection_set,
                    &f_copy.type_condition,
                    0,
                )?;
                let mut seen = SeenTree::default();
                f_copy.selection_set =
                    skip_redundant_selection_set(&f_copy.selection_set, &mut seen, 0)?;
                if !f_copy.selection_set.selections.is_empty() {
                    out_docs.push(Document {
                        definitions: vec![Definition::Fragment(f_copy)],
                    });
                }
            }
        }
    }

    // 3. Emit operations with all fragment spreads inlined, flattened, and redundant nodes skipped.
    for mut op in resolved_ops {
        let root_type = schema
            .root_type(op.kind)
            .ok_or_else(|| {
                CodegenError::Validation(format!(
                    "Schema is not configured for {} operations.",
                    op.kind.as_str()
                ))
            })?
            .to_string();
        let mut inline_budget = MAX_INLINE_SELECTIONS;
        op.selection_set =
            inline_fragment_spreads(&op.selection_set, &fragments_by_name, 0, &mut inline_budget)?;
        op.selection_set = flatten_selection_set(schema, &op.selection_set, &root_type, 0)?;
        let mut seen = SeenTree::default();
        op.selection_set = skip_redundant_selection_set(&op.selection_set, &mut seen, 0)?;
        if !op.selection_set.selections.is_empty() {
            out_docs.push(Document {
                definitions: vec![Definition::Operation(op)],
            });
        }
    }

    Ok(out_docs)
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum StaticCond {
    Keep,
    Drop,
}

fn eval_static_directives(directives: &[Directive]) -> (StaticCond, Vec<Directive>) {
    let mut kept = Vec::with_capacity(directives.len());
    for d in directives {
        if d.name == "include" {
            if let Some(arg) = d.arguments.iter().find(|a| a.name == "if") {
                if let Value::Boolean(b) = arg.value {
                    if !b {
                        return (StaticCond::Drop, Vec::new());
                    }
                    continue;
                }
            }
        } else if d.name == "skip" {
            if let Some(arg) = d.arguments.iter().find(|a| a.name == "if") {
                if let Value::Boolean(b) = arg.value {
                    if b {
                        return (StaticCond::Drop, Vec::new());
                    }
                    continue;
                }
            }
        }
        kept.push(d.clone());
    }
    (StaticCond::Keep, kept)
}

fn prune_static_conditions(set: &SelectionSet, depth: usize) -> Result<SelectionSet, CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(
            "document optimization exceeded maximum nesting depth".into(),
        ));
    }
    let mut selections = Vec::with_capacity(set.selections.len());
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                let (cond, dirs) = eval_static_directives(&f.directives);
                if cond == StaticCond::Drop {
                    continue;
                }
                let sub = match &f.selection_set {
                    Some(s) => {
                        let pruned = prune_static_conditions(s, depth + 1)?;
                        if pruned.selections.is_empty() {
                            continue;
                        }
                        Some(pruned)
                    }
                    None => None,
                };
                let mut f2 = f.clone();
                f2.directives = dirs;
                f2.selection_set = sub;
                selections.push(Selection::Field(f2));
            }
            Selection::FragmentSpread(s) => {
                let (cond, dirs) = eval_static_directives(&s.directives);
                if cond == StaticCond::Drop {
                    continue;
                }
                let mut s2 = s.clone();
                s2.directives = dirs;
                selections.push(Selection::FragmentSpread(s2));
            }
            Selection::InlineFragment(i) => {
                let (cond, dirs) = eval_static_directives(&i.directives);
                if cond == StaticCond::Drop {
                    continue;
                }
                let pruned = prune_static_conditions(&i.selection_set, depth + 1)?;
                if pruned.selections.is_empty() {
                    continue;
                }
                let mut i2 = i.clone();
                i2.directives = dirs;
                i2.selection_set = pruned;
                selections.push(Selection::InlineFragment(i2));
            }
        }
    }
    Ok(SelectionSet { selections })
}

fn prune_static_conditions_and_collect_refs(
    set: &SelectionSet,
    fragments: &HashMap<&str, &FragmentDefinition>,
    seen: &mut HashSet<String>,
    order: &mut Vec<String>,
    depth: usize,
) -> Result<SelectionSet, CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(
            "document optimization exceeded maximum nesting depth".into(),
        ));
    }
    let mut selections = Vec::with_capacity(set.selections.len());
    for sel in &set.selections {
        match sel {
            Selection::Field(f) => {
                let (cond, dirs) = eval_static_directives(&f.directives);
                if cond == StaticCond::Drop {
                    continue;
                }
                let sub = match &f.selection_set {
                    Some(s) => {
                        let pruned = prune_static_conditions_and_collect_refs(
                            s,
                            fragments,
                            seen,
                            order,
                            depth + 1,
                        )?;
                        if pruned.selections.is_empty() {
                            continue;
                        }
                        Some(pruned)
                    }
                    None => None,
                };
                let mut f2 = f.clone();
                f2.directives = dirs;
                f2.selection_set = sub;
                selections.push(Selection::Field(f2));
            }
            Selection::FragmentSpread(s) => {
                let (cond, dirs) = eval_static_directives(&s.directives);
                if cond == StaticCond::Drop {
                    continue;
                }
                if seen.insert(s.name.clone()) {
                    order.push(s.name.clone());
                    if let Some(frag) = fragments.get(s.name.as_str()) {
                        let _ = prune_static_conditions_and_collect_refs(
                            &frag.selection_set,
                            fragments,
                            seen,
                            order,
                            depth + 1,
                        )?;
                    }
                }
                let mut s2 = s.clone();
                s2.directives = dirs;
                selections.push(Selection::FragmentSpread(s2));
            }
            Selection::InlineFragment(i) => {
                let (cond, dirs) = eval_static_directives(&i.directives);
                if cond == StaticCond::Drop {
                    continue;
                }
                let pruned = prune_static_conditions_and_collect_refs(
                    &i.selection_set,
                    fragments,
                    seen,
                    order,
                    depth + 1,
                )?;
                if pruned.selections.is_empty() {
                    continue;
                }
                let mut i2 = i.clone();
                i2.directives = dirs;
                i2.selection_set = pruned;
                selections.push(Selection::InlineFragment(i2));
            }
        }
    }
    Ok(SelectionSet { selections })
}

const MAX_INLINE_SELECTIONS: usize = 50_000;

fn inline_fragment_spreads(
    set: &SelectionSet,
    fragments: &HashMap<&str, &FragmentDefinition>,
    depth: usize,
    budget: &mut usize,
) -> Result<SelectionSet, CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(
            "fragment inlining exceeded maximum nesting depth".into(),
        ));
    }
    let mut selections = Vec::with_capacity(set.selections.len());
    for sel in &set.selections {
        if *budget == 0 {
            return Err(CodegenError::Limit(
                "fragment inlining exceeded maximum selection work budget".into(),
            ));
        }
        *budget -= 1;
        match sel {
            Selection::Field(f) => {
                let mut f2 = f.clone();
                if let Some(sub) = &f.selection_set {
                    f2.selection_set =
                        Some(inline_fragment_spreads(sub, fragments, depth + 1, budget)?);
                }
                selections.push(Selection::Field(f2));
            }
            Selection::InlineFragment(i) => {
                let mut i2 = i.clone();
                i2.selection_set =
                    inline_fragment_spreads(&i.selection_set, fragments, depth + 1, budget)?;
                selections.push(Selection::InlineFragment(i2));
            }
            Selection::FragmentSpread(s) => {
                if let Some(frag) = fragments.get(s.name.as_str()) {
                    let pruned = prune_static_conditions(&frag.selection_set, depth + 1)?;
                    let inlined = inline_fragment_spreads(&pruned, fragments, depth + 1, budget)?;
                    selections.push(Selection::InlineFragment(InlineFragment {
                        type_condition: Some(frag.type_condition.clone()),
                        directives: s.directives.clone(),
                        selection_set: inlined,
                        span: s.span,
                        type_condition_span: frag.type_condition_span,
                    }));
                } else {
                    selections.push(Selection::FragmentSpread(s.clone()));
                }
            }
        }
    }
    Ok(SelectionSet { selections })
}

fn format_directives_key(directives: &[Directive]) -> String {
    let mut out = String::new();
    for d in directives {
        out.push(' ');
        out.push_str(&print_directive(d));
    }
    out
}

fn selection_identifier(sel: &Selection) -> String {
    match sel {
        Selection::Field(f) => {
            let key = f.alias.as_deref().unwrap_or(&f.name);
            if f.directives.is_empty() {
                format!("Field:{key}")
            } else {
                format!("Field:{key}{}", format_directives_key(&f.directives))
            }
        }
        Selection::FragmentSpread(s) => {
            if s.directives.is_empty() {
                format!("FragmentSpread:{}", s.name)
            } else {
                format!(
                    "FragmentSpread:{}{}",
                    s.name,
                    format_directives_key(&s.directives)
                )
            }
        }
        Selection::InlineFragment(i) => {
            let tc = i.type_condition.as_deref().unwrap_or("");
            format!(
                "InlineFragment:{tc}{}",
                format_directives_key(&i.directives)
            )
        }
    }
}

fn should_flatten_inline(i: &InlineFragment, parent_type: &str) -> bool {
    if !i.directives.is_empty() {
        return false;
    }
    match i.type_condition.as_deref() {
        None => true,
        Some(tc) => tc == parent_type,
    }
}

/// Insertion-ordered map for merged selections (matching JS `Map`).
struct OrderedSelections {
    order: Vec<String>,
    map: HashMap<String, Selection>,
}

impl OrderedSelections {
    fn new() -> Self {
        Self {
            order: Vec::new(),
            map: HashMap::new(),
        }
    }

    fn insert_or_replace(&mut self, key: String, sel: Selection) {
        if !self.map.contains_key(&key) {
            self.order.push(key.clone());
        }
        self.map.insert(key, sel);
    }

    fn into_vec(mut self) -> Vec<Selection> {
        let mut out = Vec::with_capacity(self.order.len());
        for k in self.order {
            if let Some(v) = self.map.remove(&k) {
                out.push(v);
            }
        }
        out
    }
}

fn flatten_into(
    schema: &Schema,
    target: &mut OrderedSelections,
    selections: &[Selection],
    parent_type: &str,
    depth: usize,
) -> Result<(), CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(
            "selection flattening exceeded maximum nesting depth".into(),
        ));
    }
    for sel in selections {
        if let Selection::InlineFragment(i) = sel {
            if should_flatten_inline(i, parent_type) {
                flatten_into(
                    schema,
                    target,
                    &i.selection_set.selections,
                    parent_type,
                    depth + 1,
                )?;
                continue;
            }
        }
        let id = selection_identifier(sel);
        let existing = target.map.get(&id).cloned();
        match (existing, sel) {
            (None, s) => {
                target.insert_or_replace(id, s.clone());
            }
            (Some(Selection::InlineFragment(prev)), Selection::InlineFragment(curr)) => {
                let target_type = curr.type_condition.as_deref().unwrap_or(parent_type);
                let mut merged = OrderedSelections::new();
                flatten_into(
                    schema,
                    &mut merged,
                    &prev.selection_set.selections,
                    target_type,
                    depth + 1,
                )?;
                flatten_into(
                    schema,
                    &mut merged,
                    &curr.selection_set.selections,
                    target_type,
                    depth + 1,
                )?;
                let mut next = prev;
                next.selection_set = SelectionSet {
                    selections: merged.into_vec(),
                };
                target.insert_or_replace(id, Selection::InlineFragment(next));
            }
            (Some(Selection::Field(prev)), Selection::Field(curr)) => {
                if let (Some(prev_sub), Some(curr_sub)) = (&prev.selection_set, &curr.selection_set)
                {
                    let field_type = schema
                        .field(parent_type, &prev.name)
                        .map(|fd| fd.ty.named())
                        .unwrap_or(parent_type);
                    let mut merged = OrderedSelections::new();
                    flatten_into(
                        schema,
                        &mut merged,
                        &prev_sub.selections,
                        field_type,
                        depth + 1,
                    )?;
                    flatten_into(
                        schema,
                        &mut merged,
                        &curr_sub.selections,
                        field_type,
                        depth + 1,
                    )?;
                    let mut next = prev;
                    next.selection_set = Some(SelectionSet {
                        selections: merged.into_vec(),
                    });
                    target.insert_or_replace(id, Selection::Field(next));
                }
            }
            (Some(Selection::FragmentSpread(_)), Selection::FragmentSpread(_)) => {
                // Duplicate fragment spread; keep first.
            }
            _ => {}
        }
    }
    Ok(())
}

fn flatten_selection_set(
    schema: &Schema,
    set: &SelectionSet,
    parent_type: &str,
    depth: usize,
) -> Result<SelectionSet, CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(
            "selection flattening exceeded maximum nesting depth".into(),
        ));
    }
    let mut flat = OrderedSelections::new();
    flatten_into(schema, &mut flat, &set.selections, parent_type, depth)?;
    let mut out = Vec::new();
    for sel in flat.into_vec() {
        match sel {
            Selection::Field(mut f) => {
                if let Some(sub) = &f.selection_set {
                    let field_type = schema
                        .field(parent_type, &f.name)
                        .map(|fd| fd.ty.named())
                        .unwrap_or(parent_type);
                    f.selection_set =
                        Some(flatten_selection_set(schema, sub, field_type, depth + 1)?);
                }
                out.push(Selection::Field(f));
            }
            Selection::InlineFragment(mut i) => {
                let inner_type = i.type_condition.as_deref().unwrap_or(parent_type);
                i.selection_set =
                    flatten_selection_set(schema, &i.selection_set, inner_type, depth + 1)?;
                out.push(Selection::InlineFragment(i));
            }
            Selection::FragmentSpread(s) => out.push(Selection::FragmentSpread(s)),
        }
    }
    Ok(SelectionSet { selections: out })
}

#[derive(Clone, Default)]
struct SeenTree {
    children: BTreeMap<String, Option<SeenTree>>,
}

fn has_conditional_directive(directives: &[Directive]) -> bool {
    directives
        .iter()
        .any(|d| d.name == "include" || d.name == "skip")
}

fn skip_redundant_selection_set(
    set: &SelectionSet,
    seen: &mut SeenTree,
    depth: usize,
) -> Result<SelectionSet, CodegenError> {
    if depth > MAX_DEPTH {
        return Err(CodegenError::Limit(
            "redundant node pruning exceeded maximum nesting depth".into(),
        ));
    }
    // Partition unconditional fields first, then conditional fields / inline fragments / spreads
    // (matching Relay `SkipRedundantNodesTransform.sortSelections`).
    let mut unconditional_fields: Vec<&Selection> = Vec::new();
    let mut rest: Vec<&Selection> = Vec::new();
    for sel in &set.selections {
        match sel {
            Selection::Field(f) if !has_conditional_directive(&f.directives) => {
                unconditional_fields.push(sel);
            }
            _ => rest.push(sel),
        }
    }

    let mut out = Vec::with_capacity(set.selections.len());
    for sel in unconditional_fields.into_iter().chain(rest) {
        let id = selection_identifier(sel);
        match sel {
            Selection::Field(f) if !has_conditional_directive(&f.directives) => {
                if let Some(sub) = &f.selection_set {
                    let mut child_seen = seen
                        .children
                        .get(&id)
                        .and_then(|opt| opt.clone())
                        .unwrap_or_default();
                    let next_sub = skip_redundant_selection_set(sub, &mut child_seen, depth + 1)?;
                    if !next_sub.selections.is_empty() {
                        let mut f2: Field = f.clone();
                        f2.selection_set = Some(next_sub);
                        out.push(Selection::Field(f2));
                        seen.children.insert(id, Some(child_seen));
                    }
                } else if let std::collections::btree_map::Entry::Vacant(e) =
                    seen.children.entry(id)
                {
                    out.push(Selection::Field(f.clone()));
                    e.insert(None);
                }
            }
            Selection::Field(f) => {
                // Conditional field: check against unconditional base field identifier in parent scope.
                let base_key = format!("Field:{}", f.alias.as_deref().unwrap_or(&f.name));
                if let Some(sub) = &f.selection_set {
                    let mut forked = seen
                        .children
                        .get(&base_key)
                        .and_then(|opt| opt.clone())
                        .unwrap_or_default();
                    let next_sub = skip_redundant_selection_set(sub, &mut forked, depth + 1)?;
                    if !next_sub.selections.is_empty() {
                        let mut f2 = f.clone();
                        f2.selection_set = Some(next_sub);
                        out.push(Selection::Field(f2));
                    }
                } else if !seen.children.contains_key(&base_key) && !seen.children.contains_key(&id)
                {
                    out.push(Selection::Field(f.clone()));
                }
            }
            Selection::FragmentSpread(_) => {
                if let std::collections::btree_map::Entry::Vacant(e) = seen.children.entry(id) {
                    out.push(sel.clone());
                    e.insert(None);
                }
            }
            Selection::InlineFragment(i) => {
                // Fork `seen` so outer guaranteed fields are pruned inside the inline fragment
                // without leaking conditional/narrowed selections back to outer scope.
                let mut forked = seen
                    .children
                    .get(&id)
                    .and_then(|opt| opt.clone())
                    .unwrap_or_else(|| seen.clone());
                let next_sub =
                    skip_redundant_selection_set(&i.selection_set, &mut forked, depth + 1)?;
                if !next_sub.selections.is_empty() {
                    let mut i2 = i.clone();
                    i2.selection_set = next_sub;
                    out.push(Selection::InlineFragment(i2));
                    seen.children.insert(id, Some(forked));
                }
            }
        }
    }
    Ok(SelectionSet { selections: out })
}
