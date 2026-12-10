/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type IssueFilters = {
  assignee?: string | null | undefined;
  createdBy?: string | null | undefined;
  labels?: Array<string> | null | undefined;
  since?: string | null | undefined;
  states?: Array<IssueState> | null | undefined;
};

export type IssueState =
  | 'CLOSED'
  | 'OPEN';

export type MergeableState =
  | 'CONFLICTING'
  | 'MERGEABLE'
  | 'UNKNOWN';

export type PullRequestState =
  | 'CLOSED'
  | 'MERGED'
  | 'OPEN';

export type RelayPageInfoFragment = { hasNextPage: boolean, endCursor: string | null } & { ' $fragmentName'?: 'RelayPageInfoFragment' };

type ActorBadge_Bot_Fragment = { id: string, login: string, avatarUrl: string, url: string } & { ' $fragmentName'?: 'ActorBadge_Bot_Fragment' };

type ActorBadge_User_Fragment = { id: string, name: string | null, login: string, avatarUrl: string, url: string } & { ' $fragmentName'?: 'ActorBadge_User_Fragment' };

export type ActorBadgeFragment =
  | ActorBadge_Bot_Fragment
  | ActorBadge_User_Fragment
;

export type RepoSummaryFragment = { id: string, nameWithOwner: string, description: string | null, stargazerCount: number, forkCount: number, owner:
    | { ' $fragmentRefs'?: { 'ActorBadge_Bot_Fragment': ActorBadge_Bot_Fragment } }
    | { ' $fragmentRefs'?: { 'ActorBadge_User_Fragment': ActorBadge_User_Fragment } }
   } & { ' $fragmentName'?: 'RepoSummaryFragment' };

export type GitHubGlobalSearchQueryVariables = Exact<{
  q: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type GitHubGlobalSearchQuery = { search: { issueCount: number, repositoryCount: number, pageInfo: { ' $fragmentRefs'?: { 'RelayPageInfoFragment': RelayPageInfoFragment } }, edges: Array<{ cursor: string, node:
        | { __typename: 'Issue', id: string, number: number, title: string, issueState: IssueState, author:
            | { ' $fragmentRefs'?: { 'ActorBadge_Bot_Fragment': ActorBadge_Bot_Fragment } }
            | { ' $fragmentRefs'?: { 'ActorBadge_User_Fragment': ActorBadge_User_Fragment } }
           | null }
        | { __typename: 'PullRequest', id: string, number: number, title: string, mergeable: MergeableState, additions: number, deletions: number, prState: PullRequestState, author:
            | { ' $fragmentRefs'?: { 'ActorBadge_Bot_Fragment': ActorBadge_Bot_Fragment } }
            | { ' $fragmentRefs'?: { 'ActorBadge_User_Fragment': ActorBadge_User_Fragment } }
           | null }
        | (
          { __typename: 'Repository' }
          & { ' $fragmentRefs'?: { 'RepoSummaryFragment': RepoSummaryFragment } }
        )
        | (
          { __typename: 'User', bio: string | null }
          & { ' $fragmentRefs'?: { 'ActorBadge_User_Fragment': ActorBadge_User_Fragment } }
        )
       | null } | null> | null } };

export type GetRepoIssuesQueryVariables = Exact<{
  owner: string;
  name: string;
  filter?: IssueFilters | null | undefined;
}>;


export type GetRepoIssuesQuery = { repository: (
    { issues: { totalCount: number, pageInfo: { ' $fragmentRefs'?: { 'RelayPageInfoFragment': RelayPageInfoFragment } }, nodes: Array<{ id: string, number: number, title: string, state: IssueState, labels: Array<{ id: string, name: string, color: string }>, comments: { totalCount: number, nodes: Array<{ id: string, body: string, createdAt: string, author:
              | { ' $fragmentRefs'?: { 'ActorBadge_Bot_Fragment': ActorBadge_Bot_Fragment } }
              | { ' $fragmentRefs'?: { 'ActorBadge_User_Fragment': ActorBadge_User_Fragment } }
             | null } | null> | null } } | null> | null } }
    & { ' $fragmentRefs'?: { 'RepoSummaryFragment': RepoSummaryFragment } }
  ) | null };

export const RelayPageInfoFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RelayPageInfo"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PageInfo"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}}]} as unknown as DocumentNode<RelayPageInfoFragment, unknown>;
export const ActorBadgeFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActorBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Actor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"IntValue","value":"64"}}]},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Bot"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<ActorBadgeFragment, unknown>;
export const RepoSummaryFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RepoSummary"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Repository"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"nameWithOwner"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"stargazerCount"}},{"kind":"Field","name":{"kind":"Name","value":"forkCount"}},{"kind":"Field","name":{"kind":"Name","value":"owner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ActorBadge"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ActorBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Actor"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"login"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"size"},"value":{"kind":"IntValue","value":"64"}}]},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"User"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Bot"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<RepoSummaryFragment, unknown>;
export const GitHubGlobalSearchDocument = {"__meta__":{"hash":"sha256:b642b75d81b8d85f0acf0a7eb693fa835daadb113ace49586f4f33bd4d74285a"}} as unknown as DocumentNode<GitHubGlobalSearchQuery, GitHubGlobalSearchQueryVariables>;
export const GetRepoIssuesDocument = {"__meta__":{"hash":"sha256:5c62c1c5b8e17fc5e1034f2a4f8e7392a2750c631b1db82458cd9b1c53684a62"}} as unknown as DocumentNode<GetRepoIssuesQuery, GetRepoIssuesQueryVariables>;