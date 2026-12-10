/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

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
    "\n  query ActivityFeed($since: DateTime!) {\n    activity(since: $since) {\n      __typename\n      ... on Workspace {\n        ...WorkspaceSummary\n      }\n      ... on Deployment {\n        id\n        commitSha\n        createdAt\n      }\n    }\n  }\n": typeof types.ActivityFeedDocument,
    "\n  mutation RenameWorkspace($id: ID!, $name: String!) {\n    renameWorkspace(id: $id, name: $name) {\n      ...WorkspaceSummary\n    }\n  }\n": typeof types.RenameWorkspaceDocument,
    "\n  subscription WatchDeployments($workspaceId: ID!) {\n    deploymentEvents(workspaceId: $workspaceId) {\n      id\n      workspaceId\n      commitSha\n      createdAt\n    }\n  }\n": typeof types.WatchDeploymentsDocument,
    "\n  query FetchWorkspace($by: LookupWorkspaceInput!) {\n    workspace(by: $by) {\n      ...WorkspaceSummary\n      metadata\n    }\n  }\n": typeof types.FetchWorkspaceDocument,
    "fragment WorkspaceSummary on Workspace {\n  id\n  slug\n  name\n  plan\n  createdAt\n}": typeof types.WorkspaceSummaryFragmentDoc,
};
const documents: Documents = {
    "\n  query ActivityFeed($since: DateTime!) {\n    activity(since: $since) {\n      __typename\n      ... on Workspace {\n        ...WorkspaceSummary\n      }\n      ... on Deployment {\n        id\n        commitSha\n        createdAt\n      }\n    }\n  }\n": types.ActivityFeedDocument,
    "\n  mutation RenameWorkspace($id: ID!, $name: String!) {\n    renameWorkspace(id: $id, name: $name) {\n      ...WorkspaceSummary\n    }\n  }\n": types.RenameWorkspaceDocument,
    "\n  subscription WatchDeployments($workspaceId: ID!) {\n    deploymentEvents(workspaceId: $workspaceId) {\n      id\n      workspaceId\n      commitSha\n      createdAt\n    }\n  }\n": types.WatchDeploymentsDocument,
    "\n  query FetchWorkspace($by: LookupWorkspaceInput!) {\n    workspace(by: $by) {\n      ...WorkspaceSummary\n      metadata\n    }\n  }\n": types.FetchWorkspaceDocument,
    "fragment WorkspaceSummary on Workspace {\n  id\n  slug\n  name\n  plan\n  createdAt\n}": types.WorkspaceSummaryFragmentDoc,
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
export function graphql(source: "\n  query ActivityFeed($since: DateTime!) {\n    activity(since: $since) {\n      __typename\n      ... on Workspace {\n        ...WorkspaceSummary\n      }\n      ... on Deployment {\n        id\n        commitSha\n        createdAt\n      }\n    }\n  }\n"): (typeof documents)["\n  query ActivityFeed($since: DateTime!) {\n    activity(since: $since) {\n      __typename\n      ... on Workspace {\n        ...WorkspaceSummary\n      }\n      ... on Deployment {\n        id\n        commitSha\n        createdAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RenameWorkspace($id: ID!, $name: String!) {\n    renameWorkspace(id: $id, name: $name) {\n      ...WorkspaceSummary\n    }\n  }\n"): (typeof documents)["\n  mutation RenameWorkspace($id: ID!, $name: String!) {\n    renameWorkspace(id: $id, name: $name) {\n      ...WorkspaceSummary\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription WatchDeployments($workspaceId: ID!) {\n    deploymentEvents(workspaceId: $workspaceId) {\n      id\n      workspaceId\n      commitSha\n      createdAt\n    }\n  }\n"): (typeof documents)["\n  subscription WatchDeployments($workspaceId: ID!) {\n    deploymentEvents(workspaceId: $workspaceId) {\n      id\n      workspaceId\n      commitSha\n      createdAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query FetchWorkspace($by: LookupWorkspaceInput!) {\n    workspace(by: $by) {\n      ...WorkspaceSummary\n      metadata\n    }\n  }\n"): (typeof documents)["\n  query FetchWorkspace($by: LookupWorkspaceInput!) {\n    workspace(by: $by) {\n      ...WorkspaceSummary\n      metadata\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment WorkspaceSummary on Workspace {\n  id\n  slug\n  name\n  plan\n  createdAt\n}"): (typeof documents)["fragment WorkspaceSummary on Workspace {\n  id\n  slug\n  name\n  plan\n  createdAt\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;