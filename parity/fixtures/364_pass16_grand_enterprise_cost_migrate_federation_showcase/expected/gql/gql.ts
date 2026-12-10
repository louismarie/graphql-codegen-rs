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
    "\n  query LoadPlatformFeed($limit: Int = 10) {\n    platformFeed(limit: $limit) {\n      __typename\n      ... on ServiceCluster { ...GrandClusterCard }\n      ... on IncidentNotice { id summary createdAt }\n    }\n  }\n": typeof types.LoadPlatformFeedDocument,
    "\n  fragment GrandClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n": typeof types.GrandClusterCardFragmentDoc,
    "\n  query ListGrandClusters($first: Int = 20) {\n    clusters(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...GrandClusterCard\n          metrics(limit: 10) { id operationName staticCost measuredAt }\n        }\n      }\n    }\n  }\n": typeof types.ListGrandClustersDocument,
    "subscription WatchGrandCostEvents($clusterId: ID!) {\n  clusterCostEvents(clusterId: $clusterId) {\n    id\n    operationName\n    staticCost\n    measuredAt\n  }\n}": typeof types.WatchGrandCostEventsDocument,
    "\n  mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...GrandClusterCard }\n  }\n": typeof types.AllocateClusterQuotaDocument,
};
const documents: Documents = {
    "\n  query LoadPlatformFeed($limit: Int = 10) {\n    platformFeed(limit: $limit) {\n      __typename\n      ... on ServiceCluster { ...GrandClusterCard }\n      ... on IncidentNotice { id summary createdAt }\n    }\n  }\n": types.LoadPlatformFeedDocument,
    "\n  fragment GrandClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n": types.GrandClusterCardFragmentDoc,
    "\n  query ListGrandClusters($first: Int = 20) {\n    clusters(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...GrandClusterCard\n          metrics(limit: 10) { id operationName staticCost measuredAt }\n        }\n      }\n    }\n  }\n": types.ListGrandClustersDocument,
    "subscription WatchGrandCostEvents($clusterId: ID!) {\n  clusterCostEvents(clusterId: $clusterId) {\n    id\n    operationName\n    staticCost\n    measuredAt\n  }\n}": types.WatchGrandCostEventsDocument,
    "\n  mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...GrandClusterCard }\n  }\n": types.AllocateClusterQuotaDocument,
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
export function graphql(source: "\n  query LoadPlatformFeed($limit: Int = 10) {\n    platformFeed(limit: $limit) {\n      __typename\n      ... on ServiceCluster { ...GrandClusterCard }\n      ... on IncidentNotice { id summary createdAt }\n    }\n  }\n"): (typeof documents)["\n  query LoadPlatformFeed($limit: Int = 10) {\n    platformFeed(limit: $limit) {\n      __typename\n      ... on ServiceCluster { ...GrandClusterCard }\n      ... on IncidentNotice { id summary createdAt }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment GrandClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n"): (typeof documents)["\n  fragment GrandClusterCard on ServiceCluster {\n    id\n    name\n    region\n    tier\n    monthlyCost\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListGrandClusters($first: Int = 20) {\n    clusters(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...GrandClusterCard\n          metrics(limit: 10) { id operationName staticCost measuredAt }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListGrandClusters($first: Int = 20) {\n    clusters(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...GrandClusterCard\n          metrics(limit: 10) { id operationName staticCost measuredAt }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchGrandCostEvents($clusterId: ID!) {\n  clusterCostEvents(clusterId: $clusterId) {\n    id\n    operationName\n    staticCost\n    measuredAt\n  }\n}"): (typeof documents)["subscription WatchGrandCostEvents($clusterId: ID!) {\n  clusterCostEvents(clusterId: $clusterId) {\n    id\n    operationName\n    staticCost\n    measuredAt\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...GrandClusterCard }\n  }\n"): (typeof documents)["\n  mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {\n    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...GrandClusterCard }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;