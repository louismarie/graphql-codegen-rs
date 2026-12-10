/* eslint-disable */
import { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TagChipFragment = { id: string, label: string };

export type CommentItemFragment = { id: string, body: string, tags: Array<{ id: string, label: string }> };

export type IssueFullFragment = { id: string, title: string, comments: Array<{ id: string, body: string, tags: Array<{ id: string, label: string }> }> };

export type LoadIssueQueryVariables = Exact<{
  id: string | number;
}>;


export type LoadIssueQuery = { issue: { id: string, title: string, comments: Array<{ id: string, body: string, tags: Array<{ id: string, label: string }> }> } | null };

export const TagChipFragmentDoc = gql`
    fragment TagChip on Tag {
  id
  label
}
    `;
export const CommentItemFragmentDoc = gql`
    fragment CommentItem on Comment {
  id
  body
  tags {
    ...TagChip
  }
}
    ${TagChipFragmentDoc}`;
export const IssueFullFragmentDoc = gql`
    fragment IssueFull on Issue {
  id
  title
  comments {
    ...CommentItem
  }
}
    ${CommentItemFragmentDoc}`;
export const LoadIssueDocument = gql`
    query LoadIssue($id: ID!) {
  issue(id: $id) {
    ...IssueFull
  }
}
    ${IssueFullFragmentDoc}
${CommentItemFragmentDoc}
${TagChipFragmentDoc}`;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    LoadIssue(variables: LoadIssueQueryVariables, options?: C): Promise<LoadIssueQuery> {
      return requester<LoadIssueQuery, LoadIssueQueryVariables>(LoadIssueDocument, variables, options) as Promise<LoadIssueQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
// end of generated sdk