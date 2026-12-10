/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type IssueCreateInput = {
  assigneeId?: string | null | undefined;
  description?: string | null | undefined;
  labelIds?: Array<string> | null | undefined;
  priority?: number | null | undefined;
  stateId?: string | null | undefined;
  teamId: string;
  title: string;
};

export type IssueFilter = {
  and?: Array<IssueFilter> | null | undefined;
  or?: Array<IssueFilter> | null | undefined;
  priority?: NumberComparator | null | undefined;
  state?: WorkflowStateFilter | null | undefined;
  title?: StringComparator | null | undefined;
};

export type NumberComparator = {
  eq?: number | null | undefined;
  gte?: number | null | undefined;
  lte?: number | null | undefined;
};

export type StringComparator = {
  containsIgnoreCase?: string | null | undefined;
  eq?: string | null | undefined;
  in?: Array<string> | null | undefined;
};

export type WorkflowStateFilter = {
  name?: StringComparator | null | undefined;
  type?: StringComparator | null | undefined;
};

export type WorkflowStateType =
  | 'BACKLOG'
  | 'CANCELED'
  | 'COMPLETED'
  | 'STARTED'
  | 'UNSTARTED';

export type WorkflowBadgeFragment = { id: string, name: string, color: string, type: WorkflowStateType } & { ' $fragmentName'?: 'WorkflowBadgeFragment' };

export type IssueRowFragment = { id: string, identifier: string, title: string, priority: number, estimate: number | null, state: { ' $fragmentRefs'?: { 'WorkflowBadgeFragment': WorkflowBadgeFragment } }, assignee: { id: string, displayName: string } | null, labels: Array<{ id: string, name: string, color: string }> } & { ' $fragmentName'?: 'IssueRowFragment' };

export type GetBoardIssuesQueryVariables = Exact<{
  filter?: IssueFilter | null | undefined;
  first?: number | null | undefined;
  withComments: boolean;
}>;


export type GetBoardIssuesQuery = { issues: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, nodes: Array<(
      { comments?: { nodes: Array<{ id: string, body: string, user: { displayName: string } | null }> } }
      & { ' $fragmentRefs'?: { 'IssueRowFragment': IssueRowFragment } }
    )> }, notifications: Array<
    | { __typename: 'IssueNotification', id: string, readAt: string | null, issue: { ' $fragmentRefs'?: { 'IssueRowFragment': IssueRowFragment } } }
    | { __typename: 'ProjectNotification', id: string, projectName: string, readAt: string | null }
  > };

export type CreateIssueMutationVariables = Exact<{
  input: IssueCreateInput;
}>;


export type CreateIssueMutation = { issueCreate: { success: boolean, issue: { ' $fragmentRefs'?: { 'IssueRowFragment': IssueRowFragment } } | null } };

export const WorkflowBadgeFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkflowBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkflowState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"type"}}]}}]} as unknown as DocumentNode<WorkflowBadgeFragment, unknown>;
export const IssueRowFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"IssueRow"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Issue"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"identifier"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"priority"}},{"kind":"Field","name":{"kind":"Name","value":"estimate"}},{"kind":"Field","name":{"kind":"Name","value":"state"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"WorkflowBadge"}}]}},{"kind":"Field","name":{"kind":"Name","value":"assignee"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"labels"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"color"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"WorkflowBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkflowState"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"color"}},{"kind":"Field","name":{"kind":"Name","value":"type"}}]}}]} as unknown as DocumentNode<IssueRowFragment, unknown>;
export const GetBoardIssuesDocument = {"__meta__":{"persistedHash":"sha256:7e88056849a1b0619da1a3ef750f77837ce8c5d1f343c7dc54abadc00ef7778a"}} as unknown as DocumentNode<GetBoardIssuesQuery, GetBoardIssuesQueryVariables>;
export const CreateIssueDocument = {"__meta__":{"persistedHash":"sha256:474fc09bcb675afdf3559388e4c337408b62857e6a4cef8de12ce47d9079d680"}} as unknown as DocumentNode<CreateIssueMutation, CreateIssueMutationVariables>;