import type * as Types from '../types';

import type { WorkspacePlanFragment } from './plan.generated';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type WorkspaceFullFragment = (
  { id: string, name: string }
  & WorkspacePlanFragment
);

export const WorkspaceFullFragmentDoc = gql`
    fragment WorkspaceFull on Workspace {
  id
  name
  ...WorkspacePlan
}
    ` as unknown as DocumentNode<WorkspaceFullFragment, unknown>;