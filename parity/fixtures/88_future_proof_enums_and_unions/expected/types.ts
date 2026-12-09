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

export type BankPayment = {
  __typename?: 'BankPayment';
  iban: Scalars['String']['output'];
};

export type CardPayment = {
  __typename?: 'CardPayment';
  last4: Scalars['String']['output'];
};

export type Order = {
  __typename?: 'Order';
  id: Scalars['ID']['output'];
  payment: PaymentMethod;
  status: OrderStatus | '%future added value';
};

export enum OrderStatus {
  Delivered = 'DELIVERED',
  Pending = 'PENDING',
  Shipped = 'SHIPPED'
}

export type PaymentMethod = BankPayment | CardPayment | { __typename?: "%other" };

export type Query = {
  __typename?: 'Query';
  order?: Maybe<Order>;
};


export type QueryOrderArgs = {
  id: Scalars['ID']['input'];
  status?: InputMaybe<OrderStatus>;
};
