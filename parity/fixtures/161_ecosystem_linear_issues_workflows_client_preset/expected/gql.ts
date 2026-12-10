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
    "\n  fragment WorkflowBadge on WorkflowState {\n    id\n    name\n    color\n    type\n  }\n": typeof types.WorkflowBadgeFragmentDoc,
    "\n  fragment IssueRow on Issue {\n    id\n    identifier\n    title\n    priority\n    estimate\n    state {\n      ...WorkflowBadge\n    }\n    assignee {\n      id\n      displayName\n    }\n    labels {\n      id\n      name\n      color\n    }\n  }\n": typeof types.IssueRowFragmentDoc,
    "\n  query GetBoardIssues($filter: IssueFilter, $first: Int = 50, $withComments: Boolean!) {\n    issues(first: $first, filter: $filter) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        ...IssueRow\n        comments(first: 5) @include(if: $withComments) {\n          nodes {\n            id\n            body\n            user {\n              displayName\n            }\n          }\n        }\n      }\n    }\n    notifications(includeRead: false) {\n      __typename\n      ... on IssueNotification {\n        id\n        readAt\n        issue {\n          ...IssueRow\n        }\n      }\n      ... on ProjectNotification {\n        id\n        projectName\n        readAt\n      }\n    }\n  }\n": typeof types.GetBoardIssuesDocument,
    "\n  mutation CreateIssue($input: IssueCreateInput!) {\n    issueCreate(input: $input) {\n      success\n      issue {\n        ...IssueRow\n      }\n    }\n  }\n": typeof types.CreateIssueDocument,
};
const documents: Documents = {
    "\n  fragment WorkflowBadge on WorkflowState {\n    id\n    name\n    color\n    type\n  }\n": types.WorkflowBadgeFragmentDoc,
    "\n  fragment IssueRow on Issue {\n    id\n    identifier\n    title\n    priority\n    estimate\n    state {\n      ...WorkflowBadge\n    }\n    assignee {\n      id\n      displayName\n    }\n    labels {\n      id\n      name\n      color\n    }\n  }\n": types.IssueRowFragmentDoc,
    "\n  query GetBoardIssues($filter: IssueFilter, $first: Int = 50, $withComments: Boolean!) {\n    issues(first: $first, filter: $filter) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        ...IssueRow\n        comments(first: 5) @include(if: $withComments) {\n          nodes {\n            id\n            body\n            user {\n              displayName\n            }\n          }\n        }\n      }\n    }\n    notifications(includeRead: false) {\n      __typename\n      ... on IssueNotification {\n        id\n        readAt\n        issue {\n          ...IssueRow\n        }\n      }\n      ... on ProjectNotification {\n        id\n        projectName\n        readAt\n      }\n    }\n  }\n": types.GetBoardIssuesDocument,
    "\n  mutation CreateIssue($input: IssueCreateInput!) {\n    issueCreate(input: $input) {\n      success\n      issue {\n        ...IssueRow\n      }\n    }\n  }\n": types.CreateIssueDocument,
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
export function graphql(source: "\n  fragment WorkflowBadge on WorkflowState {\n    id\n    name\n    color\n    type\n  }\n"): (typeof documents)["\n  fragment WorkflowBadge on WorkflowState {\n    id\n    name\n    color\n    type\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment IssueRow on Issue {\n    id\n    identifier\n    title\n    priority\n    estimate\n    state {\n      ...WorkflowBadge\n    }\n    assignee {\n      id\n      displayName\n    }\n    labels {\n      id\n      name\n      color\n    }\n  }\n"): (typeof documents)["\n  fragment IssueRow on Issue {\n    id\n    identifier\n    title\n    priority\n    estimate\n    state {\n      ...WorkflowBadge\n    }\n    assignee {\n      id\n      displayName\n    }\n    labels {\n      id\n      name\n      color\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetBoardIssues($filter: IssueFilter, $first: Int = 50, $withComments: Boolean!) {\n    issues(first: $first, filter: $filter) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        ...IssueRow\n        comments(first: 5) @include(if: $withComments) {\n          nodes {\n            id\n            body\n            user {\n              displayName\n            }\n          }\n        }\n      }\n    }\n    notifications(includeRead: false) {\n      __typename\n      ... on IssueNotification {\n        id\n        readAt\n        issue {\n          ...IssueRow\n        }\n      }\n      ... on ProjectNotification {\n        id\n        projectName\n        readAt\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetBoardIssues($filter: IssueFilter, $first: Int = 50, $withComments: Boolean!) {\n    issues(first: $first, filter: $filter) {\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      nodes {\n        ...IssueRow\n        comments(first: 5) @include(if: $withComments) {\n          nodes {\n            id\n            body\n            user {\n              displayName\n            }\n          }\n        }\n      }\n    }\n    notifications(includeRead: false) {\n      __typename\n      ... on IssueNotification {\n        id\n        readAt\n        issue {\n          ...IssueRow\n        }\n      }\n      ... on ProjectNotification {\n        id\n        projectName\n        readAt\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateIssue($input: IssueCreateInput!) {\n    issueCreate(input: $input) {\n      success\n      issue {\n        ...IssueRow\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateIssue($input: IssueCreateInput!) {\n    issueCreate(input: $input) {\n      success\n      issue {\n        ...IssueRow\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;