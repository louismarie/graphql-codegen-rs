import type * as Gql from '../../types';

import type { RepoCoreFragment } from '../../shared/__generated__/RepoCore.op';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type StarRepoMutationVariables = Exact<{
  id: string | number;
}>;


export type StarRepoMutation = { starRepo: (
    { stars: number }
    & RepoCoreFragment
  ) };
