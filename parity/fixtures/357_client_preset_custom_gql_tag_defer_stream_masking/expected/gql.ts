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
    "\n  fragment ClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n": typeof types.ClusterCardFragmentDoc,
    "\n  query LoadClusterIncremental($id: ID!) {\n    cluster(id: $id) {\n      ...ClusterCard\n      ... on ServiceCluster @defer(label: \"metrics\") {\n        metrics(limit: 10) @stream(initialCount: 2) {\n          id\n          operationName\n          staticCost\n          measuredAt\n        }\n      }\n    }\n  }\n": typeof types.LoadClusterIncrementalDocument,
    "\n  mutation SetClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...ClusterCard }\n  }\n": typeof types.SetClusterQuotaDocument,
};
const documents: Documents = {
    "\n  fragment ClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n": types.ClusterCardFragmentDoc,
    "\n  query LoadClusterIncremental($id: ID!) {\n    cluster(id: $id) {\n      ...ClusterCard\n      ... on ServiceCluster @defer(label: \"metrics\") {\n        metrics(limit: 10) @stream(initialCount: 2) {\n          id\n          operationName\n          staticCost\n          measuredAt\n        }\n      }\n    }\n  }\n": types.LoadClusterIncrementalDocument,
    "\n  mutation SetClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...ClusterCard }\n  }\n": types.SetClusterQuotaDocument,
};

/**
 * The gqlDoc function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gqlDoc(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gqlDoc(source: string): unknown;

/**
 * The gqlDoc function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gqlDoc(source: "\n  fragment ClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n"): (typeof documents)["\n  fragment ClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n"];
/**
 * The gqlDoc function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gqlDoc(source: "\n  query LoadClusterIncremental($id: ID!) {\n    cluster(id: $id) {\n      ...ClusterCard\n      ... on ServiceCluster @defer(label: \"metrics\") {\n        metrics(limit: 10) @stream(initialCount: 2) {\n          id\n          operationName\n          staticCost\n          measuredAt\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query LoadClusterIncremental($id: ID!) {\n    cluster(id: $id) {\n      ...ClusterCard\n      ... on ServiceCluster @defer(label: \"metrics\") {\n        metrics(limit: 10) @stream(initialCount: 2) {\n          id\n          operationName\n          staticCost\n          measuredAt\n        }\n      }\n    }\n  }\n"];
/**
 * The gqlDoc function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gqlDoc(source: "\n  mutation SetClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...ClusterCard }\n  }\n"): (typeof documents)["\n  mutation SetClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...ClusterCard }\n  }\n"];

export function gqlDoc(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;