//! GraphQL Schema Breaking-Change Detector (`diff`).
//!
//! Compares two GraphQL [`Schema`] instances (built from SDL files or Introspection JSON)
//! and classifies every semantic change into [`Criticality::Breaking`],
//! [`Criticality::Dangerous`], or [`Criticality::Safe`], following GraphQL Inspector
//! compatibility semantics.
//!
//! All comparisons are deterministic (`BTreeMap`/`BTreeSet` ordered) and panic-free.

use crate::ast::{Type, Value};
use crate::schema::{
    DirectiveDef, EnumValue, FieldDef, InputValue, NamedType, ObjectDef, Schema, TypeDef,
};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};
use std::fmt;

/// Severity level of a schema change, matching GraphQL Inspector criticality levels.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum Criticality {
    Breaking,
    Dangerous,
    Safe,
}

impl fmt::Display for Criticality {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Criticality::Breaking => f.write_str("BREAKING"),
            Criticality::Dangerous => f.write_str("DANGEROUS"),
            Criticality::Safe => f.write_str("SAFE"),
        }
    }
}

/// Machine-readable change classification code (aligned with GraphQL Inspector `ChangeType`).
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Serialize, Deserialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum ChangeType {
    // Schema root operations & metadata
    SchemaQueryTypeChanged,
    SchemaQueryTypeRemoved,
    SchemaMutationTypeAdded,
    SchemaMutationTypeChanged,
    SchemaMutationTypeRemoved,
    SchemaSubscriptionTypeAdded,
    SchemaSubscriptionTypeChanged,
    SchemaSubscriptionTypeRemoved,
    SchemaDescriptionAdded,
    SchemaDescriptionRemoved,
    SchemaDescriptionChanged,

    // Types
    TypeAdded,
    TypeRemoved,
    TypeKindChanged,
    TypeDescriptionAdded,
    TypeDescriptionRemoved,
    TypeDescriptionChanged,

    // Interfaces implemented by objects or interfaces
    ObjectTypeInterfaceAdded,
    ObjectTypeInterfaceRemoved,
    InterfaceTypeInterfaceAdded,
    InterfaceTypeInterfaceRemoved,

    // Object / Interface fields
    FieldAdded,
    FieldRemoved,
    FieldTypeChanged,
    FieldDescriptionAdded,
    FieldDescriptionRemoved,
    FieldDescriptionChanged,
    FieldDeprecationAdded,
    FieldDeprecationRemoved,
    FieldDeprecationReasonChanged,

    // Field arguments
    FieldArgumentAdded,
    FieldArgumentRemoved,
    FieldArgumentTypeChanged,
    FieldArgumentDefaultChanged,
    FieldArgumentDescriptionAdded,
    FieldArgumentDescriptionRemoved,
    FieldArgumentDescriptionChanged,
    FieldArgumentDeprecationAdded,
    FieldArgumentDeprecationRemoved,
    FieldArgumentDeprecationReasonChanged,

    // Enums
    EnumValueAdded,
    EnumValueRemoved,
    EnumValueDescriptionAdded,
    EnumValueDescriptionRemoved,
    EnumValueDescriptionChanged,
    EnumValueDeprecationAdded,
    EnumValueDeprecationRemoved,
    EnumValueDeprecationReasonChanged,

    // Unions
    UnionMemberAdded,
    UnionMemberRemoved,

    // Input objects
    InputObjectOneOfAdded,
    InputObjectOneOfRemoved,
    InputFieldAdded,
    InputFieldRemoved,
    InputFieldTypeChanged,
    InputFieldDefaultChanged,
    InputFieldDescriptionAdded,
    InputFieldDescriptionRemoved,
    InputFieldDescriptionChanged,
    InputFieldDeprecationAdded,
    InputFieldDeprecationRemoved,
    InputFieldDeprecationReasonChanged,

    // Directives
    DirectiveAdded,
    DirectiveRemoved,
    DirectiveRepeatableAdded,
    DirectiveRepeatableRemoved,
    DirectiveDescriptionAdded,
    DirectiveDescriptionRemoved,
    DirectiveDescriptionChanged,
    DirectiveLocationAdded,
    DirectiveLocationRemoved,
    DirectiveArgumentAdded,
    DirectiveArgumentRemoved,
    DirectiveArgumentTypeChanged,
    DirectiveArgumentDefaultChanged,
    DirectiveArgumentDescriptionAdded,
    DirectiveArgumentDescriptionRemoved,
    DirectiveArgumentDescriptionChanged,
}

impl fmt::Display for ChangeType {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let s = match self {
            ChangeType::SchemaQueryTypeChanged => "SCHEMA_QUERY_TYPE_CHANGED",
            ChangeType::SchemaQueryTypeRemoved => "SCHEMA_QUERY_TYPE_REMOVED",
            ChangeType::SchemaMutationTypeAdded => "SCHEMA_MUTATION_TYPE_ADDED",
            ChangeType::SchemaMutationTypeChanged => "SCHEMA_MUTATION_TYPE_CHANGED",
            ChangeType::SchemaMutationTypeRemoved => "SCHEMA_MUTATION_TYPE_REMOVED",
            ChangeType::SchemaSubscriptionTypeAdded => "SCHEMA_SUBSCRIPTION_TYPE_ADDED",
            ChangeType::SchemaSubscriptionTypeChanged => "SCHEMA_SUBSCRIPTION_TYPE_CHANGED",
            ChangeType::SchemaSubscriptionTypeRemoved => "SCHEMA_SUBSCRIPTION_TYPE_REMOVED",
            ChangeType::SchemaDescriptionAdded => "SCHEMA_DESCRIPTION_ADDED",
            ChangeType::SchemaDescriptionRemoved => "SCHEMA_DESCRIPTION_REMOVED",
            ChangeType::SchemaDescriptionChanged => "SCHEMA_DESCRIPTION_CHANGED",
            ChangeType::TypeAdded => "TYPE_ADDED",
            ChangeType::TypeRemoved => "TYPE_REMOVED",
            ChangeType::TypeKindChanged => "TYPE_KIND_CHANGED",
            ChangeType::TypeDescriptionAdded => "TYPE_DESCRIPTION_ADDED",
            ChangeType::TypeDescriptionRemoved => "TYPE_DESCRIPTION_REMOVED",
            ChangeType::TypeDescriptionChanged => "TYPE_DESCRIPTION_CHANGED",
            ChangeType::ObjectTypeInterfaceAdded => "OBJECT_TYPE_INTERFACE_ADDED",
            ChangeType::ObjectTypeInterfaceRemoved => "OBJECT_TYPE_INTERFACE_REMOVED",
            ChangeType::InterfaceTypeInterfaceAdded => "INTERFACE_TYPE_INTERFACE_ADDED",
            ChangeType::InterfaceTypeInterfaceRemoved => "INTERFACE_TYPE_INTERFACE_REMOVED",
            ChangeType::FieldAdded => "FIELD_ADDED",
            ChangeType::FieldRemoved => "FIELD_REMOVED",
            ChangeType::FieldTypeChanged => "FIELD_TYPE_CHANGED",
            ChangeType::FieldDescriptionAdded => "FIELD_DESCRIPTION_ADDED",
            ChangeType::FieldDescriptionRemoved => "FIELD_DESCRIPTION_REMOVED",
            ChangeType::FieldDescriptionChanged => "FIELD_DESCRIPTION_CHANGED",
            ChangeType::FieldDeprecationAdded => "FIELD_DEPRECATION_ADDED",
            ChangeType::FieldDeprecationRemoved => "FIELD_DEPRECATION_REMOVED",
            ChangeType::FieldDeprecationReasonChanged => "FIELD_DEPRECATION_REASON_CHANGED",
            ChangeType::FieldArgumentAdded => "FIELD_ARGUMENT_ADDED",
            ChangeType::FieldArgumentRemoved => "FIELD_ARGUMENT_REMOVED",
            ChangeType::FieldArgumentTypeChanged => "FIELD_ARGUMENT_TYPE_CHANGED",
            ChangeType::FieldArgumentDefaultChanged => "FIELD_ARGUMENT_DEFAULT_CHANGED",
            ChangeType::FieldArgumentDescriptionAdded => "FIELD_ARGUMENT_DESCRIPTION_ADDED",
            ChangeType::FieldArgumentDescriptionRemoved => "FIELD_ARGUMENT_DESCRIPTION_REMOVED",
            ChangeType::FieldArgumentDescriptionChanged => "FIELD_ARGUMENT_DESCRIPTION_CHANGED",
            ChangeType::FieldArgumentDeprecationAdded => "FIELD_ARGUMENT_DEPRECATION_ADDED",
            ChangeType::FieldArgumentDeprecationRemoved => "FIELD_ARGUMENT_DEPRECATION_REMOVED",
            ChangeType::FieldArgumentDeprecationReasonChanged => {
                "FIELD_ARGUMENT_DEPRECATION_REASON_CHANGED"
            }
            ChangeType::EnumValueAdded => "ENUM_VALUE_ADDED",
            ChangeType::EnumValueRemoved => "ENUM_VALUE_REMOVED",
            ChangeType::EnumValueDescriptionAdded => "ENUM_VALUE_DESCRIPTION_ADDED",
            ChangeType::EnumValueDescriptionRemoved => "ENUM_VALUE_DESCRIPTION_REMOVED",
            ChangeType::EnumValueDescriptionChanged => "ENUM_VALUE_DESCRIPTION_CHANGED",
            ChangeType::EnumValueDeprecationAdded => "ENUM_VALUE_DEPRECATION_ADDED",
            ChangeType::EnumValueDeprecationRemoved => "ENUM_VALUE_DEPRECATION_REMOVED",
            ChangeType::EnumValueDeprecationReasonChanged => {
                "ENUM_VALUE_DEPRECATION_REASON_CHANGED"
            }
            ChangeType::UnionMemberAdded => "UNION_MEMBER_ADDED",
            ChangeType::UnionMemberRemoved => "UNION_MEMBER_REMOVED",
            ChangeType::InputObjectOneOfAdded => "INPUT_OBJECT_ONE_OF_ADDED",
            ChangeType::InputObjectOneOfRemoved => "INPUT_OBJECT_ONE_OF_REMOVED",
            ChangeType::InputFieldAdded => "INPUT_FIELD_ADDED",
            ChangeType::InputFieldRemoved => "INPUT_FIELD_REMOVED",
            ChangeType::InputFieldTypeChanged => "INPUT_FIELD_TYPE_CHANGED",
            ChangeType::InputFieldDefaultChanged => "INPUT_FIELD_DEFAULT_CHANGED",
            ChangeType::InputFieldDescriptionAdded => "INPUT_FIELD_DESCRIPTION_ADDED",
            ChangeType::InputFieldDescriptionRemoved => "INPUT_FIELD_DESCRIPTION_REMOVED",
            ChangeType::InputFieldDescriptionChanged => "INPUT_FIELD_DESCRIPTION_CHANGED",
            ChangeType::InputFieldDeprecationAdded => "INPUT_FIELD_DEPRECATION_ADDED",
            ChangeType::InputFieldDeprecationRemoved => "INPUT_FIELD_DEPRECATION_REMOVED",
            ChangeType::InputFieldDeprecationReasonChanged => {
                "INPUT_FIELD_DEPRECATION_REASON_CHANGED"
            }
            ChangeType::DirectiveAdded => "DIRECTIVE_ADDED",
            ChangeType::DirectiveRemoved => "DIRECTIVE_REMOVED",
            ChangeType::DirectiveRepeatableAdded => "DIRECTIVE_REPEATABLE_ADDED",
            ChangeType::DirectiveRepeatableRemoved => "DIRECTIVE_REPEATABLE_REMOVED",
            ChangeType::DirectiveDescriptionAdded => "DIRECTIVE_DESCRIPTION_ADDED",
            ChangeType::DirectiveDescriptionRemoved => "DIRECTIVE_DESCRIPTION_REMOVED",
            ChangeType::DirectiveDescriptionChanged => "DIRECTIVE_DESCRIPTION_CHANGED",
            ChangeType::DirectiveLocationAdded => "DIRECTIVE_LOCATION_ADDED",
            ChangeType::DirectiveLocationRemoved => "DIRECTIVE_LOCATION_REMOVED",
            ChangeType::DirectiveArgumentAdded => "DIRECTIVE_ARGUMENT_ADDED",
            ChangeType::DirectiveArgumentRemoved => "DIRECTIVE_ARGUMENT_REMOVED",
            ChangeType::DirectiveArgumentTypeChanged => "DIRECTIVE_ARGUMENT_TYPE_CHANGED",
            ChangeType::DirectiveArgumentDefaultChanged => "DIRECTIVE_ARGUMENT_DEFAULT_CHANGED",
            ChangeType::DirectiveArgumentDescriptionAdded => "DIRECTIVE_ARGUMENT_DESCRIPTION_ADDED",
            ChangeType::DirectiveArgumentDescriptionRemoved => {
                "DIRECTIVE_ARGUMENT_DESCRIPTION_REMOVED"
            }
            ChangeType::DirectiveArgumentDescriptionChanged => {
                "DIRECTIVE_ARGUMENT_DESCRIPTION_CHANGED"
            }
        };
        f.write_str(s)
    }
}

/// A single detected GraphQL schema change.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SchemaChange {
    pub criticality: Criticality,
    pub change_type: ChangeType,
    pub path: String,
    pub message: String,
}

/// Summary and full list of changes between two GraphQL schemas.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SchemaDiffReport {
    pub breaking_count: usize,
    pub dangerous_count: usize,
    pub safe_count: usize,
    pub has_breaking_changes: bool,
    pub changes: Vec<SchemaChange>,
}

impl SchemaDiffReport {
    pub fn from_changes(mut changes: Vec<SchemaChange>) -> Self {
        changes.sort();
        let mut breaking_count = 0;
        let mut dangerous_count = 0;
        let mut safe_count = 0;
        for c in &changes {
            match c.criticality {
                Criticality::Breaking => breaking_count += 1,
                Criticality::Dangerous => dangerous_count += 1,
                Criticality::Safe => safe_count += 1,
            }
        }
        SchemaDiffReport {
            breaking_count,
            dangerous_count,
            safe_count,
            has_breaking_changes: breaking_count > 0,
            changes,
        }
    }

    pub fn is_empty(&self) -> bool {
        self.changes.is_empty()
    }

    /// Converts this diff report into an OASIS SARIF 2.1.0 log ready for GitHub Code Scanning /
    /// GitLab Security ingestion.
    pub fn to_sarif(&self, schema_uri: &str) -> crate::sarif::SarifLog {
        crate::sarif::diff_report_to_sarif(self, schema_uri)
    }

    /// Formats a clean human-readable summary suitable for terminal & CI logs.
    pub fn format_human(&self) -> String {
        if self.changes.is_empty() {
            return "No schema changes detected.\n".to_string();
        }
        let mut out = String::new();
        for c in &self.changes {
            let tag = match c.criticality {
                Criticality::Breaking => "[BREAKING] ",
                Criticality::Dangerous => "[DANGEROUS]",
                Criticality::Safe => "[SAFE]     ",
            };
            out.push_str(&format!(
                "{tag} {} ({}): {}\n",
                c.path, c.change_type, c.message
            ));
        }
        out.push_str(&format!(
            "\nSummary: {} breaking, {} dangerous, {} safe ({} total)\n",
            self.breaking_count,
            self.dangerous_count,
            self.safe_count,
            self.changes.len()
        ));
        out
    }
}

/// Compares `old_schema` against `new_schema` and returns a deterministic [`SchemaDiffReport`].
pub fn diff_schemas(old_schema: &Schema, new_schema: &Schema) -> SchemaDiffReport {
    let mut changes = Vec::new();

    diff_schema_roots(old_schema, new_schema, &mut changes);
    diff_description(
        "schema",
        "Schema",
        old_schema.description.as_deref(),
        new_schema.description.as_deref(),
        ChangeType::SchemaDescriptionAdded,
        ChangeType::SchemaDescriptionRemoved,
        ChangeType::SchemaDescriptionChanged,
        &mut changes,
    );
    diff_types(old_schema, new_schema, &mut changes);
    diff_directives(old_schema, new_schema, &mut changes);

    SchemaDiffReport::from_changes(changes)
}

fn diff_schema_roots(old: &Schema, new: &Schema, out: &mut Vec<SchemaChange>) {
    // Query root
    match (&old.query_type, &new.query_type) {
        (Some(o), Some(n)) if o != n => out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::SchemaQueryTypeChanged,
            path: "schema.query".into(),
            message: format!("Schema query root changed from '{o}' to '{n}'"),
        }),
        (Some(o), None) => out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::SchemaQueryTypeRemoved,
            path: "schema.query".into(),
            message: format!("Schema query root '{o}' was removed"),
        }),
        (None, Some(n)) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: ChangeType::SchemaQueryTypeChanged,
            path: "schema.query".into(),
            message: format!("Schema query root '{n}' was added"),
        }),
        _ => {}
    }
    // Mutation root
    match (&old.mutation_type, &new.mutation_type) {
        (None, Some(n)) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: ChangeType::SchemaMutationTypeAdded,
            path: "schema.mutation".into(),
            message: format!("Schema mutation root '{n}' was added"),
        }),
        (Some(o), Some(n)) if o != n => out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::SchemaMutationTypeChanged,
            path: "schema.mutation".into(),
            message: format!("Schema mutation root changed from '{o}' to '{n}'"),
        }),
        (Some(o), None) => out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::SchemaMutationTypeRemoved,
            path: "schema.mutation".into(),
            message: format!("Schema mutation root '{o}' was removed"),
        }),
        _ => {}
    }
    // Subscription root
    match (&old.subscription_type, &new.subscription_type) {
        (None, Some(n)) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: ChangeType::SchemaSubscriptionTypeAdded,
            path: "schema.subscription".into(),
            message: format!("Schema subscription root '{n}' was added"),
        }),
        (Some(o), Some(n)) if o != n => out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::SchemaSubscriptionTypeChanged,
            path: "schema.subscription".into(),
            message: format!("Schema subscription root changed from '{o}' to '{n}'"),
        }),
        (Some(o), None) => out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::SchemaSubscriptionTypeRemoved,
            path: "schema.subscription".into(),
            message: format!("Schema subscription root '{o}' was removed"),
        }),
        _ => {}
    }
}

fn user_types_map(schema: &Schema) -> BTreeMap<&str, &NamedType> {
    let mut map = BTreeMap::new();
    for t in &schema.types {
        if !t.built_in && !t.name.starts_with("__") {
            map.insert(t.name.as_str(), t);
        }
    }
    map
}

fn type_kind_label(def: &TypeDef) -> &'static str {
    match def {
        TypeDef::Scalar => "SCALAR",
        TypeDef::Object(_) => "OBJECT",
        TypeDef::Interface(_) => "INTERFACE",
        TypeDef::Union(_) => "UNION",
        TypeDef::Enum(_) => "ENUM",
        TypeDef::InputObject(_) => "INPUT_OBJECT",
    }
}

fn diff_types(old: &Schema, new: &Schema, out: &mut Vec<SchemaChange>) {
    let old_types = user_types_map(old);
    let new_types = user_types_map(new);

    for (name, old_t) in &old_types {
        match new_types.get(name) {
            None => out.push(SchemaChange {
                criticality: Criticality::Breaking,
                change_type: ChangeType::TypeRemoved,
                path: (*name).to_string(),
                message: format!("Type '{name}' was removed"),
            }),
            Some(new_t) => {
                let old_kind = type_kind_label(&old_t.def);
                let new_kind = type_kind_label(&new_t.def);
                if old_kind != new_kind {
                    out.push(SchemaChange {
                        criticality: Criticality::Breaking,
                        change_type: ChangeType::TypeKindChanged,
                        path: (*name).to_string(),
                        message: format!(
                            "Type '{name}' kind changed from '{old_kind}' to '{new_kind}'"
                        ),
                    });
                    continue;
                }
                diff_description(
                    name,
                    &format!("Type '{name}'"),
                    old_t.description.as_deref(),
                    new_t.description.as_deref(),
                    ChangeType::TypeDescriptionAdded,
                    ChangeType::TypeDescriptionRemoved,
                    ChangeType::TypeDescriptionChanged,
                    out,
                );
                match (&old_t.def, &new_t.def) {
                    (TypeDef::Object(o1), TypeDef::Object(o2)) => {
                        diff_object_or_interface(name, false, o1, o2, out);
                    }
                    (TypeDef::Interface(i1), TypeDef::Interface(i2)) => {
                        diff_object_or_interface(name, true, i1, i2, out);
                    }
                    (TypeDef::Enum(e1), TypeDef::Enum(e2)) => {
                        diff_enum(name, e1, e2, out);
                    }
                    (TypeDef::Union(u1), TypeDef::Union(u2)) => {
                        diff_union(name, u1, u2, out);
                    }
                    (TypeDef::InputObject(in1), TypeDef::InputObject(in2)) => {
                        if !in1.one_of && in2.one_of {
                            out.push(SchemaChange {
                                criticality: Criticality::Breaking,
                                change_type: ChangeType::InputObjectOneOfAdded,
                                path: (*name).to_string(),
                                message: format!("Input object '{name}' added '@oneOf' constraint"),
                            });
                        } else if in1.one_of && !in2.one_of {
                            out.push(SchemaChange {
                                criticality: Criticality::Breaking,
                                change_type: ChangeType::InputObjectOneOfRemoved,
                                path: (*name).to_string(),
                                message: format!(
                                    "Input object '{name}' removed '@oneOf' constraint"
                                ),
                            });
                        }
                        diff_input_fields(name, &in1.fields, &in2.fields, out);
                    }
                    (TypeDef::Scalar, TypeDef::Scalar) => {}
                    _ => {}
                }
            }
        }
    }

    for name in new_types.keys() {
        if !old_types.contains_key(name) {
            out.push(SchemaChange {
                criticality: Criticality::Safe,
                change_type: ChangeType::TypeAdded,
                path: (*name).to_string(),
                message: format!("Type '{name}' was added"),
            });
        }
    }
}

fn diff_object_or_interface(
    type_name: &str,
    is_interface: bool,
    old: &ObjectDef,
    new: &ObjectDef,
    out: &mut Vec<SchemaChange>,
) {
    let old_ifaces: BTreeSet<&str> = old.interfaces.iter().map(String::as_str).collect();
    let new_ifaces: BTreeSet<&str> = new.interfaces.iter().map(String::as_str).collect();
    let kind_word = if is_interface {
        "Interface"
    } else {
        "Object type"
    };
    let (added_ct, removed_ct) = if is_interface {
        (
            ChangeType::InterfaceTypeInterfaceAdded,
            ChangeType::InterfaceTypeInterfaceRemoved,
        )
    } else {
        (
            ChangeType::ObjectTypeInterfaceAdded,
            ChangeType::ObjectTypeInterfaceRemoved,
        )
    };
    for iface in old_ifaces.difference(&new_ifaces) {
        out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: removed_ct,
            path: type_name.to_string(),
            message: format!("{kind_word} '{type_name}' no longer implements interface '{iface}'"),
        });
    }
    for iface in new_ifaces.difference(&old_ifaces) {
        out.push(SchemaChange {
            criticality: Criticality::Dangerous,
            change_type: added_ct,
            path: type_name.to_string(),
            message: format!("{kind_word} '{type_name}' now implements interface '{iface}'"),
        });
    }

    let old_fields: BTreeMap<&str, &FieldDef> =
        old.fields.iter().map(|f| (f.name.as_str(), f)).collect();
    let new_fields: BTreeMap<&str, &FieldDef> =
        new.fields.iter().map(|f| (f.name.as_str(), f)).collect();

    for (fname, old_f) in &old_fields {
        let path = format!("{type_name}.{fname}");
        match new_fields.get(fname) {
            None => out.push(SchemaChange {
                criticality: Criticality::Breaking,
                change_type: ChangeType::FieldRemoved,
                path,
                message: format!("Field '{type_name}.{fname}' was removed"),
            }),
            Some(new_f) => {
                if old_f.ty != new_f.ty {
                    let breaking = is_output_type_change_breaking(&old_f.ty, &new_f.ty);
                    let old_s = print_type(&old_f.ty);
                    let new_s = print_type(&new_f.ty);
                    out.push(SchemaChange {
                        criticality: if breaking {
                            Criticality::Breaking
                        } else {
                            Criticality::Safe
                        },
                        change_type: ChangeType::FieldTypeChanged,
                        path: path.clone(),
                        message: format!(
                            "Field '{type_name}.{fname}' changed type from '{old_s}' to '{new_s}'"
                        ),
                    });
                }
                diff_description(
                    &path,
                    &format!("Field '{path}'"),
                    old_f.description.as_deref(),
                    new_f.description.as_deref(),
                    ChangeType::FieldDescriptionAdded,
                    ChangeType::FieldDescriptionRemoved,
                    ChangeType::FieldDescriptionChanged,
                    out,
                );
                diff_deprecation(
                    &path,
                    &format!("Field '{path}'"),
                    old_f.deprecation.as_deref(),
                    new_f.deprecation.as_deref(),
                    ChangeType::FieldDeprecationAdded,
                    ChangeType::FieldDeprecationRemoved,
                    ChangeType::FieldDeprecationReasonChanged,
                    out,
                );
                diff_field_args(type_name, fname, &old_f.args, &new_f.args, out);
            }
        }
    }

    for fname in new_fields.keys() {
        if !old_fields.contains_key(fname) {
            let path = format!("{type_name}.{fname}");
            out.push(SchemaChange {
                criticality: Criticality::Safe,
                change_type: ChangeType::FieldAdded,
                path,
                message: format!("Field '{type_name}.{fname}' was added"),
            });
        }
    }
}

fn diff_field_args(
    type_name: &str,
    field_name: &str,
    old_args: &[InputValue],
    new_args: &[InputValue],
    out: &mut Vec<SchemaChange>,
) {
    let old_map: BTreeMap<&str, &InputValue> =
        old_args.iter().map(|a| (a.name.as_str(), a)).collect();
    let new_map: BTreeMap<&str, &InputValue> =
        new_args.iter().map(|a| (a.name.as_str(), a)).collect();

    for (aname, old_a) in &old_map {
        let path = format!("{type_name}.{field_name}.{aname}");
        match new_map.get(aname) {
            None => out.push(SchemaChange {
                criticality: Criticality::Breaking,
                change_type: ChangeType::FieldArgumentRemoved,
                path,
                message: format!(
                    "Argument '{aname}' was removed from field '{type_name}.{field_name}'"
                ),
            }),
            Some(new_a) => {
                if old_a.ty != new_a.ty {
                    let breaking = is_input_type_change_breaking(&old_a.ty, &new_a.ty);
                    let old_s = print_type(&old_a.ty);
                    let new_s = print_type(&new_a.ty);
                    out.push(SchemaChange {
                        criticality: if breaking {
                            Criticality::Breaking
                        } else {
                            Criticality::Safe
                        },
                        change_type: ChangeType::FieldArgumentTypeChanged,
                        path: path.clone(),
                        message: format!(
                            "Type for argument '{aname}' on field '{type_name}.{field_name}' changed from '{old_s}' to '{new_s}'"
                        ),
                    });
                }
                if !values_equal(old_a.default_value.as_ref(), new_a.default_value.as_ref()) {
                    let old_d = format_default(old_a.default_value.as_ref());
                    let new_d = format_default(new_a.default_value.as_ref());
                    out.push(SchemaChange {
                        criticality: Criticality::Dangerous,
                        change_type: ChangeType::FieldArgumentDefaultChanged,
                        path: path.clone(),
                        message: format!(
                            "Default value for argument '{aname}' on field '{type_name}.{field_name}' changed from {old_d} to {new_d}"
                        ),
                    });
                }
                diff_description(
                    &path,
                    &format!("Argument '{path}'"),
                    old_a.description.as_deref(),
                    new_a.description.as_deref(),
                    ChangeType::FieldArgumentDescriptionAdded,
                    ChangeType::FieldArgumentDescriptionRemoved,
                    ChangeType::FieldArgumentDescriptionChanged,
                    out,
                );
                diff_deprecation(
                    &path,
                    &format!("Argument '{path}'"),
                    old_a.deprecation.as_deref(),
                    new_a.deprecation.as_deref(),
                    ChangeType::FieldArgumentDeprecationAdded,
                    ChangeType::FieldArgumentDeprecationRemoved,
                    ChangeType::FieldArgumentDeprecationReasonChanged,
                    out,
                );
            }
        }
    }

    for (aname, new_a) in &new_map {
        if !old_map.contains_key(aname) {
            let path = format!("{type_name}.{field_name}.{aname}");
            let is_required = matches!(new_a.ty, Type::NonNull(_)) && new_a.default_value.is_none();
            out.push(SchemaChange {
                criticality: if is_required {
                    Criticality::Breaking
                } else {
                    Criticality::Safe
                },
                change_type: ChangeType::FieldArgumentAdded,
                path,
                message: if is_required {
                    format!(
                        "Required argument '{aname}: {}' was added to field '{type_name}.{field_name}'",
                        print_type(&new_a.ty)
                    )
                } else {
                    format!(
                        "Optional argument '{aname}: {}' was added to field '{type_name}.{field_name}'",
                        print_type(&new_a.ty)
                    )
                },
            });
        }
    }
}

fn diff_enum(type_name: &str, old: &[EnumValue], new: &[EnumValue], out: &mut Vec<SchemaChange>) {
    let old_map: BTreeMap<&str, &EnumValue> = old.iter().map(|v| (v.name.as_str(), v)).collect();
    let new_map: BTreeMap<&str, &EnumValue> = new.iter().map(|v| (v.name.as_str(), v)).collect();

    for (vname, old_v) in &old_map {
        let path = format!("{type_name}.{vname}");
        match new_map.get(vname) {
            None => out.push(SchemaChange {
                criticality: Criticality::Breaking,
                change_type: ChangeType::EnumValueRemoved,
                path,
                message: format!("Enum value '{vname}' was removed from enum '{type_name}'"),
            }),
            Some(new_v) => {
                diff_description(
                    &path,
                    &format!("Enum value '{path}'"),
                    old_v.description.as_deref(),
                    new_v.description.as_deref(),
                    ChangeType::EnumValueDescriptionAdded,
                    ChangeType::EnumValueDescriptionRemoved,
                    ChangeType::EnumValueDescriptionChanged,
                    out,
                );
                diff_deprecation(
                    &path,
                    &format!("Enum value '{path}'"),
                    old_v.deprecation.as_deref(),
                    new_v.deprecation.as_deref(),
                    ChangeType::EnumValueDeprecationAdded,
                    ChangeType::EnumValueDeprecationRemoved,
                    ChangeType::EnumValueDeprecationReasonChanged,
                    out,
                );
            }
        }
    }

    for vname in new_map.keys() {
        if !old_map.contains_key(vname) {
            let path = format!("{type_name}.{vname}");
            out.push(SchemaChange {
                criticality: Criticality::Dangerous,
                change_type: ChangeType::EnumValueAdded,
                path,
                message: format!("Enum value '{vname}' was added to enum '{type_name}'"),
            });
        }
    }
}

fn diff_union(type_name: &str, old: &[String], new: &[String], out: &mut Vec<SchemaChange>) {
    let old_set: BTreeSet<&str> = old.iter().map(String::as_str).collect();
    let new_set: BTreeSet<&str> = new.iter().map(String::as_str).collect();

    for member in old_set.difference(&new_set) {
        out.push(SchemaChange {
            criticality: Criticality::Breaking,
            change_type: ChangeType::UnionMemberRemoved,
            path: type_name.to_string(),
            message: format!("Union member '{member}' was removed from union '{type_name}'"),
        });
    }
    for member in new_set.difference(&old_set) {
        out.push(SchemaChange {
            criticality: Criticality::Dangerous,
            change_type: ChangeType::UnionMemberAdded,
            path: type_name.to_string(),
            message: format!("Union member '{member}' was added to union '{type_name}'"),
        });
    }
}

fn diff_input_fields(
    type_name: &str,
    old: &[InputValue],
    new: &[InputValue],
    out: &mut Vec<SchemaChange>,
) {
    let old_map: BTreeMap<&str, &InputValue> = old.iter().map(|f| (f.name.as_str(), f)).collect();
    let new_map: BTreeMap<&str, &InputValue> = new.iter().map(|f| (f.name.as_str(), f)).collect();

    for (fname, old_f) in &old_map {
        let path = format!("{type_name}.{fname}");
        match new_map.get(fname) {
            None => out.push(SchemaChange {
                criticality: Criticality::Breaking,
                change_type: ChangeType::InputFieldRemoved,
                path,
                message: format!(
                    "Input field '{fname}' was removed from input object '{type_name}'"
                ),
            }),
            Some(new_f) => {
                if old_f.ty != new_f.ty {
                    let breaking = is_input_type_change_breaking(&old_f.ty, &new_f.ty);
                    let old_s = print_type(&old_f.ty);
                    let new_s = print_type(&new_f.ty);
                    out.push(SchemaChange {
                        criticality: if breaking {
                            Criticality::Breaking
                        } else {
                            Criticality::Safe
                        },
                        change_type: ChangeType::InputFieldTypeChanged,
                        path: path.clone(),
                        message: format!(
                            "Input field '{type_name}.{fname}' changed type from '{old_s}' to '{new_s}'"
                        ),
                    });
                }
                if !values_equal(old_f.default_value.as_ref(), new_f.default_value.as_ref()) {
                    let old_d = format_default(old_f.default_value.as_ref());
                    let new_d = format_default(new_f.default_value.as_ref());
                    out.push(SchemaChange {
                        criticality: Criticality::Dangerous,
                        change_type: ChangeType::InputFieldDefaultChanged,
                        path: path.clone(),
                        message: format!(
                            "Input field '{type_name}.{fname}' default value changed from {old_d} to {new_d}"
                        ),
                    });
                }
                diff_description(
                    &path,
                    &format!("Input field '{path}'"),
                    old_f.description.as_deref(),
                    new_f.description.as_deref(),
                    ChangeType::InputFieldDescriptionAdded,
                    ChangeType::InputFieldDescriptionRemoved,
                    ChangeType::InputFieldDescriptionChanged,
                    out,
                );
                diff_deprecation(
                    &path,
                    &format!("Input field '{path}'"),
                    old_f.deprecation.as_deref(),
                    new_f.deprecation.as_deref(),
                    ChangeType::InputFieldDeprecationAdded,
                    ChangeType::InputFieldDeprecationRemoved,
                    ChangeType::InputFieldDeprecationReasonChanged,
                    out,
                );
            }
        }
    }

    for (fname, new_f) in &new_map {
        if !old_map.contains_key(fname) {
            let path = format!("{type_name}.{fname}");
            let is_required = matches!(new_f.ty, Type::NonNull(_)) && new_f.default_value.is_none();
            out.push(SchemaChange {
                criticality: if is_required {
                    Criticality::Breaking
                } else {
                    Criticality::Safe
                },
                change_type: ChangeType::InputFieldAdded,
                path,
                message: if is_required {
                    format!(
                        "Required input field '{fname}: {}' was added to input object '{type_name}'",
                        print_type(&new_f.ty)
                    )
                } else {
                    format!(
                        "Optional input field '{fname}: {}' was added to input object '{type_name}'",
                        print_type(&new_f.ty)
                    )
                },
            });
        }
    }
}

fn diff_directives(old: &Schema, new: &Schema, out: &mut Vec<SchemaChange>) {
    let old_map: BTreeMap<&str, &DirectiveDef> = old
        .directive_defs
        .iter()
        .map(|d| (d.name.as_str(), d))
        .collect();
    let new_map: BTreeMap<&str, &DirectiveDef> = new
        .directive_defs
        .iter()
        .map(|d| (d.name.as_str(), d))
        .collect();

    for (dname, old_d) in &old_map {
        let path = format!("@{dname}");
        match new_map.get(dname) {
            None => out.push(SchemaChange {
                criticality: Criticality::Breaking,
                change_type: ChangeType::DirectiveRemoved,
                path,
                message: format!("Directive '@{dname}' was removed"),
            }),
            Some(new_d) => {
                if old_d.repeatable && !new_d.repeatable {
                    out.push(SchemaChange {
                        criticality: Criticality::Breaking,
                        change_type: ChangeType::DirectiveRepeatableRemoved,
                        path: path.clone(),
                        message: format!("Directive '@{dname}' is no longer repeatable"),
                    });
                } else if !old_d.repeatable && new_d.repeatable {
                    out.push(SchemaChange {
                        criticality: Criticality::Safe,
                        change_type: ChangeType::DirectiveRepeatableAdded,
                        path: path.clone(),
                        message: format!("Directive '@{dname}' is now repeatable"),
                    });
                }
                diff_description(
                    &path,
                    &format!("Directive '@{dname}'"),
                    old_d.description.as_deref(),
                    new_d.description.as_deref(),
                    ChangeType::DirectiveDescriptionAdded,
                    ChangeType::DirectiveDescriptionRemoved,
                    ChangeType::DirectiveDescriptionChanged,
                    out,
                );

                let old_locs: BTreeSet<&str> = old_d.locations.iter().map(String::as_str).collect();
                let new_locs: BTreeSet<&str> = new_d.locations.iter().map(String::as_str).collect();
                for loc in old_locs.difference(&new_locs) {
                    out.push(SchemaChange {
                        criticality: Criticality::Breaking,
                        change_type: ChangeType::DirectiveLocationRemoved,
                        path: path.clone(),
                        message: format!("Location '{loc}' was removed from directive '@{dname}'"),
                    });
                }
                for loc in new_locs.difference(&old_locs) {
                    out.push(SchemaChange {
                        criticality: Criticality::Safe,
                        change_type: ChangeType::DirectiveLocationAdded,
                        path: path.clone(),
                        message: format!("Location '{loc}' was added to directive '@{dname}'"),
                    });
                }

                let old_args: BTreeMap<&str, &InputValue> =
                    old_d.args.iter().map(|a| (a.name.as_str(), a)).collect();
                let new_args: BTreeMap<&str, &InputValue> =
                    new_d.args.iter().map(|a| (a.name.as_str(), a)).collect();
                for (aname, old_a) in &old_args {
                    let apath = format!("@{dname}.{aname}");
                    match new_args.get(aname) {
                        None => out.push(SchemaChange {
                            criticality: Criticality::Breaking,
                            change_type: ChangeType::DirectiveArgumentRemoved,
                            path: apath,
                            message: format!(
                                "Argument '{aname}' was removed from directive '@{dname}'"
                            ),
                        }),
                        Some(new_a) => {
                            if old_a.ty != new_a.ty {
                                let breaking = is_input_type_change_breaking(&old_a.ty, &new_a.ty);
                                out.push(SchemaChange {
                                    criticality: if breaking {
                                        Criticality::Breaking
                                    } else {
                                        Criticality::Safe
                                    },
                                    change_type: ChangeType::DirectiveArgumentTypeChanged,
                                    path: apath.clone(),
                                    message: format!(
                                        "Type for argument '{aname}' on directive '@{dname}' changed from '{}' to '{}'",
                                        print_type(&old_a.ty),
                                        print_type(&new_a.ty)
                                    ),
                                });
                            }
                            if !values_equal(
                                old_a.default_value.as_ref(),
                                new_a.default_value.as_ref(),
                            ) {
                                out.push(SchemaChange {
                                    criticality: Criticality::Dangerous,
                                    change_type: ChangeType::DirectiveArgumentDefaultChanged,
                                    path: apath.clone(),
                                    message: format!(
                                        "Default value for argument '{aname}' on directive '@{dname}' changed from {} to {}",
                                        format_default(old_a.default_value.as_ref()),
                                        format_default(new_a.default_value.as_ref())
                                    ),
                                });
                            }
                            diff_description(
                                &apath,
                                &format!("Directive argument '{apath}'"),
                                old_a.description.as_deref(),
                                new_a.description.as_deref(),
                                ChangeType::DirectiveArgumentDescriptionAdded,
                                ChangeType::DirectiveArgumentDescriptionRemoved,
                                ChangeType::DirectiveArgumentDescriptionChanged,
                                out,
                            );
                        }
                    }
                }
                for (aname, new_a) in &new_args {
                    if !old_args.contains_key(aname) {
                        let apath = format!("@{dname}.{aname}");
                        let is_required =
                            matches!(new_a.ty, Type::NonNull(_)) && new_a.default_value.is_none();
                        out.push(SchemaChange {
                            criticality: if is_required {
                                Criticality::Breaking
                            } else {
                                Criticality::Safe
                            },
                            change_type: ChangeType::DirectiveArgumentAdded,
                            path: apath,
                            message: format!(
                                "{} argument '{aname}: {}' was added to directive '@{dname}'",
                                if is_required { "Required" } else { "Optional" },
                                print_type(&new_a.ty)
                            ),
                        });
                    }
                }
            }
        }
    }

    for dname in new_map.keys() {
        if !old_map.contains_key(dname) {
            out.push(SchemaChange {
                criticality: Criticality::Safe,
                change_type: ChangeType::DirectiveAdded,
                path: format!("@{dname}"),
                message: format!("Directive '@{dname}' was added"),
            });
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn diff_description(
    path: &str,
    subject: &str,
    old: Option<&str>,
    new: Option<&str>,
    added: ChangeType,
    removed: ChangeType,
    changed: ChangeType,
    out: &mut Vec<SchemaChange>,
) {
    match (old, new) {
        (None, Some(_)) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: added,
            path: path.to_string(),
            message: format!("{subject} description was added"),
        }),
        (Some(_), None) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: removed,
            path: path.to_string(),
            message: format!("{subject} description was removed"),
        }),
        (Some(o), Some(n)) if o != n => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: changed,
            path: path.to_string(),
            message: format!("{subject} description changed"),
        }),
        _ => {}
    }
}

#[allow(clippy::too_many_arguments)]
fn diff_deprecation(
    path: &str,
    subject: &str,
    old: Option<&str>,
    new: Option<&str>,
    added: ChangeType,
    removed: ChangeType,
    changed: ChangeType,
    out: &mut Vec<SchemaChange>,
) {
    match (old, new) {
        (None, Some(reason)) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: added,
            path: path.to_string(),
            message: format!("{subject} was deprecated: '{reason}'"),
        }),
        (Some(_), None) => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: removed,
            path: path.to_string(),
            message: format!("{subject} is no longer deprecated"),
        }),
        (Some(o), Some(n)) if o != n => out.push(SchemaChange {
            criticality: Criticality::Safe,
            change_type: changed,
            path: path.to_string(),
            message: format!("{subject} deprecation reason changed from '{o}' to '{n}'"),
        }),
        _ => {}
    }
}

/// Output return type compatibility (covariant):
/// - Narrowing (`T` -> `T!`) is SAFE.
/// - Widening (`T!` -> `T`) is BREAKING.
/// - List <-> non-list or different named types is BREAKING.
pub fn is_output_type_change_breaking(old: &Type, new: &Type) -> bool {
    match (old, new) {
        (Type::NonNull(o), Type::NonNull(n)) => is_output_type_change_breaking(o, n),
        // Non-null -> nullable: widening output is breaking
        (Type::NonNull(_), _) => true,
        // Nullable -> non-null: narrowing output is safe if inner types are compatible
        (o, Type::NonNull(n)) => is_output_type_change_breaking(o, n),
        (Type::List(o), Type::List(n)) => is_output_type_change_breaking(o, n),
        (Type::Named(o), Type::Named(n)) => o != n,
        _ => true,
    }
}

/// Input/argument type compatibility (contravariant):
/// - Widening (`T!` -> `T`) is SAFE.
/// - Narrowing (`T` -> `T!`) is BREAKING.
/// - List <-> non-list or different named types is BREAKING.
pub fn is_input_type_change_breaking(old: &Type, new: &Type) -> bool {
    match (old, new) {
        (Type::NonNull(o), Type::NonNull(n)) => is_input_type_change_breaking(o, n),
        // Non-null -> nullable: widening input is safe if inner types are compatible
        (Type::NonNull(o), n) => is_input_type_change_breaking(o, n),
        // Nullable -> non-null: narrowing input is breaking
        (_, Type::NonNull(_)) => true,
        (Type::List(o), Type::List(n)) => is_input_type_change_breaking(o, n),
        (Type::Named(o), Type::Named(n)) => o != n,
        _ => true,
    }
}

fn print_type(ty: &Type) -> String {
    match ty {
        Type::Named(n) => n.clone(),
        Type::List(inner) => format!("[{}]", print_type(inner)),
        Type::NonNull(inner) => format!("{}!", print_type(inner)),
    }
}

/// Semantic equality on default values (ignoring string block/inline syntax differences).
fn values_equal(a: Option<&Value>, b: Option<&Value>) -> bool {
    match (a, b) {
        (None, None) => true,
        (Some(x), Some(y)) => value_eq(x, y),
        _ => false,
    }
}

fn value_eq(a: &Value, b: &Value) -> bool {
    match (a, b) {
        (Value::Variable(x), Value::Variable(y)) => x == y,
        (Value::Int(x), Value::Int(y)) => x == y,
        (Value::Float(x), Value::Float(y)) => x == y,
        (Value::String { value: x, .. }, Value::String { value: y, .. }) => x == y,
        (Value::Boolean(x), Value::Boolean(y)) => x == y,
        (Value::Null, Value::Null) => true,
        (Value::Enum(x), Value::Enum(y)) => x == y,
        (Value::List(xs), Value::List(ys)) => {
            xs.len() == ys.len() && xs.iter().zip(ys.iter()).all(|(x, y)| value_eq(x, y))
        }
        (Value::Object(xs), Value::Object(ys)) => {
            if xs.len() != ys.len() {
                return false;
            }
            let mx: BTreeMap<&str, &Value> = xs.iter().map(|(k, v)| (k.as_str(), v)).collect();
            let my: BTreeMap<&str, &Value> = ys.iter().map(|(k, v)| (k.as_str(), v)).collect();
            mx.len() == my.len()
                && mx
                    .iter()
                    .all(|(k, vx)| my.get(k).is_some_and(|vy| value_eq(vx, vy)))
        }
        _ => false,
    }
}

fn format_default(val: Option<&Value>) -> String {
    match val {
        None => "none".to_string(),
        Some(v) => format!("'{}'", format_value(v)),
    }
}

fn format_value(v: &Value) -> String {
    match v {
        Value::Variable(n) => format!("${n}"),
        Value::Int(s) | Value::Float(s) | Value::Enum(s) => s.clone(),
        Value::String { value, .. } => format!("{value:?}"),
        Value::Boolean(b) => b.to_string(),
        Value::Null => "null".to_string(),
        Value::List(items) => {
            let inner: Vec<String> = items.iter().map(format_value).collect();
            format!("[{}]", inner.join(", "))
        }
        Value::Object(fields) => {
            let mut sorted: Vec<(&str, &Value)> =
                fields.iter().map(|(k, v)| (k.as_str(), v)).collect();
            sorted.sort_by_key(|(k, _)| *k);
            let inner: Vec<String> = sorted
                .into_iter()
                .map(|(k, v)| format!("{k}: {}", format_value(v)))
                .collect();
            format!("{{{}}}", inner.join(", "))
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{build_schema, Source};
    use proptest::prelude::*;

    fn parse_schema(sdl: &str) -> Schema {
        build_schema(&[Source::new("schema.graphql", sdl)]).expect("valid test schema")
    }

    #[test]
    fn identical_schemas_produce_empty_diff() {
        let sdl = r#"
            enum Role { ADMIN USER }
            interface Node { id: ID! }
            type User implements Node { id: ID! name: String! role: Role! }
            union SearchResult = User
            input UserFilter { name: String = "anon" }
            type Query { user(id: ID!, filter: UserFilter): User }
        "#;
        let a = parse_schema(sdl);
        let b = parse_schema(sdl);
        let report = diff_schemas(&a, &b);
        assert!(report.is_empty());
        assert!(!report.has_breaking_changes);
    }

    #[test]
    fn breaking_changes_all_classified_correctly() {
        let old = parse_schema(
            r#"
            interface Node { id: ID! }
            enum Status { OPEN CLOSED }
            type User implements Node { id: ID! name: String! age: Int }
            type Post implements Node { id: ID! title: String! }
            union Feed = User | Post
            input Filter { q: String, limit: Int }
            type Query {
                user(id: ID!, tag: String): User!
                feed: [Feed!]!
                filterUsers(filter: Filter): [User!]!
            }
        "#,
        );
        let new = parse_schema(
            r#"
            interface Node { id: ID! }
            enum Status { OPEN }
            type User { id: ID! name: String }
            union Feed = User
            input Filter { q: String!, mustHave: ID! }
            type Query {
                user(id: ID!, tag: String!, requiredArg: Boolean!): User
                feed: [Feed!]!
                filterUsers(filter: Filter): [User!]!
            }
        "#,
        );
        let report = diff_schemas(&old, &new);
        assert!(report.has_breaking_changes);
        let types: BTreeSet<ChangeType> = report
            .changes
            .iter()
            .filter(|c| c.criticality == Criticality::Breaking)
            .map(|c| c.change_type)
            .collect();
        assert!(types.contains(&ChangeType::TypeRemoved)); // Post removed
        assert!(types.contains(&ChangeType::EnumValueRemoved)); // CLOSED removed
        assert!(types.contains(&ChangeType::UnionMemberRemoved)); // Post removed from Feed
        assert!(types.contains(&ChangeType::ObjectTypeInterfaceRemoved)); // User dropped Node
        assert!(types.contains(&ChangeType::FieldRemoved)); // User.age removed
        assert!(types.contains(&ChangeType::FieldTypeChanged)); // User.name String! -> String, Query.user User! -> User
        assert!(types.contains(&ChangeType::FieldArgumentAdded)); // requiredArg: Boolean!
        assert!(types.contains(&ChangeType::FieldArgumentTypeChanged)); // tag: String -> String!
        assert!(types.contains(&ChangeType::InputFieldAdded)); // mustHave: ID!
        assert!(types.contains(&ChangeType::InputFieldRemoved)); // Filter.limit removed
        assert!(types.contains(&ChangeType::InputFieldTypeChanged)); // Filter.q String -> String!
    }

    #[test]
    fn dangerous_and_safe_changes_do_not_trigger_breaking() {
        let old = parse_schema(
            r#"
            enum Status { OPEN }
            type User { id: ID! bio: String }
            type Post { id: ID! }
            union Search = User
            input Filter { limit: Int = 10 }
            type Query {
                user(id: ID!, page: Int = 1): User
                search(filter: Filter): [Search!]!
            }
        "#,
        );
        let new = parse_schema(
            r#"
            enum Status { OPEN ARCHIVED }
            """A registered user"""
            type User {
                id: ID!
                bio: String @deprecated(reason: "Use summary")
                summary: String
            }
            type Post { id: ID! }
            union Search = User | Post
            input Filter { limit: Int = 25, cursor: String }
            type Query {
                user(id: ID, page: Int = 2, includeInactive: Boolean = false): User!
                search(filter: Filter): [Search!]!
            }
        "#,
        );
        let report = diff_schemas(&old, &new);
        assert!(
            !report.has_breaking_changes,
            "unexpected breaking changes: {:?}",
            report.changes
        );
        assert!(report.dangerous_count >= 4);
        assert!(report.safe_count >= 5);

        let dangerous: BTreeSet<ChangeType> = report
            .changes
            .iter()
            .filter(|c| c.criticality == Criticality::Dangerous)
            .map(|c| c.change_type)
            .collect();
        assert!(dangerous.contains(&ChangeType::EnumValueAdded));
        assert!(dangerous.contains(&ChangeType::UnionMemberAdded));
        assert!(dangerous.contains(&ChangeType::InputFieldDefaultChanged));
        assert!(dangerous.contains(&ChangeType::FieldArgumentDefaultChanged));

        let safe: BTreeSet<ChangeType> = report
            .changes
            .iter()
            .filter(|c| c.criticality == Criticality::Safe)
            .map(|c| c.change_type)
            .collect();
        assert!(safe.contains(&ChangeType::FieldAdded));
        assert!(safe.contains(&ChangeType::TypeDescriptionAdded));
        assert!(safe.contains(&ChangeType::FieldDeprecationAdded));
        assert!(safe.contains(&ChangeType::FieldTypeChanged)); // User -> User!
        assert!(safe.contains(&ChangeType::FieldArgumentTypeChanged)); // id: ID! -> ID
        assert!(safe.contains(&ChangeType::FieldArgumentAdded)); // optional arg
        assert!(safe.contains(&ChangeType::InputFieldAdded)); // optional input field
    }

    #[test]
    fn type_kind_change_and_one_of_are_breaking() {
        let old = parse_schema(
            r#"
            type Foo { id: ID! }
            input Lookup { id: ID, email: String }
            type Query { foo(by: Lookup): Foo }
        "#,
        );
        let new = parse_schema(
            r#"
            interface Foo { id: ID! }
            input Lookup @oneOf { id: ID, email: String }
            type Query { foo(by: Lookup): Foo }
        "#,
        );
        let report = diff_schemas(&old, &new);
        assert!(report.has_breaking_changes);
        let kinds: BTreeSet<ChangeType> = report.changes.iter().map(|c| c.change_type).collect();
        assert!(kinds.contains(&ChangeType::TypeKindChanged));
        assert!(kinds.contains(&ChangeType::InputObjectOneOfAdded));
    }

    fn arb_ident() -> impl Strategy<Value = String> {
        prop::string::string_regex("[A-Z][a-z]{2,8}").expect("valid regex")
    }

    fn arb_field_name() -> impl Strategy<Value = String> {
        prop::string::string_regex("[a-z][a-z]{2,8}").expect("valid regex")
    }

    fn arb_scalar() -> impl Strategy<Value = &'static str> {
        prop_oneof![
            Just("ID"),
            Just("String"),
            Just("Int"),
            Just("Float"),
            Just("Boolean"),
        ]
    }

    proptest! {
        #[test]
        fn prop_diff_is_reflexive_and_order_independent(
            type_name in arb_ident(),
            f1 in arb_field_name(),
            f2 in arb_field_name(),
            s1 in arb_scalar(),
            s2 in arb_scalar(),
            non_null in any::<bool>(),
        ) {
            prop_assume!(f1 != f2);
            prop_assume!(type_name != "Query" && type_name != "Mutation" && type_name != "Subscription");
            let bang = if non_null { "!" } else { "" };
            let sdl_a = format!(
                "type {type_name} {{ {f1}: {s1}{bang} {f2}: {s2} }}\ntype Query {{ item: {type_name} }}"
            );
            let sdl_b = format!(
                "type Query {{ item: {type_name} }}\ntype {type_name} {{ {f2}: {s2} {f1}: {s1}{bang} }}"
            );
            let sa = parse_schema(&sdl_a);
            let sb = parse_schema(&sdl_b);
            prop_assert!(diff_schemas(&sa, &sa).is_empty());
            prop_assert!(diff_schemas(&sa, &sb).is_empty());
        }

        #[test]
        fn prop_removing_field_or_widening_return_is_always_breaking(
            f1 in arb_field_name(),
            f2 in arb_field_name(),
            s1 in arb_scalar(),
            s2 in arb_scalar(),
        ) {
            prop_assume!(f1 != f2);
            let old = parse_schema(&format!(
                "type Query {{ {f1}: {s1}! {f2}: {s2} }}"
            ));
            let removed = parse_schema(&format!(
                "type Query {{ {f1}: {s1}! }}"
            ));
            let widened = parse_schema(&format!(
                "type Query {{ {f1}: {s1} {f2}: {s2} }}"
            ));
            let r_rem = diff_schemas(&old, &removed);
            prop_assert!(r_rem.has_breaking_changes);
            prop_assert!(r_rem.changes.iter().any(|c| c.change_type == ChangeType::FieldRemoved && c.criticality == Criticality::Breaking));

            let r_wid = diff_schemas(&old, &widened);
            prop_assert!(r_wid.has_breaking_changes);
            prop_assert!(r_wid.changes.iter().any(|c| c.change_type == ChangeType::FieldTypeChanged && c.criticality == Criticality::Breaking));
        }

        #[test]
        fn prop_adding_nullable_field_and_deprecation_is_always_safe(
            f1 in arb_field_name(),
            f2 in arb_field_name(),
            s1 in arb_scalar(),
            s2 in arb_scalar(),
        ) {
            prop_assume!(f1 != f2);
            let old = parse_schema(&format!(
                "type Query {{ {f1}: {s1} }}"
            ));
            let new = parse_schema(&format!(
                "\"\"\"Root query\"\"\" type Query {{ {f1}: {s1} @deprecated(reason: \"old\") {f2}: {s2} }}"
            ));
            let report = diff_schemas(&old, &new);
            prop_assert!(!report.has_breaking_changes);
            prop_assert_eq!(report.dangerous_count, 0);
            prop_assert!(report.safe_count >= 3);
        }

        #[test]
        fn prop_adding_enum_value_is_dangerous_not_breaking(
            e1 in "[A-Z]{3,8}",
            e2 in "[A-Z]{3,8}",
        ) {
            prop_assume!(e1 != e2);
            let old = parse_schema(&format!(
                "enum E {{ {e1} }} type Query {{ e: E }}"
            ));
            let new = parse_schema(&format!(
                "enum E {{ {e1} {e2} }} type Query {{ e: E }}"
            ));
            let report = diff_schemas(&old, &new);
            prop_assert!(!report.has_breaking_changes);
            prop_assert_eq!(report.dangerous_count, 1);
            prop_assert_eq!(report.changes[0].change_type, ChangeType::EnumValueAdded);
        }
    }
}
