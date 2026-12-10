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
export type ListWorkspacesQueryVariables = Exact<{ [key: string]: never; }>;


export type ListWorkspacesQuery = { workspaces: Array<WorkspaceFullFragment> };


export const ListWorkspacesDocument = gql`
    query ListWorkspaces {
  workspaces {
    ...WorkspaceFull
  }
}
    ${WorkspaceFullFragmentDoc}
${WorkspacePlanFragmentDoc}` as unknown as DocumentNode<ListWorkspacesQuery, ListWorkspacesQueryVariables>;