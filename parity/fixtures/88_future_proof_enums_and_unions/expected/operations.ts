/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderStatus =
  | 'DELIVERED'
  | 'PENDING'
  | 'SHIPPED'
  | '%future added value';

export type GetOrderQueryVariables = Exact<{
  id: string | number;
  status?: OrderStatus | null | undefined;
}>;


export type GetOrderQuery = { order: { id: string, status: OrderStatus, payment:
      | { __typename: 'BankPayment', iban: string }
      | { __typename: 'CardPayment', last4: string }
     } | null };
