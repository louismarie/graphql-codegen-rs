import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Priority =
  | 'HIGH'
  | 'LOW'
  | 'MEDIUM'
  | 'URGENT';

export type MemberBadgeFragment = { id: string, handle: string, displayName: string | null };

type EntityStamp_Issue_Fragment = { id: string, updatedAt: string };

type EntityStamp_PullRequest_Fragment = { id: string, updatedAt: string };

export type EntityStampFragment =
  | EntityStamp_Issue_Fragment
  | EntityStamp_PullRequest_Fragment
;

export type IssueDetailsFragment = { title: string, priority: Priority, id: string, updatedAt: string, assignee: { id: string, handle: string, displayName: string | null } | null };

export type PullRequestDetailsFragment = { title: string, merged: boolean, id: string, updatedAt: string, author: { id: string, handle: string, displayName: string | null } };

export type ListWorkItemsQueryVariables = Exact<{
  priority?: Priority | null | undefined;
}>;


export type ListWorkItemsQuery = { workItems: Array<
    | { __typename: 'Issue', title: string, priority: Priority, id: string, updatedAt: string, assignee: { id: string, handle: string, displayName: string | null } | null }
    | { __typename: 'PullRequest', title: string, merged: boolean, id: string, updatedAt: string, author: { id: string, handle: string, displayName: string | null } }
  > };

export type GetIssueQueryVariables = Exact<{
  id: string | number;
}>;


export type GetIssueQuery = { issue: { title: string, priority: Priority, id: string, updatedAt: string, assignee: { id: string, handle: string, displayName: string | null } | null } | null };

export const EntityStampFragmentDoc = /*#__PURE__*/ gql`
    fragment EntityStamp on Entity {
  id
  updatedAt
}
    ` as unknown as DocumentNode<EntityStampFragment, unknown>;
export const MemberBadgeFragmentDoc = /*#__PURE__*/ gql`
    fragment MemberBadge on Member {
  id
  handle
  displayName
}
    ` as unknown as DocumentNode<MemberBadgeFragment, unknown>;
export const IssueDetailsFragmentDoc = /*#__PURE__*/ gql`
    fragment IssueDetails on Issue {
  ...EntityStamp
  title
  priority
  assignee {
    ...MemberBadge
  }
}
    ${EntityStampFragmentDoc}
${MemberBadgeFragmentDoc}` as unknown as DocumentNode<IssueDetailsFragment, unknown>;
export const PullRequestDetailsFragmentDoc = /*#__PURE__*/ gql`
    fragment PullRequestDetails on PullRequest {
  ...EntityStamp
  title
  merged
  author {
    ...MemberBadge
  }
}
    ${EntityStampFragmentDoc}
${MemberBadgeFragmentDoc}` as unknown as DocumentNode<PullRequestDetailsFragment, unknown>;
export const ListWorkItemsDocument = /*#__PURE__*/ gql`
    query ListWorkItems($priority: Priority) {
  workItems(priority: $priority) {
    __typename
    ...IssueDetails
    ...PullRequestDetails
  }
}
    ${IssueDetailsFragmentDoc}
${EntityStampFragmentDoc}
${MemberBadgeFragmentDoc}
${PullRequestDetailsFragmentDoc}` as unknown as DocumentNode<ListWorkItemsQuery, ListWorkItemsQueryVariables>;
export const GetIssueDocument = /*#__PURE__*/ gql`
    query GetIssue($id: ID!) {
  issue(id: $id) {
    ...IssueDetails
  }
}
    ${IssueDetailsFragmentDoc}
${EntityStampFragmentDoc}
${MemberBadgeFragmentDoc}` as unknown as DocumentNode<GetIssueQuery, GetIssueQueryVariables>;