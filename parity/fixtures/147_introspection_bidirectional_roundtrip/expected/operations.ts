/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LookupInput =
  {   byId: string | number; byName?: never; }
  |  { byId?: never;   byName: string; };

export type PageInput = {
  limit?: number;
  role?: Role | null | undefined;
};

export type Role =
  | 'ADMIN'
  | 'LEGACY'
  | 'MEMBER';

export type UserSummaryFragment = { id: string, name: string, role: Role, createdAt: string };

export type GetDashboardQueryVariables = Exact<{
  lookup: LookupInput;
  page?: PageInput | null | undefined;
  q: string;
}>;


export type GetDashboardQuery = { user: { id: string, name: string, role: Role, createdAt: string } | null, users: Array<{ id: string, name: string, role: Role, createdAt: string }>, search: Array<
    | { __typename: 'Post', id: string, title: string, author: { name: string } }
    | { __typename: 'User', id: string, name: string, role: Role, createdAt: string }
  > };

export type RenameUserMutationVariables = Exact<{
  id: string | number;
  name: string;
}>;


export type RenameUserMutation = { updateUserName: { id: string, name: string, role: Role, createdAt: string } };
