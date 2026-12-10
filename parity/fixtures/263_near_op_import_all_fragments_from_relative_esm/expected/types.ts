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

export type Product = {
  __typename?: 'Product';
  id: Scalars['ID']['output'];
  inStock: Scalars['Boolean']['output'];
  priceCents: Scalars['Int']['output'];
  sku: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  product?: Maybe<Product>;
};


export type QueryProductArgs = {
  id: Scalars['ID']['input'];
};
