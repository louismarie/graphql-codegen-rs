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

export type Order_Line = {
  __typename?: 'Order_Line';
  default: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  item: V2Item;
  type: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  line?: Maybe<Order_Line>;
};


export type QueryLineArgs = {
  id: Scalars['ID']['input'];
};

export type V2Item = {
  __typename?: 'V2Item';
  class?: Maybe<Scalars['String']['output']>;
  delete: Scalars['Boolean']['output'];
  sku: Scalars['String']['output'];
};
