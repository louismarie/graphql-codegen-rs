import * as GqlSchema from '../schema/base-types';

/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderStatus =
  | 'PAID'
  | 'PENDING'
  | 'SHIPPED';

export type OrderLineFragment = { id: string, status: GqlSchema.OrderStatus, totalCents: number };
