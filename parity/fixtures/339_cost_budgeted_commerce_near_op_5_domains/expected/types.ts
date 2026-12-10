import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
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
  Money: { input: number; output: number; }
};

export type BundleHit = {
  __typename?: 'BundleHit';
  bundleCode: Scalars['String']['output'];
  discountPct: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
};

export type CatalogFilterInput = {
  currency?: InputMaybe<CurrencyCode>;
  minPrice?: InputMaybe<Scalars['Money']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  regexTag?: InputMaybe<Scalars['String']['input']>;
};

export type CatalogSearchHit = BundleHit | DeepAnalyticsHit | Product;

export type CheckoutPaymentInput =
  { bankAccountId: Scalars['ID']['input']; cardToken?: never; giftCardCode?: never; }
  |  { bankAccountId?: never; cardToken: Scalars['String']['input']; giftCardCode?: never; }
  |  { bankAccountId?: never; cardToken?: never; giftCardCode: Scalars['String']['input']; };

export enum CurrencyCode {
  Eur = 'EUR',
  Gbp = 'GBP',
  Jpy = 'JPY',
  Usd = 'USD'
}

export type DeepAnalyticsHit = {
  __typename?: 'DeepAnalyticsHit';
  cohort: Scalars['String']['output'];
  events: Array<Review>;
  id: Scalars['ID']['output'];
};


export type DeepAnalyticsHitEventsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  placeQuickOrder: Product;
};


export type MutationPlaceQuickOrderArgs = {
  payment: CheckoutPaymentInput;
  productId: Scalars['ID']['input'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type Product = Node & {
  __typename?: 'Product';
  currency: CurrencyCode;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  price: Scalars['Money']['output'];
  reviews: Array<Review>;
  sku: Scalars['String']['output'];
};


export type ProductReviewsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type ProductConnection = {
  __typename?: 'ProductConnection';
  edges: Array<ProductEdge>;
  nodes: Array<Product>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type ProductEdge = {
  __typename?: 'ProductEdge';
  cursor: Scalars['String']['output'];
  node: Product;
};

export type Query = {
  __typename?: 'Query';
  product?: Maybe<Product>;
  products: ProductConnection;
  searchCatalog: Array<CatalogSearchHit>;
};


export type QueryProductArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProductsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CatalogFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySearchCatalogArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  term: Scalars['String']['input'];
};

export type Review = Node & {
  __typename?: 'Review';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  rating: Scalars['Int']['output'];
};

export type Subscription = {
  __typename?: 'Subscription';
  productPriceChanged: Product;
};


export type SubscriptionProductPriceChangedArgs = {
  sku: Scalars['String']['input'];
};

export type BundleHitKeySpecifier = ('bundleCode' | 'discountPct' | 'id' | BundleHitKeySpecifier)[];
export type BundleHitFieldPolicy = {
	bundleCode?: FieldPolicy<any> | FieldReadFunction<any>,
	discountPct?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type DeepAnalyticsHitKeySpecifier = ('cohort' | 'events' | 'id' | DeepAnalyticsHitKeySpecifier)[];
export type DeepAnalyticsHitFieldPolicy = {
	cohort?: FieldPolicy<any> | FieldReadFunction<any>,
	events?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('placeQuickOrder' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	placeQuickOrder?: FieldPolicy<any> | FieldReadFunction<any>
};
export type NodeKeySpecifier = ('id' | NodeKeySpecifier)[];
export type NodeFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | 'hasPreviousPage' | 'startCursor' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>,
	hasPreviousPage?: FieldPolicy<any> | FieldReadFunction<any>,
	startCursor?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ProductKeySpecifier = ('currency' | 'id' | 'name' | 'price' | 'reviews' | 'sku' | ProductKeySpecifier)[];
export type ProductFieldPolicy = {
	currency?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>,
	price?: FieldPolicy<any> | FieldReadFunction<any>,
	reviews?: FieldPolicy<any> | FieldReadFunction<any>,
	sku?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ProductConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | ProductConnectionKeySpecifier)[];
export type ProductConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ProductEdgeKeySpecifier = ('cursor' | 'node' | ProductEdgeKeySpecifier)[];
export type ProductEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('product' | 'products' | 'searchCatalog' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	product?: FieldPolicy<any> | FieldReadFunction<any>,
	products?: FieldPolicy<any> | FieldReadFunction<any>,
	searchCatalog?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ReviewKeySpecifier = ('body' | 'createdAt' | 'id' | 'rating' | ReviewKeySpecifier)[];
export type ReviewFieldPolicy = {
	body?: FieldPolicy<any> | FieldReadFunction<any>,
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	rating?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('productPriceChanged' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	productPriceChanged?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	BundleHit?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | BundleHitKeySpecifier | (() => undefined | BundleHitKeySpecifier),
		fields?: BundleHitFieldPolicy,
	},
	DeepAnalyticsHit?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | DeepAnalyticsHitKeySpecifier | (() => undefined | DeepAnalyticsHitKeySpecifier),
		fields?: DeepAnalyticsHitFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Node?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | NodeKeySpecifier | (() => undefined | NodeKeySpecifier),
		fields?: NodeFieldPolicy,
	},
	PageInfo?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Product?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ProductKeySpecifier | (() => undefined | ProductKeySpecifier),
		fields?: ProductFieldPolicy,
	},
	ProductConnection?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ProductConnectionKeySpecifier | (() => undefined | ProductConnectionKeySpecifier),
		fields?: ProductConnectionFieldPolicy,
	},
	ProductEdge?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ProductEdgeKeySpecifier | (() => undefined | ProductEdgeKeySpecifier),
		fields?: ProductEdgeFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Review?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ReviewKeySpecifier | (() => undefined | ReviewKeySpecifier),
		fields?: ReviewFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;