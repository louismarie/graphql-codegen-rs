//! Executable document validation (the subset of graphql-js `specifiedRules` the emitter
//! depends on). Upstream rejects invalid documents before running plugins; we do the same
//! for every rule whose violation would otherwise produce meaningless output or unbounded
//! recursion (fragment cycles).

use crate::ast::{
    print_fragment, Definition, Document, FragmentDefinition, Selection, SelectionSet, Value,
};
use crate::schema::{Schema, TypeDef};
use crate::CodegenError;
use std::collections::{BTreeMap, BTreeSet};

fn err(message: String) -> CodegenError {
    CodegenError::Validation(message)
}

pub fn validate_documents(schema: &Schema, documents: &[Document]) -> Result<(), CodegenError> {
    let mut fragments: BTreeMap<&str, &FragmentDefinition> = BTreeMap::new();
    let mut operation_names: BTreeSet<&str> = BTreeSet::new();
    let mut operation_count = 0usize;
    let mut anonymous = 0usize;
    for doc in documents {
        for def in &doc.definitions {
            match def {
                Definition::Fragment(f) => {
                    if let Some(prev) = fragments.insert(&f.name, f) {
                        if print_fragment(prev) != print_fragment(f) {
                            return Err(err(format!(
                                "There can be only one fragment named \"{}\".",
                                f.name
                            )));
                        }
                    }
                }
                Definition::Operation(op) => {
                    operation_count += 1;
                    match &op.name {
                        Some(n) => {
                            if !operation_names.insert(n) {
                                return Err(err(format!(
                                    "There can be only one operation named \"{n}\"."
                                )));
                            }
                        }
                        None => anonymous += 1,
                    }
                }
                _ => {
                    return Err(err(
                        "Type system definitions are not allowed in operation documents.".into(),
                    ))
                }
            }
        }
    }
    if anonymous > 0 && operation_count > 1 {
        return Err(err(
            "This anonymous operation must be the only defined operation.".into(),
        ));
    }

    let ctx = Validator {
        schema,
        fragments: &fragments,
    };
    for f in fragments.values() {
        if !schema.is_composite(&f.type_condition) {
            return Err(match schema.get(&f.type_condition) {
                None => err(format!("Unknown type \"{}\".", f.type_condition)),
                Some(_) => err(format!(
                    "Fragment \"{}\" cannot condition on non composite type \"{}\".",
                    f.name, f.type_condition
                )),
            });
        }
        ctx.selection_set(&f.type_condition, &f.selection_set)?;
    }
    ctx.check_fragment_cycles()?;

    for doc in documents {
        for def in &doc.definitions {
            let Definition::Operation(op) = def else {
                continue;
            };
            let label = op.name.as_deref().unwrap_or("<anonymous>");
            let Some(root) = schema.root_type(op.kind) else {
                return Err(err(format!(
                    "Schema is not configured to execute {} operation \"{label}\".",
                    op.kind.as_str()
                )));
            };
            let mut defined: BTreeSet<&str> = BTreeSet::new();
            for v in &op.variable_definitions {
                if !defined.insert(&v.name) {
                    return Err(err(format!(
                        "There can be only one variable named \"${}\".",
                        v.name
                    )));
                }
                match schema.get(v.ty.named()).map(|t| &t.def) {
                    Some(TypeDef::Scalar | TypeDef::Enum(_) | TypeDef::InputObject(_)) => {}
                    Some(_) => {
                        return Err(err(format!(
                            "Variable \"${}\" cannot be non-input type \"{}\".",
                            v.name, v.ty
                        )))
                    }
                    None => return Err(err(format!("Unknown type \"{}\".", v.ty.named()))),
                }
            }
            ctx.selection_set(root, &op.selection_set)?;
            let mut used: BTreeSet<String> = BTreeSet::new();
            let mut visited: BTreeSet<&str> = BTreeSet::new();
            for d in &op.directives {
                for a in &d.arguments {
                    collect_variables(&a.value, &mut used);
                }
            }
            ctx.used_variables(&op.selection_set, &mut used, &mut visited);
            for v in used {
                if !defined.contains(v.as_str()) {
                    return Err(err(format!(
                        "Variable \"${v}\" is not defined by operation \"{label}\"."
                    )));
                }
            }
        }
    }
    Ok(())
}

fn collect_variables(value: &Value, out: &mut BTreeSet<String>) {
    match value {
        Value::Variable(v) => {
            out.insert(v.clone());
        }
        Value::List(items) => items.iter().for_each(|i| collect_variables(i, out)),
        Value::Object(fields) => fields.iter().for_each(|(_, v)| collect_variables(v, out)),
        _ => {}
    }
}

struct Validator<'a> {
    schema: &'a Schema,
    fragments: &'a BTreeMap<&'a str, &'a FragmentDefinition>,
}

impl<'a> Validator<'a> {
    fn selection_set(&self, parent: &str, set: &SelectionSet) -> Result<(), CodegenError> {
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    if f.name == "__typename" {
                        if f.selection_set.is_some() {
                            return Err(err(
                                "Field \"__typename\" must not have a selection since type \"String!\" has no subfields.".to_string(),
                            ));
                        }
                        continue;
                    }
                    if f.name == "__schema" || f.name == "__type" {
                        return Err(CodegenError::Unsupported(format!(
                            "introspection field \"{}\" is not supported yet",
                            f.name
                        )));
                    }
                    let Some(fd) = self.schema.field(parent, &f.name) else {
                        return Err(err(format!(
                            "Cannot query field \"{}\" on type \"{parent}\".",
                            f.name
                        )));
                    };
                    let named = fd.ty.named();
                    let composite = self.schema.is_composite(named);
                    match (&f.selection_set, composite) {
                        (Some(sub), true) => self.selection_set(named, sub)?,
                        (None, false) => {}
                        (Some(_), false) => {
                            return Err(err(format!(
                                "Field \"{}\" must not have a selection since type \"{}\" has no subfields.",
                                f.name, fd.ty
                            )))
                        }
                        (None, true) => {
                            return Err(err(format!(
                                "Field \"{}\" of type \"{}\" must have a selection of subfields.",
                                f.name, fd.ty
                            )))
                        }
                    }
                }
                Selection::InlineFragment(i) => {
                    let tc = match &i.type_condition {
                        Some(tc) => {
                            if !self.schema.is_composite(tc) {
                                return Err(match self.schema.get(tc) {
                                    None => err(format!("Unknown type \"{tc}\".")),
                                    Some(_) => err(format!(
                                        "Fragment cannot condition on non composite type \"{tc}\"."
                                    )),
                                });
                            }
                            tc.as_str()
                        }
                        None => parent,
                    };
                    self.selection_set(tc, &i.selection_set)?;
                }
                Selection::FragmentSpread(s) => {
                    if !self.fragments.contains_key(s.name.as_str()) {
                        return Err(err(format!("Unknown fragment \"{}\".", s.name)));
                    }
                }
            }
        }
        Ok(())
    }

    fn spreads<'s>(set: &'s SelectionSet, out: &mut Vec<&'s str>) {
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    if let Some(sub) = &f.selection_set {
                        Self::spreads(sub, out);
                    }
                }
                Selection::InlineFragment(i) => Self::spreads(&i.selection_set, out),
                Selection::FragmentSpread(s) => out.push(&s.name),
            }
        }
    }

    fn check_fragment_cycles(&self) -> Result<(), CodegenError> {
        // Iterative DFS with colouring: 0 = unvisited, 1 = on stack, 2 = done.
        let mut state: BTreeMap<&str, u8> = BTreeMap::new();
        for start in self.fragments.keys() {
            if state.get(start).copied().unwrap_or(0) != 0 {
                continue;
            }
            let mut stack: Vec<(&str, Vec<&str>, usize)> = Vec::new();
            let mut first = Vec::new();
            if let Some(f) = self.fragments.get(start) {
                Self::spreads(&f.selection_set, &mut first);
            }
            state.insert(start, 1);
            stack.push((start, first, 0));
            while let Some((name, children, idx)) = stack.last_mut() {
                let Some(child) = children.get(*idx).copied() else {
                    state.insert(name, 2);
                    stack.pop();
                    continue;
                };
                *idx += 1;
                match state.get(child).copied().unwrap_or(0) {
                    1 => {
                        return Err(err(format!(
                            "Cannot spread fragment \"{child}\" within itself."
                        )))
                    }
                    2 => {}
                    _ => {
                        let mut grand = Vec::new();
                        if let Some(f) = self.fragments.get(child) {
                            Self::spreads(&f.selection_set, &mut grand);
                        }
                        state.insert(child, 1);
                        stack.push((child, grand, 0));
                    }
                }
            }
        }
        Ok(())
    }

    fn used_variables(
        &self,
        set: &'a SelectionSet,
        out: &mut BTreeSet<String>,
        visited: &mut BTreeSet<&'a str>,
    ) {
        for sel in &set.selections {
            match sel {
                Selection::Field(f) => {
                    for a in &f.arguments {
                        collect_variables(&a.value, out);
                    }
                    for d in &f.directives {
                        for a in &d.arguments {
                            collect_variables(&a.value, out);
                        }
                    }
                    if let Some(sub) = &f.selection_set {
                        self.used_variables(sub, out, visited);
                    }
                }
                Selection::InlineFragment(i) => {
                    for d in &i.directives {
                        for a in &d.arguments {
                            collect_variables(&a.value, out);
                        }
                    }
                    self.used_variables(&i.selection_set, out, visited);
                }
                Selection::FragmentSpread(s) => {
                    for d in &s.directives {
                        for a in &d.arguments {
                            collect_variables(&a.value, out);
                        }
                    }
                    if let Some(f) = self.fragments.get(s.name.as_str()) {
                        if visited.insert(&f.name) {
                            for d in &f.directives {
                                for a in &d.arguments {
                                    collect_variables(&a.value, out);
                                }
                            }
                            self.used_variables(&f.selection_set, out, visited);
                        }
                    }
                }
            }
        }
    }
}
