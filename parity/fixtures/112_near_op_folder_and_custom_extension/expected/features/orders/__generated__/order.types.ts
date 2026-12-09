import type * as SchemaTypes from '../../../types';

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderStatus =
  | 'PAID'
  | 'PENDING'
  | 'SHIPPED';

export type Role =
  | 'ADMIN'
  | 'GUEST'
  | 'MEMBER';

export type GetOrderDetailsQueryVariables = Exact<{
  id: string | number;
}>;


export type GetOrderDetailsQuery = { order: { id: string, status: SchemaTypes.OrderStatus, totalCents: number, buyer: { id: string, name: string, role: SchemaTypes.Role } } | null };
