import type * as Types from '../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type WorkspacePlanFragment = { plan: string };

export const WorkspacePlanFragmentDoc = gql`
    fragment WorkspacePlan on Workspace {
  plan
}
    ` as unknown as DocumentNode<WorkspacePlanFragment, unknown>;