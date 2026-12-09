import type * as ApiTypes from '../../../types';

import type { SharedNode_Order_Fragment, SharedUserFragment } from '../../../shared/__generated__/user.types';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderWithBuyerQueryVariables = Exact<{
  id: string | number;
}>;


export type OrderWithBuyerQuery = { order: (
    { totalCents: number, buyer: SharedUserFragment }
    & SharedNode_Order_Fragment
  ) | null };
