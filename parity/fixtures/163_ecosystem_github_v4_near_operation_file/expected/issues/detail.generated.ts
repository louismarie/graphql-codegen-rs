import type * as Types from '../types';

import type { ActorSummary_Bot_Fragment, ActorSummary_User_Fragment, RelayPageInfoFragment } from '../shared/fragments.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type IssueState =
  | 'CLOSED'
  | 'OPEN';

export type GetIssueDetailQueryVariables = Exact<{
  owner: string;
  name: string;
  number: number;
}>;


export type GetIssueDetailQuery = { repository: { id: string, issue: { id: string, number: number, title: string, body: string, state: Types.IssueState, author:
        | ActorSummary_Bot_Fragment
        | ActorSummary_User_Fragment
       | null, comments: { totalCount: number, pageInfo: RelayPageInfoFragment, nodes: Array<{ id: string, body: string, createdAt: string, author:
            | ActorSummary_Bot_Fragment
            | ActorSummary_User_Fragment
           | null } | null> | null } } | null } | null };
