//! Clean-room Rust emitter for `@graphql-codegen/typescript-react-apollo` (Apollo Client React
//! hooks: `use*Query`, `use*LazyQuery`, `use*Mutation`, `use*Subscription`).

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

/// Emits `@graphql-codegen/typescript-react-apollo` output.
///
/// When `include_documents` is `true` (standalone plugin usage without `typed-document-node`),
/// also emits the typed `DocumentNode` constants referenced by each React hook.
pub fn react_apollo_plugin(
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

    if operations.is_empty() || !cfg.with_hooks_enabled() {
        return Ok(PluginOutput {
            prepend,
            content: parts.join("\n"),
            append: Vec::new(),
        });
    }

    let common_from = cfg
        .apollo_react_common_import_from
        .as_deref()
        .unwrap_or("@apollo/client");
    let hooks_from = cfg
        .apollo_react_hooks_import_from
        .as_deref()
        .unwrap_or(common_from);

    prepend.push(format!("import * as Apollo from '{common_from}';"));
    let hooks_ns = if hooks_from == common_from {
        "Apollo"
    } else {
        prepend.push(format!("import * as ApolloReactHooks from '{hooks_from}';"));
        "ApolloReactHooks"
    };

    parts.push("const defaultOptions = {} as const;".to_string());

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
                let hook_res =
                    convert_name_with_opts(cfg, op_name, "", "QueryHookResult", true, true);
                let lazy_hook_res =
                    convert_name_with_opts(cfg, op_name, "", "LazyQueryHookResult", true, true);
                let query_res = convert_name_with_opts(cfg, op_name, "", "QueryResult", true, true);

                let base_opts_param = if required_vars {
                    format!(
                        "baseOptions: {hooks_ns}.QueryHookOptions<{result_type}, {vars_type}> & ({{ variables: {vars_type}; skip?: boolean; }} | {{ skip: boolean; }})"
                    )
                } else {
                    format!("baseOptions?: {hooks_ns}.QueryHookOptions<{result_type}, {vars_type}>")
                };

                parts.push(format!(
                    "export function {fn_name}({base_opts_param}) {{\n  const options = {{ ...defaultOptions, ...baseOptions }};\n  return {hooks_ns}.useQuery<{result_type}, {vars_type}>({doc_var}, options);\n}}\nexport function {lazy_fn_name}(baseOptions?: {hooks_ns}.LazyQueryHookOptions<{result_type}, {vars_type}>) {{\n  const options = {{ ...defaultOptions, ...baseOptions }};\n  return {hooks_ns}.useLazyQuery<{result_type}, {vars_type}>({doc_var}, options);\n}}\nexport type {hook_res} = ReturnType<typeof {fn_name}>;\nexport type {lazy_hook_res} = ReturnType<typeof {lazy_fn_name}>;\nexport type {query_res} = Apollo.QueryResult<{result_type}, {vars_type}>;"
                ));
            }
            OperationKind::Mutation => {
                let fn_name = format!(
                    "use{}",
                    convert_name_with_opts(cfg, op_name, "", "Mutation", false, false)
                );
                let mut_fn_type =
                    convert_name_with_opts(cfg, op_name, "", "MutationFn", true, true);
                let hook_res =
                    convert_name_with_opts(cfg, op_name, "", "MutationHookResult", true, true);
                let mut_res =
                    convert_name_with_opts(cfg, op_name, "", "MutationResult", true, true);
                let mut_opts =
                    convert_name_with_opts(cfg, op_name, "", "MutationOptions", true, true);

                parts.push(format!(
                    "export type {mut_fn_type} = Apollo.MutationFunction<{result_type}, {vars_type}>;\nexport function {fn_name}(baseOptions?: {hooks_ns}.MutationHookOptions<{result_type}, {vars_type}>) {{\n  const options = {{ ...defaultOptions, ...baseOptions }};\n  return {hooks_ns}.useMutation<{result_type}, {vars_type}>({doc_var}, options);\n}}\nexport type {hook_res} = ReturnType<typeof {fn_name}>;\nexport type {mut_res} = Apollo.MutationResult<{result_type}>;\nexport type {mut_opts} = Apollo.BaseMutationOptions<{result_type}, {vars_type}>;"
                ));
            }
            OperationKind::Subscription => {
                let fn_name = format!(
                    "use{}",
                    convert_name_with_opts(cfg, op_name, "", "Subscription", false, false)
                );
                let hook_res =
                    convert_name_with_opts(cfg, op_name, "", "SubscriptionHookResult", true, true);
                let sub_res =
                    convert_name_with_opts(cfg, op_name, "", "SubscriptionResult", true, true);

                let base_opts_param = if required_vars {
                    format!(
                        "baseOptions: {hooks_ns}.SubscriptionHookOptions<{result_type}, {vars_type}> & ({{ variables: {vars_type}; skip?: boolean; }} | {{ skip: boolean; }})"
                    )
                } else {
                    format!(
                        "baseOptions?: {hooks_ns}.SubscriptionHookOptions<{result_type}, {vars_type}>"
                    )
                };

                parts.push(format!(
                    "export function {fn_name}({base_opts_param}) {{\n  const options = {{ ...defaultOptions, ...baseOptions }};\n  return {hooks_ns}.useSubscription<{result_type}, {vars_type}>({doc_var}, options);\n}}\nexport type {hook_res} = ReturnType<typeof {fn_name}>;\nexport type {sub_res} = Apollo.SubscriptionResult<{result_type}>;"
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
