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

export type Collection = {
  __typename?: 'Collection';
  id: Scalars['ID']['output'];
  products: Array<Product>;
  title: Scalars['String']['output'];
};

export type Highlight = Collection | Product;

export type Image = {
  __typename?: 'Image';
  url: Scalars['String']['output'];
  width: Scalars['Int']['output'];
};

export type Product = {
  __typename?: 'Product';
  hero?: Maybe<Image>;
  id: Scalars['ID']['output'];
  sku: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  collection?: Maybe<Collection>;
  highlight?: Maybe<Highlight>;
};


export type QueryCollectionArgs = {
  id: Scalars['ID']['input'];
};
