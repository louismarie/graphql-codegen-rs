import * as GqlSchema from '../../schema/base-types';

import { OrderLineFragment } from '../../shared/order.op';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AdminSummaryQueryVariables = Exact<{
  id: string | number;
}>;


export type AdminSummaryQuery = { order: OrderLineFragment | null };
