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
    "\n  mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {\n    scaleEndpoint(target: $target, minReplicas: $minReplicas) { ...EndpointInfo }\n  }\n": typeof types.ScaleMlEndpointDocument,
    "fragment EndpointInfo on InferenceEndpoint { id region modelName state tokensProcessed updatedAt }": typeof types.EndpointInfoFragmentDoc,
    "\n  query ListInferenceEndpoints($first: Int = 20) {\n    endpoints(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...EndpointInfo config } }\n    }\n  }\n": typeof types.ListInferenceEndpointsDocument,
    "query RecentMlTraces($endpointId: ID!, $limit: Int = 25) {\n  recentTraces(endpointId: $endpointId, limit: $limit) {\n    id\n    latencyMs\n    tokenCount\n    recordedAt\n  }\n}\n\nsubscription StreamMlTraces($endpointId: ID!) {\n  traceStream(endpointId: $endpointId) {\n    id\n    latencyMs\n    tokenCount\n  }\n}": typeof types.RecentMlTracesDocument,
};
const documents: Documents = {
    "\n  mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {\n    scaleEndpoint(target: $target, minReplicas: $minReplicas) { ...EndpointInfo }\n  }\n": types.ScaleMlEndpointDocument,
    "fragment EndpointInfo on InferenceEndpoint { id region modelName state tokensProcessed updatedAt }": types.EndpointInfoFragmentDoc,
    "\n  query ListInferenceEndpoints($first: Int = 20) {\n    endpoints(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...EndpointInfo config } }\n    }\n  }\n": types.ListInferenceEndpointsDocument,
    "query RecentMlTraces($endpointId: ID!, $limit: Int = 25) {\n  recentTraces(endpointId: $endpointId, limit: $limit) {\n    id\n    latencyMs\n    tokenCount\n    recordedAt\n  }\n}\n\nsubscription StreamMlTraces($endpointId: ID!) {\n  traceStream(endpointId: $endpointId) {\n    id\n    latencyMs\n    tokenCount\n  }\n}": types.RecentMlTracesDocument,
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
export function graphql(source: "\n  mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {\n    scaleEndpoint(target: $target, minReplicas: $minReplicas) { ...EndpointInfo }\n  }\n"): (typeof documents)["\n  mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {\n    scaleEndpoint(target: $target, minReplicas: $minReplicas) { ...EndpointInfo }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment EndpointInfo on InferenceEndpoint { id region modelName state tokensProcessed updatedAt }"): (typeof documents)["fragment EndpointInfo on InferenceEndpoint { id region modelName state tokensProcessed updatedAt }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListInferenceEndpoints($first: Int = 20) {\n    endpoints(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...EndpointInfo config } }\n    }\n  }\n"): (typeof documents)["\n  query ListInferenceEndpoints($first: Int = 20) {\n    endpoints(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...EndpointInfo config } }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query RecentMlTraces($endpointId: ID!, $limit: Int = 25) {\n  recentTraces(endpointId: $endpointId, limit: $limit) {\n    id\n    latencyMs\n    tokenCount\n    recordedAt\n  }\n}\n\nsubscription StreamMlTraces($endpointId: ID!) {\n  traceStream(endpointId: $endpointId) {\n    id\n    latencyMs\n    tokenCount\n  }\n}"): (typeof documents)["query RecentMlTraces($endpointId: ID!, $limit: Int = 25) {\n  recentTraces(endpointId: $endpointId, limit: $limit) {\n    id\n    latencyMs\n    tokenCount\n    recordedAt\n  }\n}\n\nsubscription StreamMlTraces($endpointId: ID!) {\n  traceStream(endpointId: $endpointId) {\n    id\n    latencyMs\n    tokenCount\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;