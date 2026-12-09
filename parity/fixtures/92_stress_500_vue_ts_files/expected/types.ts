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
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
};

export type Account = Node & {
  __typename?: 'Account';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  status: RecordStatus;
  updatedAt: Scalars['DateTime']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  archiveOrder?: Maybe<Order>;
  updateProductPrice?: Maybe<Product>;
};


export type MutationArchiveOrderArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateProductPriceArgs = {
  priceCents: Scalars['Int']['input'];
  sku: Scalars['String']['input'];
};

export type Node = {
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Order = Node & {
  __typename?: 'Order';
  code: Scalars['String']['output'];
  customer: Account;
  id: Scalars['ID']['output'];
  lines: Array<OrderLine>;
  status: RecordStatus;
  updatedAt: Scalars['DateTime']['output'];
};

export type OrderLine = {
  __typename?: 'OrderLine';
  id: Scalars['ID']['output'];
  product: Product;
  quantity: Scalars['Int']['output'];
};

export type Product = Node & {
  __typename?: 'Product';
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  priceCents: Scalars['Int']['output'];
  sku: Scalars['String']['output'];
  tags: Array<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Query = {
  __typename?: 'Query';
  account?: Maybe<Account>;
  orders: Array<Order>;
  product?: Maybe<Product>;
  search: Array<SearchHit>;
};


export type QueryAccountArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrdersArgs = {
  filter?: InputMaybe<SearchFilter>;
};


export type QueryProductArgs = {
  sku: Scalars['String']['input'];
};


export type QuerySearchArgs = {
  query: Scalars['String']['input'];
};

export enum RecordStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Draft = 'DRAFT'
}

export type SearchFilter = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<RecordStatus>;
};

export type SearchHit = Account | Order | Product;
