export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
};

export type BillingSummary = {
  __typename?: 'BillingSummary';
  balanceCents: Scalars['Int']['output'];
  customerId: Scalars['ID']['output'];
};

export type CatalogItem = {
  __typename?: 'CatalogItem';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  priceCents: Scalars['Int']['output'];
  sku: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  placeOrder: Order;
};


export type MutationPlaceOrderArgs = {
  itemIds: Array<Scalars['ID']['input']>;
};

export type Order = {
  __typename?: 'Order';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  items: Array<CatalogItem>;
  status: OrderStatus;
};

export enum OrderStatus {
  Draft = 'DRAFT',
  Paid = 'PAID',
  Shipped = 'SHIPPED'
}

export type Query = {
  __typename?: 'Query';
  billingSummary?: Maybe<BillingSummary>;
  catalogItem?: Maybe<CatalogItem>;
  catalogList: Array<CatalogItem>;
  me?: Maybe<Session>;
  order?: Maybe<Order>;
  orders: Array<Order>;
};


export type QueryBillingSummaryArgs = {
  customerId: Scalars['ID']['input'];
};


export type QueryCatalogItemArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrderArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrdersArgs = {
  status?: InputMaybe<OrderStatus>;
};

export type Session = {
  __typename?: 'Session';
  expiresAt: Scalars['DateTime']['output'];
  token: Scalars['String']['output'];
};
