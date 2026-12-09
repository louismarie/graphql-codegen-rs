//! Clean-room Rust emitter for `@graphql-codegen/typescript-vue-apollo` (Vue 3
//! `@vue/apollo-composable` typed composables: `use*Query`, `use*LazyQuery`, `use*Mutation`,
//! `use*Subscription`).

use crate::ast::{Definition, Document, OperationDefinition, OperationKind};
use crate::config::CodegenConfig;
use crate::naming::{convert_name_with_opts, operation_type_suffix, operation_variable_name};
use crate::schema::Schema;
use crate::typed_document_node::typed_document_node_plugin;
use crate::{CodegenError, PluginOutput};

fn has_required_variables(op: &OperationDefinition) -> bool {
    op.variable_definitions
        .iter()
        .any(|v| v.ty.is_non_null() && v.default_value.is_none())
}

fn res_type_ref(cfg: &CodegenConfig, name: &str) -> String {
    if cfg.import_operation_types_from.is_some() {
        format!("Types.{name}")
    } else {
        name.to_string()
    }
}

/// Emits `@graphql-codegen/typescript-vue-apollo` output.
///
/// When `include_documents` is `true` (standalone plugin usage without `typed-document-node`),
/// also emits the typed `DocumentNode` constants referenced by each composable.
pub fn vue_apollo_plugin(
    schema: &Schema,
    documents: &[Document],
    cfg: &CodegenConfig,
    include_documents: bool,
) -> Result<PluginOutput, CodegenError> {
    let mut prepend: Vec<String> = Vec::new();
    let mut parts: Vec<String> = Vec::new();

    if include_documents {
        let tdn = typed_document_node_plugin(schema, documents, cfg)?;
        prepend.extend(tdn.prepend);
        if !tdn.content.is_empty() {
            parts.push(tdn.content);
        }
    }

    let operations: Vec<&OperationDefinition> = documents
        .iter()
        .flat_map(|d| d.definitions.iter())
        .filter_map(|def| match def {
            Definition::Operation(op) if op.name.is_some() => Some(op),
            _ => None,
        })
        .collect();

    if operations.is_empty() || !cfg.with_composition_functions_enabled() {
        return Ok(PluginOutput {
            prepend,
            content: parts.join("\n"),
            append: Vec::new(),
        });
    }

    let vue_apollo_from = cfg
        .vue_apollo_composable_import_from
        .as_deref()
        .unwrap_or("@vue/apollo-composable");
    let vue_api_from = cfg
        .vue_composition_api_import_from
        .as_deref()
        .unwrap_or("vue");

    prepend.push(format!(
        "import * as VueApolloComposable from '{vue_apollo_from}';"
    ));
    prepend.push(format!(
        "import * as VueCompositionApi from '{vue_api_from}';"
    ));

    parts.push("export type ReactiveFunction<TParam> = () => TParam;".to_string());

    for op in operations {
        let Some(op_name) = op.name.as_deref() else {
            continue;
        };
        let doc_var = operation_variable_name(cfg, op_name);
        let op_suffix = operation_type_suffix(cfg, op_name, op.kind.pascal());
        let result_suffix = format!("{op_suffix}{}", cfg.operation_result_suffix);
        let vars_suffix = format!("{op_suffix}Variables");
        let result_type = res_type_ref(
            cfg,
            &convert_name_with_opts(cfg, op_name, "", &result_suffix, true, true),
        );
        let vars_type = res_type_ref(
            cfg,
            &convert_name_with_opts(cfg, op_name, "", &vars_suffix, true, true),
        );
        let required_vars = has_required_variables(op);
        let has_any_vars = !op.variable_definitions.is_empty();

        match op.kind {
            OperationKind::Query => {
                let fn_name = format!(
                    "use{}",
                    convert_name_with_opts(cfg, op_name, "", "Query", false, false)
                );
                let lazy_fn_name = format!(
                    "use{}",
                    convert_name_with_opts(cfg, op_name, "", "LazyQuery", false, false)
                );
                let result_alias = convert_name_with_opts(
                    cfg,
                    op_name,
                    "",
                    "QueryCompositionFunctionResult",
                    true,
                    true,
                );
                let opts_type = format!(
                    "VueApolloComposable.UseQueryOptions<{result_type}, {vars_type}> | VueCompositionApi.Ref<VueApolloComposable.UseQueryOptions<{result_type}, {vars_type}>> | ReactiveFunction<VueApolloComposable.UseQueryOptions<{result_type}, {vars_type}>>"
                );
                let vars_param_type = format!(
                    "{vars_type} | VueCompositionApi.Ref<{vars_type}> | ReactiveFunction<{vars_type}>"
                );

                let query_fn = if !has_any_vars {
                    format!(
                        "export function {fn_name}(options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useQuery<{result_type}, {vars_type}>({doc_var}, {{}}, options);\n}}"
                    )
                } else if required_vars {
                    format!(
                        "export function {fn_name}(variables: {vars_param_type}, options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useQuery<{result_type}, {vars_type}>({doc_var}, variables, options);\n}}"
                    )
                } else {
                    format!(
                        "export function {fn_name}(variables: {vars_param_type} = {{}}, options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useQuery<{result_type}, {vars_type}>({doc_var}, variables, options);\n}}"
                    )
                };

                let lazy_fn = if !has_any_vars {
                    format!(
                        "export function {lazy_fn_name}(options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useLazyQuery<{result_type}, {vars_type}>({doc_var}, {{}}, options);\n}}"
                    )
                } else {
                    format!(
                        "export function {lazy_fn_name}(variables?: {vars_param_type}, options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useLazyQuery<{result_type}, {vars_type}>({doc_var}, variables, options);\n}}"
                    )
                };

                parts.push(format!(
                    "{query_fn}\n{lazy_fn}\nexport type {result_alias} = VueApolloComposable.UseQueryReturn<{result_type}, {vars_type}>;"
                ));
            }
            OperationKind::Mutation => {
                let fn_name = format!(
                    "use{}",
                    convert_name_with_opts(cfg, op_name, "", "Mutation", false, false)
                );
                let result_alias = convert_name_with_opts(
                    cfg,
                    op_name,
                    "",
                    "MutationCompositionFunctionResult",
                    true,
                    true,
                );
                let opts_type = format!(
                    "VueApolloComposable.UseMutationOptions<{result_type}, {vars_type}> | ReactiveFunction<VueApolloComposable.UseMutationOptions<{result_type}, {vars_type}>>"
                );
                parts.push(format!(
                    "export function {fn_name}(options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useMutation<{result_type}, {vars_type}>({doc_var}, options);\n}}\nexport type {result_alias} = VueApolloComposable.UseMutationReturn<{result_type}, {vars_type}>;"
                ));
            }
            OperationKind::Subscription => {
                let fn_name = format!(
                    "use{}",
                    convert_name_with_opts(cfg, op_name, "", "Subscription", false, false)
                );
                let result_alias = convert_name_with_opts(
                    cfg,
                    op_name,
                    "",
                    "SubscriptionCompositionFunctionResult",
                    true,
                    true,
                );
                let opts_type = format!(
                    "VueApolloComposable.UseSubscriptionOptions<{result_type}, {vars_type}> | VueCompositionApi.Ref<VueApolloComposable.UseSubscriptionOptions<{result_type}, {vars_type}>> | ReactiveFunction<VueApolloComposable.UseSubscriptionOptions<{result_type}, {vars_type}>>"
                );
                let vars_param_type = format!(
                    "{vars_type} | VueCompositionApi.Ref<{vars_type}> | ReactiveFunction<{vars_type}>"
                );
                let sub_fn = if !has_any_vars {
                    format!(
                        "export function {fn_name}(options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useSubscription<{result_type}, {vars_type}>({doc_var}, {{}}, options);\n}}"
                    )
                } else if required_vars {
                    format!(
                        "export function {fn_name}(variables: {vars_param_type}, options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useSubscription<{result_type}, {vars_type}>({doc_var}, variables, options);\n}}"
                    )
                } else {
                    format!(
                        "export function {fn_name}(variables: {vars_param_type} = {{}}, options: {opts_type} = {{}}) {{\n  return VueApolloComposable.useSubscription<{result_type}, {vars_type}>({doc_var}, variables, options);\n}}"
                    )
                };
                parts.push(format!(
                    "{sub_fn}\nexport type {result_alias} = VueApolloComposable.UseSubscriptionReturn<{result_type}, {vars_type}>;"
                ));
            }
        }
    }

    Ok(PluginOutput {
        prepend,
        content: parts.join("\n\n"),
        append: Vec::new(),
    })
}
