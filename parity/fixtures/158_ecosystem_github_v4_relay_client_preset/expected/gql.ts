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
    "\n  fragment RelayPageInfo on PageInfo {\n    hasNextPage\n    endCursor\n  }\n": typeof types.RelayPageInfoFragmentDoc,
    "\n  fragment ActorBadge on Actor {\n    login\n    avatarUrl(size: 64)\n    url\n    ... on User {\n      id\n      name\n    }\n    ... on Bot {\n      id\n    }\n  }\n": typeof types.ActorBadgeFragmentDoc,
    "\n  fragment RepoSummary on Repository {\n    id\n    nameWithOwner\n    description\n    stargazerCount\n    forkCount\n    owner {\n      ...ActorBadge\n    }\n  }\n": typeof types.RepoSummaryFragmentDoc,
    "\n  query GitHubGlobalSearch($q: String!, $first: Int = 25, $after: String) {\n    search(query: $q, first: $first, after: $after) {\n      issueCount\n      repositoryCount\n      pageInfo {\n        ...RelayPageInfo\n      }\n      edges {\n        cursor\n        node {\n          __typename\n          ... on Repository {\n            ...RepoSummary\n          }\n          ... on Issue {\n            id\n            number\n            title\n            issueState: state\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on PullRequest {\n            id\n            number\n            title\n            prState: state\n            mergeable\n            additions\n            deletions\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on User {\n            ...ActorBadge\n            bio\n          }\n        }\n      }\n    }\n  }\n": typeof types.GitHubGlobalSearchDocument,
    "\n  query GetRepoIssues($owner: String!, $name: String!, $filter: IssueFilters) {\n    repository(owner: $owner, name: $name) {\n      ...RepoSummary\n      issues(first: 20, filterBy: $filter) {\n        totalCount\n        pageInfo {\n          ...RelayPageInfo\n        }\n        nodes {\n          id\n          number\n          title\n          state\n          labels(first: 5) {\n            id\n            name\n            color\n          }\n          comments(first: 5) {\n            totalCount\n            nodes {\n              id\n              body\n              createdAt\n              author {\n                ...ActorBadge\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.GetRepoIssuesDocument,
};
const documents: Documents = {
    "\n  fragment RelayPageInfo on PageInfo {\n    hasNextPage\n    endCursor\n  }\n": types.RelayPageInfoFragmentDoc,
    "\n  fragment ActorBadge on Actor {\n    login\n    avatarUrl(size: 64)\n    url\n    ... on User {\n      id\n      name\n    }\n    ... on Bot {\n      id\n    }\n  }\n": types.ActorBadgeFragmentDoc,
    "\n  fragment RepoSummary on Repository {\n    id\n    nameWithOwner\n    description\n    stargazerCount\n    forkCount\n    owner {\n      ...ActorBadge\n    }\n  }\n": types.RepoSummaryFragmentDoc,
    "\n  query GitHubGlobalSearch($q: String!, $first: Int = 25, $after: String) {\n    search(query: $q, first: $first, after: $after) {\n      issueCount\n      repositoryCount\n      pageInfo {\n        ...RelayPageInfo\n      }\n      edges {\n        cursor\n        node {\n          __typename\n          ... on Repository {\n            ...RepoSummary\n          }\n          ... on Issue {\n            id\n            number\n            title\n            issueState: state\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on PullRequest {\n            id\n            number\n            title\n            prState: state\n            mergeable\n            additions\n            deletions\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on User {\n            ...ActorBadge\n            bio\n          }\n        }\n      }\n    }\n  }\n": types.GitHubGlobalSearchDocument,
    "\n  query GetRepoIssues($owner: String!, $name: String!, $filter: IssueFilters) {\n    repository(owner: $owner, name: $name) {\n      ...RepoSummary\n      issues(first: 20, filterBy: $filter) {\n        totalCount\n        pageInfo {\n          ...RelayPageInfo\n        }\n        nodes {\n          id\n          number\n          title\n          state\n          labels(first: 5) {\n            id\n            name\n            color\n          }\n          comments(first: 5) {\n            totalCount\n            nodes {\n              id\n              body\n              createdAt\n              author {\n                ...ActorBadge\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n": types.GetRepoIssuesDocument,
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
export function graphql(source: "\n  fragment RelayPageInfo on PageInfo {\n    hasNextPage\n    endCursor\n  }\n"): (typeof documents)["\n  fragment RelayPageInfo on PageInfo {\n    hasNextPage\n    endCursor\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ActorBadge on Actor {\n    login\n    avatarUrl(size: 64)\n    url\n    ... on User {\n      id\n      name\n    }\n    ... on Bot {\n      id\n    }\n  }\n"): (typeof documents)["\n  fragment ActorBadge on Actor {\n    login\n    avatarUrl(size: 64)\n    url\n    ... on User {\n      id\n      name\n    }\n    ... on Bot {\n      id\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment RepoSummary on Repository {\n    id\n    nameWithOwner\n    description\n    stargazerCount\n    forkCount\n    owner {\n      ...ActorBadge\n    }\n  }\n"): (typeof documents)["\n  fragment RepoSummary on Repository {\n    id\n    nameWithOwner\n    description\n    stargazerCount\n    forkCount\n    owner {\n      ...ActorBadge\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GitHubGlobalSearch($q: String!, $first: Int = 25, $after: String) {\n    search(query: $q, first: $first, after: $after) {\n      issueCount\n      repositoryCount\n      pageInfo {\n        ...RelayPageInfo\n      }\n      edges {\n        cursor\n        node {\n          __typename\n          ... on Repository {\n            ...RepoSummary\n          }\n          ... on Issue {\n            id\n            number\n            title\n            issueState: state\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on PullRequest {\n            id\n            number\n            title\n            prState: state\n            mergeable\n            additions\n            deletions\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on User {\n            ...ActorBadge\n            bio\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GitHubGlobalSearch($q: String!, $first: Int = 25, $after: String) {\n    search(query: $q, first: $first, after: $after) {\n      issueCount\n      repositoryCount\n      pageInfo {\n        ...RelayPageInfo\n      }\n      edges {\n        cursor\n        node {\n          __typename\n          ... on Repository {\n            ...RepoSummary\n          }\n          ... on Issue {\n            id\n            number\n            title\n            issueState: state\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on PullRequest {\n            id\n            number\n            title\n            prState: state\n            mergeable\n            additions\n            deletions\n            author {\n              ...ActorBadge\n            }\n          }\n          ... on User {\n            ...ActorBadge\n            bio\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetRepoIssues($owner: String!, $name: String!, $filter: IssueFilters) {\n    repository(owner: $owner, name: $name) {\n      ...RepoSummary\n      issues(first: 20, filterBy: $filter) {\n        totalCount\n        pageInfo {\n          ...RelayPageInfo\n        }\n        nodes {\n          id\n          number\n          title\n          state\n          labels(first: 5) {\n            id\n            name\n            color\n          }\n          comments(first: 5) {\n            totalCount\n            nodes {\n              id\n              body\n              createdAt\n              author {\n                ...ActorBadge\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetRepoIssues($owner: String!, $name: String!, $filter: IssueFilters) {\n    repository(owner: $owner, name: $name) {\n      ...RepoSummary\n      issues(first: 20, filterBy: $filter) {\n        totalCount\n        pageInfo {\n          ...RelayPageInfo\n        }\n        nodes {\n          id\n          number\n          title\n          state\n          labels(first: 5) {\n            id\n            name\n            color\n          }\n          comments(first: 5) {\n            totalCount\n            nodes {\n              id\n              body\n              createdAt\n              author {\n                ...ActorBadge\n              }\n            }\n          }\n        }\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;