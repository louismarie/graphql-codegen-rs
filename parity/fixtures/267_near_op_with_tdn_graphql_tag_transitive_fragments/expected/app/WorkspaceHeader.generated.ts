import type * as Types from '../types';

import type { WorkspaceFullFragment } from '../shared/workspace.generated';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import gql from 'graphql-tag';
import { WorkspaceFullFragmentDoc } from '../shared/workspace.generated';
import { WorkspacePlanFragmentDoc } from '../shared/plan.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetWorkspaceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetWorkspaceQuery = { workspace: WorkspaceFullFragment | null };


export const GetWorkspaceDocument = gql`
    query GetWorkspace($id: ID!) {
  workspace(id: $id) {
    ...WorkspaceFull
  }
}
    ${WorkspaceFullFragmentDoc}
${WorkspacePlanFragmentDoc}` as unknown as DocumentNode<GetWorkspaceQuery, GetWorkspaceQueryVariables>;