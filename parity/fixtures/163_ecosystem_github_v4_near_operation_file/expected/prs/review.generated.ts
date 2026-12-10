import type * as Types from '../types';

import type { ActorSummary_Bot_Fragment, ActorSummary_User_Fragment } from '../shared/fragments.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MergeableState =
  | 'CONFLICTING'
  | 'MERGEABLE'
  | 'UNKNOWN';

export type PullRequestState =
  | 'CLOSED'
  | 'MERGED'
  | 'OPEN';

export type GetPullRequestReviewQueryVariables = Exact<{
  owner: string;
  name: string;
  number: number;
}>;


export type GetPullRequestReviewQuery = { repository: { pullRequest: { id: string, number: number, title: string, state: Types.PullRequestState, mergeable: Types.MergeableState, isDraft: boolean, additions: number, deletions: number, author:
        | ActorSummary_Bot_Fragment
        | ActorSummary_User_Fragment
       | null } | null } | null };
