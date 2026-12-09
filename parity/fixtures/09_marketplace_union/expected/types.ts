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

export type Listing = {
  id: Scalars['ID']['output'];
  seller: Seller;
  title: Scalars['String']['output'];
};

export type MarketplaceHit = Listing | Seller;

export type Query = {
  search: Array<MarketplaceHit>;
};


export type QuerySearchArgs = {
  text: Scalars['String']['input'];
};

export type Seller = {
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};
