import type * as Types from '../../types';

import type { SharedUserCardFragment } from '../../shared/__generated__/fragments.gql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type VueUserCardQueryQueryVariables = Exact<{
  id: string | number;
}>;


export type VueUserCardQueryQuery = { user: (
    { email: string | null }
    & SharedUserCardFragment
  ) | null };
