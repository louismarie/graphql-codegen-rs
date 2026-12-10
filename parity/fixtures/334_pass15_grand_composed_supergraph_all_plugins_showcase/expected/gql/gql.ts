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
    "\n  query ListWorkspaces($first: Int = 20, $after: String) {\n    workspaces(first: $first, after: $after) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node { ...WorkspaceCard }\n      }\n    }\n  }\n": typeof types.ListWorkspacesDocument,
    "\n  mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {\n    applyCredit(target: $target, amount: $amount) {\n      id\n      slug\n      monthlySpend\n    }\n  }\n": typeof types.ApplyWorkspaceCreditDocument,
    "subscription WatchWorkspaceEvents($workspaceId: ID!) {\n  workspaceEvents(workspaceId: $workspaceId) {\n    id\n    action\n    actor\n    occurredAt\n  }\n}": typeof types.WatchWorkspaceEventsDocument,
    "\n  fragment WorkspaceCard on Workspace {\n    id\n    slug\n    name\n    plan\n    monthlySpend\n  }\n": typeof types.WorkspaceCardFragmentDoc,
    "\n  query LoadWorkspace($id: ID!) {\n    workspace(id: $id) {\n      ...WorkspaceCard\n      ... @defer(label: \"projects\") {\n        projects { id key title }\n      }\n      recentEvents(limit: 5) @stream(initialCount: 2) {\n        id\n        action\n        actor\n        occurredAt\n      }\n    }\n  }\n": typeof types.LoadWorkspaceDocument,
};
const documents: Documents = {
    "\n  query ListWorkspaces($first: Int = 20, $after: String) {\n    workspaces(first: $first, after: $after) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node { ...WorkspaceCard }\n      }\n    }\n  }\n": types.ListWorkspacesDocument,
    "\n  mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {\n    applyCredit(target: $target, amount: $amount) {\n      id\n      slug\n      monthlySpend\n    }\n  }\n": types.ApplyWorkspaceCreditDocument,
    "subscription WatchWorkspaceEvents($workspaceId: ID!) {\n  workspaceEvents(workspaceId: $workspaceId) {\n    id\n    action\n    actor\n    occurredAt\n  }\n}": types.WatchWorkspaceEventsDocument,
    "\n  fragment WorkspaceCard on Workspace {\n    id\n    slug\n    name\n    plan\n    monthlySpend\n  }\n": types.WorkspaceCardFragmentDoc,
    "\n  query LoadWorkspace($id: ID!) {\n    workspace(id: $id) {\n      ...WorkspaceCard\n      ... @defer(label: \"projects\") {\n        projects { id key title }\n      }\n      recentEvents(limit: 5) @stream(initialCount: 2) {\n        id\n        action\n        actor\n        occurredAt\n      }\n    }\n  }\n": types.LoadWorkspaceDocument,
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
export function graphql(source: "\n  query ListWorkspaces($first: Int = 20, $after: String) {\n    workspaces(first: $first, after: $after) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node { ...WorkspaceCard }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListWorkspaces($first: Int = 20, $after: String) {\n    workspaces(first: $first, after: $after) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node { ...WorkspaceCard }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {\n    applyCredit(target: $target, amount: $amount) {\n      id\n      slug\n      monthlySpend\n    }\n  }\n"): (typeof documents)["\n  mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {\n    applyCredit(target: $target, amount: $amount) {\n      id\n      slug\n      monthlySpend\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchWorkspaceEvents($workspaceId: ID!) {\n  workspaceEvents(workspaceId: $workspaceId) {\n    id\n    action\n    actor\n    occurredAt\n  }\n}"): (typeof documents)["subscription WatchWorkspaceEvents($workspaceId: ID!) {\n  workspaceEvents(workspaceId: $workspaceId) {\n    id\n    action\n    actor\n    occurredAt\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment WorkspaceCard on Workspace {\n    id\n    slug\n    name\n    plan\n    monthlySpend\n  }\n"): (typeof documents)["\n  fragment WorkspaceCard on Workspace {\n    id\n    slug\n    name\n    plan\n    monthlySpend\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LoadWorkspace($id: ID!) {\n    workspace(id: $id) {\n      ...WorkspaceCard\n      ... @defer(label: \"projects\") {\n        projects { id key title }\n      }\n      recentEvents(limit: 5) @stream(initialCount: 2) {\n        id\n        action\n        actor\n        occurredAt\n      }\n    }\n  }\n"): (typeof documents)["\n  query LoadWorkspace($id: ID!) {\n    workspace(id: $id) {\n      ...WorkspaceCard\n      ... @defer(label: \"projects\") {\n        projects { id key title }\n      }\n      recentEvents(limit: 5) @stream(initialCount: 2) {\n        id\n        action\n        actor\n        occurredAt\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;