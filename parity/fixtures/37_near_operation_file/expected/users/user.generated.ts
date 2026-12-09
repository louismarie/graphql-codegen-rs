import type * as Types from '../types';

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Role =
  | 'ADMIN'
  | 'MEMBER';

export type UserFilter = {
  role?: Role | null | undefined;
  search?: string | null | undefined;
};

export type UserCardFragment = { id: string, name: string | null, role: Types.Role };

export type FindUsersQueryVariables = Exact<{
  filter?: Types.UserFilter | null | undefined;
}>;


export type FindUsersQuery = { users: Array<{ createdAt: string, id: string, name: string | null, role: Types.Role }> };
