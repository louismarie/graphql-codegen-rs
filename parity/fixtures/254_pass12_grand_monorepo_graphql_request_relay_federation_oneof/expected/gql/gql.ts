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
    "\n  query ListDeployments($service: String!, $first: Int = 20, $after: String) {\n    deployments(service: $service, first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...DeployCard\n          metadata\n        }\n      }\n    }\n  }\n": typeof types.ListDeploymentsDocument,
    "\n  mutation TriggerServiceDeploy($service: String!, $target: DeployTargetInput!, $metadata: JSON) {\n    triggerDeploy(service: $service, target: $target, metadata: $metadata) {\n      ...DeployCard\n    }\n  }\n": typeof types.TriggerServiceDeployDocument,
    "\n  subscription WatchDeployments($service: String!) {\n    deploymentChanged(service: $service) {\n      ...DeployCard\n    }\n  }\n": typeof types.WatchDeploymentsDocument,
    "fragment DeployCard on Deployment {\n  id\n  service\n  state\n  createdAt\n}": typeof types.DeployCardFragmentDoc,
};
const documents: Documents = {
    "\n  query ListDeployments($service: String!, $first: Int = 20, $after: String) {\n    deployments(service: $service, first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...DeployCard\n          metadata\n        }\n      }\n    }\n  }\n": types.ListDeploymentsDocument,
    "\n  mutation TriggerServiceDeploy($service: String!, $target: DeployTargetInput!, $metadata: JSON) {\n    triggerDeploy(service: $service, target: $target, metadata: $metadata) {\n      ...DeployCard\n    }\n  }\n": types.TriggerServiceDeployDocument,
    "\n  subscription WatchDeployments($service: String!) {\n    deploymentChanged(service: $service) {\n      ...DeployCard\n    }\n  }\n": types.WatchDeploymentsDocument,
    "fragment DeployCard on Deployment {\n  id\n  service\n  state\n  createdAt\n}": types.DeployCardFragmentDoc,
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
export function graphql(source: "\n  query ListDeployments($service: String!, $first: Int = 20, $after: String) {\n    deployments(service: $service, first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...DeployCard\n          metadata\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListDeployments($service: String!, $first: Int = 20, $after: String) {\n    deployments(service: $service, first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...DeployCard\n          metadata\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation TriggerServiceDeploy($service: String!, $target: DeployTargetInput!, $metadata: JSON) {\n    triggerDeploy(service: $service, target: $target, metadata: $metadata) {\n      ...DeployCard\n    }\n  }\n"): (typeof documents)["\n  mutation TriggerServiceDeploy($service: String!, $target: DeployTargetInput!, $metadata: JSON) {\n    triggerDeploy(service: $service, target: $target, metadata: $metadata) {\n      ...DeployCard\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription WatchDeployments($service: String!) {\n    deploymentChanged(service: $service) {\n      ...DeployCard\n    }\n  }\n"): (typeof documents)["\n  subscription WatchDeployments($service: String!) {\n    deploymentChanged(service: $service) {\n      ...DeployCard\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment DeployCard on Deployment {\n  id\n  service\n  state\n  createdAt\n}"): (typeof documents)["fragment DeployCard on Deployment {\n  id\n  service\n  state\n  createdAt\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;