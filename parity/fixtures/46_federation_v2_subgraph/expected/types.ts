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
  Money: { input: string; output: string; }
};

export type Account = {
  __typename?: 'Account';
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  reviews: Array<Review>;
};


export type AccountReviewsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export enum AvailabilityState {
  Backorder = 'BACKORDER',
  Discontinued = 'DISCONTINUED',
  InStock = 'IN_STOCK'
}

export type Mutation = {
  __typename?: 'Mutation';
  publishReview: Review;
};


export type MutationPublishReviewArgs = {
  input: PublishReviewInput;
};

export type Product = {
  __typename?: 'Product';
  availability: AvailabilityState;
  createdAt: Scalars['DateTime']['output'];
  internalCostCents?: Maybe<Scalars['Int']['output']>;
  name: Scalars['String']['output'];
  package: Scalars['String']['output'];
  price: Scalars['Money']['output'];
  shippingEstimate?: Maybe<Scalars['Money']['output']>;
  sku: Scalars['String']['output'];
  upc: Scalars['ID']['output'];
  weightGrams?: Maybe<Scalars['Int']['output']>;
};

export type PublishReviewInput = {
  body: Scalars['String']['input'];
  productUpc: Scalars['ID']['input'];
  rating: Scalars['Int']['input'];
};

export type Query = {
  __typename?: 'Query';
  product?: Maybe<Product>;
  products: Array<Product>;
  recentReviews: Array<Review>;
};


export type QueryProductArgs = {
  upc: Scalars['ID']['input'];
};


export type QueryProductsArgs = {
  upcs: Array<Scalars['ID']['input']>;
};


export type QueryRecentReviewsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type Review = {
  __typename?: 'Review';
  author: Account;
  body: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  product: Product;
  publishedAt: Scalars['DateTime']['output'];
  rating: Scalars['Int']['output'];
};

export type Warehouse = {
  __typename?: 'Warehouse';
  code: Scalars['ID']['output'];
  region: Scalars['String']['output'];
  stockedProducts: Array<Product>;
};
