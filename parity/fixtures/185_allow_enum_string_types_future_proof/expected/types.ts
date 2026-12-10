export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Order = {
  readonly __typename?: 'Order';
  readonly history: ReadonlyArray<OrderState | '%future added value' | `${OrderState}`>;
  readonly id: Scalars['ID']['output'];
  readonly state: OrderState | '%future added value' | `${OrderState}`;
};

export type OrderSearch = {
  readonly state?: InputMaybe<OrderState | '%future added value' | `${OrderState}`>;
  readonly states: ReadonlyArray<OrderState | '%future added value' | `${OrderState}`>;
};

export const OrderState = {
  Cancelled: 'CANCELLED',
  Draft: 'DRAFT',
  Paid: 'PAID',
  Shipped: 'SHIPPED'
} as const;

export type OrderState = typeof OrderState[keyof typeof OrderState];
export type Query = {
  readonly __typename?: 'Query';
  readonly orders: ReadonlyArray<Order>;
};


export type QueryOrdersArgs = {
  search?: InputMaybe<OrderSearch>;
};
