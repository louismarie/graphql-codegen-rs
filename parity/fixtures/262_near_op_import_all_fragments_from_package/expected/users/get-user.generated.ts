import type * as SchemaTypes from '../types';

import type { UserIdentityFragment, UserContactFragment } from '@acme/fragments';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetUserProfileQueryVariables = Exact<{
  id: string | number;
}>;


export type GetUserProfileQuery = { user: (
    UserIdentityFragment
    & UserContactFragment
  ) | null };
