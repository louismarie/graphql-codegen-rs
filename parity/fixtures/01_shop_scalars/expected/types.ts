export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: unknown; output: unknown; }
  DateTime: { input: unknown; output: unknown; }
  JSON: { input: unknown; output: unknown; }
  UUID: { input: unknown; output: unknown; }
};

export type Product = {
  __typename?: 'Product';
  attributes?: Maybe<Scalars['JSON']['output']>;
  available: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  lifetimeUnitsSold: Scalars['BigInt']['output'];
  publicId: Scalars['UUID']['output'];
  stock: Scalars['Int']['output'];
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
  weightKg?: Maybe<Scalars['Float']['output']>;
};

export type Query = {
  __typename?: 'Query';
  product?: Maybe<Product>;
};


export type QueryProductArgs = {
  id: Scalars['ID']['input'];
};
