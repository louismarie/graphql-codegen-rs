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

export type Query = {
  __typename?: 'Query';
  order_items: Array<OrderLineItem>;
};


export type QueryOrderItemsArgs = {
  state?: InputMaybe<OrderState>;
};

export type OrderLineItem = {
  __typename?: 'order_line_item';
  id: Scalars['ID']['output'];
  state: OrderState;
};

export enum OrderState {
  COMPLETED_V2 = 'completed_v2',
  IN_PROGRESS = 'in_progress',
  READY_FOR_PICKUP = 'ready_for_pickup'
}
