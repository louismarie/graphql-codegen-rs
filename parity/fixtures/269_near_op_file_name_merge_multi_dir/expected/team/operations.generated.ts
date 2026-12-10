import type * as Types from '../types';

import type { MemberHandleFragment, MemberRoleFragment } from '../shared/operations.generated';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetMemberQueryVariables = Exact<{
  id: string | number;
}>;


export type GetMemberQuery = { member: (
    MemberHandleFragment
    & MemberRoleFragment
  ) | null };

export type ListMembersQueryVariables = Exact<{ [key: string]: never; }>;


export type ListMembersQuery = { members: Array<MemberHandleFragment> };
