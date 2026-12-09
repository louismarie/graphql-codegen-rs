import type * as ApiTypes from '../../types';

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

export type SharedUserFragment = { id: string, name: string, role: ApiTypes.Role };

export type SharedNode_Order_Fragment = { status: ApiTypes.OrderStatus, id: string };

export type SharedNode_User_Fragment = { name: string, id: string };

export type SharedNodeFragment =
  | SharedNode_Order_Fragment
  | SharedNode_User_Fragment
;
