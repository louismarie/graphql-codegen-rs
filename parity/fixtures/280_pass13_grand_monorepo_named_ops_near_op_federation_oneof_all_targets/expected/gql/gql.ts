/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "fragment TenantCard on Tenant {\n  id\n  slug\n  region\n  monthlyBudget\n  createdAt\n}": typeof types.TenantCardFragmentDoc,
    "\n  mutation UpdateTenantBudget($lookup: TenantLookup!, $monthlyBudget: Money!) {\n    updateBudget(lookup: $lookup, monthlyBudget: $monthlyBudget) {\n      ...TenantCard\n    }\n  }\n": typeof types.UpdateTenantBudgetDocument,
    "\n  subscription WatchTenant($id: ID!) {\n    tenantUpdated(id: $id) {\n      ...TenantCard\n    }\n  }\n": typeof types.WatchTenantDocument,
    "\n  query FindTenant($lookup: TenantLookup!) {\n    tenant(lookup: $lookup) {\n      ...TenantCard\n    }\n  }\n": typeof types.FindTenantDocument,
    "\n  query ListTenants($first: Int!, $after: String) {\n    tenants(first: $first, after: $after) {\n      edges @stream(initialCount: 5, label: \"tenantEdges\") {\n        cursor\n        node {\n          ...TenantCard @defer(label: \"tenantCard\")\n        }\n      }\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n    }\n  }\n": typeof types.ListTenantsDocument,
};
const documents: Documents = {
    "fragment TenantCard on Tenant {\n  id\n  slug\n  region\n  monthlyBudget\n  createdAt\n}": types.TenantCardFragmentDoc,
    "\n  mutation UpdateTenantBudget($lookup: TenantLookup!, $monthlyBudget: Money!) {\n    updateBudget(lookup: $lookup, monthlyBudget: $monthlyBudget) {\n      ...TenantCard\n    }\n  }\n": types.UpdateTenantBudgetDocument,
    "\n  subscription WatchTenant($id: ID!) {\n    tenantUpdated(id: $id) {\n      ...TenantCard\n    }\n  }\n": types.WatchTenantDocument,
    "\n  query FindTenant($lookup: TenantLookup!) {\n    tenant(lookup: $lookup) {\n      ...TenantCard\n    }\n  }\n": types.FindTenantDocument,
    "\n  query ListTenants($first: Int!, $after: String) {\n    tenants(first: $first, after: $after) {\n      edges @stream(initialCount: 5, label: \"tenantEdges\") {\n        cursor\n        node {\n          ...TenantCard @defer(label: \"tenantCard\")\n        }\n      }\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n    }\n  }\n": types.ListTenantsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment TenantCard on Tenant {\n  id\n  slug\n  region\n  monthlyBudget\n  createdAt\n}"): (typeof documents)["fragment TenantCard on Tenant {\n  id\n  slug\n  region\n  monthlyBudget\n  createdAt\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateTenantBudget($lookup: TenantLookup!, $monthlyBudget: Money!) {\n    updateBudget(lookup: $lookup, monthlyBudget: $monthlyBudget) {\n      ...TenantCard\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateTenantBudget($lookup: TenantLookup!, $monthlyBudget: Money!) {\n    updateBudget(lookup: $lookup, monthlyBudget: $monthlyBudget) {\n      ...TenantCard\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription WatchTenant($id: ID!) {\n    tenantUpdated(id: $id) {\n      ...TenantCard\n    }\n  }\n"): (typeof documents)["\n  subscription WatchTenant($id: ID!) {\n    tenantUpdated(id: $id) {\n      ...TenantCard\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query FindTenant($lookup: TenantLookup!) {\n    tenant(lookup: $lookup) {\n      ...TenantCard\n    }\n  }\n"): (typeof documents)["\n  query FindTenant($lookup: TenantLookup!) {\n    tenant(lookup: $lookup) {\n      ...TenantCard\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListTenants($first: Int!, $after: String) {\n    tenants(first: $first, after: $after) {\n      edges @stream(initialCount: 5, label: \"tenantEdges\") {\n        cursor\n        node {\n          ...TenantCard @defer(label: \"tenantCard\")\n        }\n      }\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListTenants($first: Int!, $after: String) {\n    tenants(first: $first, after: $after) {\n      edges @stream(initialCount: 5, label: \"tenantEdges\") {\n        cursor\n        node {\n          ...TenantCard @defer(label: \"tenantCard\")\n        }\n      }\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;