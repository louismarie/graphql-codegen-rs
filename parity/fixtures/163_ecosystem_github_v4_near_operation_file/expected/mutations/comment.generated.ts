import type * as Types from '../types';

import type { ActorSummary_Bot_Fragment, ActorSummary_User_Fragment } from '../shared/fragments.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AddCommentInput = {
  body: string;
  clientMutationId?: string | null | undefined;
  subjectId: string | number;
};

export type PostIssueCommentMutationVariables = Exact<{
  input: Types.AddCommentInput;
}>;


export type PostIssueCommentMutation = { addComment: { clientMutationId: string | null, commentEdge: { cursor: string, node: { id: string, body: string, createdAt: string, author:
          | ActorSummary_Bot_Fragment
          | ActorSummary_User_Fragment
         | null } | null } | null } | null };
