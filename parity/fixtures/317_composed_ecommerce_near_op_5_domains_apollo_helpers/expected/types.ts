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

export type Address = {
  __typename?: 'Address';
  city: Scalars['String']['output'];
  countryCode: Scalars['String']['output'];
  postalCode: Scalars['String']['output'];
};

export type Bundle = Merchandisable & {
  __typename?: 'Bundle';
  items: Array<Product>;
  sku: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type CatalogEntry = Bundle | Product;

export type Customer = {
  __typename?: 'Customer';
  createdAt: Scalars['DateTime']['output'];
  defaultAddress?: Maybe<Address>;
  displayName: Scalars['String']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  reviews: Array<Review>;
  tier: CustomerTier;
};

export enum CustomerTier {
  Plus = 'PLUS',
  Standard = 'STANDARD',
  Vip = 'VIP'
}

export type Merchandisable = {
  sku: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  reserveStock: Product;
};


export type MutationReserveStockArgs = {
  input: ReserveStockInput;
};

export type Product = Merchandisable & {
  __typename?: 'Product';
  availableQty: Scalars['Int']['output'];
  averageRating: Scalars['Float']['output'];
  category: Scalars['String']['output'];
  discountPercent: Scalars['Int']['output'];
  inStock: Scalars['Boolean']['output'];
  listPrice: Scalars['Money']['output'];
  reviews: Array<Review>;
  shippingFee: Scalars['Money']['output'];
  sku: Scalars['String']['output'];
  title: Scalars['String']['output'];
  warehouse: Warehouse;
  weightGrams: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  customer?: Maybe<Customer>;
  product?: Maybe<Product>;
  recentReviews: Array<Review>;
  searchCatalog: Array<CatalogEntry>;
};


export type QueryCustomerArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProductArgs = {
  sku: Scalars['String']['input'];
};


export type QueryRecentReviewsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySearchCatalogArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
};

export type ReserveStockInput = {
  quantity: Scalars['Int']['input'];
  sku: Scalars['String']['input'];
};

export type Review = {
  __typename?: 'Review';
  author: Customer;
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  product: Product;
  rating: Scalars['Int']['output'];
};

export type Warehouse = {
  __typename?: 'Warehouse';
  code: Scalars['String']['output'];
  region: Scalars['String']['output'];
};

export type AddressKeySpecifier = ('city' | 'countryCode' | 'postalCode' | AddressKeySpecifier)[];
export type AddressFieldPolicy = {
	city?: FieldPolicy<any> | FieldReadFunction<any>,
	countryCode?: FieldPolicy<any> | FieldReadFunction<any>,
	postalCode?: FieldPolicy<any> | FieldReadFunction<any>
};
export type BundleKeySpecifier = ('items' | 'sku' | 'title' | BundleKeySpecifier)[];
export type BundleFieldPolicy = {
	items?: FieldPolicy<any> | FieldReadFunction<any>,
	sku?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>
};
export type CustomerKeySpecifier = ('createdAt' | 'defaultAddress' | 'displayName' | 'email' | 'id' | 'reviews' | 'tier' | CustomerKeySpecifier)[];
export type CustomerFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	defaultAddress?: FieldPolicy<any> | FieldReadFunction<any>,
	displayName?: FieldPolicy<any> | FieldReadFunction<any>,
	email?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	reviews?: FieldPolicy<any> | FieldReadFunction<any>,
	tier?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MerchandisableKeySpecifier = ('sku' | 'title' | MerchandisableKeySpecifier)[];
export type MerchandisableFieldPolicy = {
	sku?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('reserveStock' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	reserveStock?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ProductKeySpecifier = ('availableQty' | 'averageRating' | 'category' | 'discountPercent' | 'inStock' | 'listPrice' | 'reviews' | 'shippingFee' | 'sku' | 'title' | 'warehouse' | 'weightGrams' | ProductKeySpecifier)[];
export type ProductFieldPolicy = {
	availableQty?: FieldPolicy<any> | FieldReadFunction<any>,
	averageRating?: FieldPolicy<any> | FieldReadFunction<any>,
	category?: FieldPolicy<any> | FieldReadFunction<any>,
	discountPercent?: FieldPolicy<any> | FieldReadFunction<any>,
	inStock?: FieldPolicy<any> | FieldReadFunction<any>,
	listPrice?: FieldPolicy<any> | FieldReadFunction<any>,
	reviews?: FieldPolicy<any> | FieldReadFunction<any>,
	shippingFee?: FieldPolicy<any> | FieldReadFunction<any>,
	sku?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>,
	warehouse?: FieldPolicy<any> | FieldReadFunction<any>,
	weightGrams?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('customer' | 'product' | 'recentReviews' | 'searchCatalog' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	customer?: FieldPolicy<any> | FieldReadFunction<any>,
	product?: FieldPolicy<any> | FieldReadFunction<any>,
	recentReviews?: FieldPolicy<any> | FieldReadFunction<any>,
	searchCatalog?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ReviewKeySpecifier = ('author' | 'body' | 'createdAt' | 'id' | 'product' | 'rating' | ReviewKeySpecifier)[];
export type ReviewFieldPolicy = {
	author?: FieldPolicy<any> | FieldReadFunction<any>,
	body?: FieldPolicy<any> | FieldReadFunction<any>,
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	product?: FieldPolicy<any> | FieldReadFunction<any>,
	rating?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WarehouseKeySpecifier = ('code' | 'region' | WarehouseKeySpecifier)[];
export type WarehouseFieldPolicy = {
	code?: FieldPolicy<any> | FieldReadFunction<any>,
	region?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Address?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | AddressKeySpecifier | (() => undefined | AddressKeySpecifier),
		fields?: AddressFieldPolicy,
	},
	Bundle?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | BundleKeySpecifier | (() => undefined | BundleKeySpecifier),
		fields?: BundleFieldPolicy,
	},
	Customer?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | CustomerKeySpecifier | (() => undefined | CustomerKeySpecifier),
		fields?: CustomerFieldPolicy,
	},
	Merchandisable?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MerchandisableKeySpecifier | (() => undefined | MerchandisableKeySpecifier),
		fields?: MerchandisableFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Product?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ProductKeySpecifier | (() => undefined | ProductKeySpecifier),
		fields?: ProductFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Review?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ReviewKeySpecifier | (() => undefined | ReviewKeySpecifier),
		fields?: ReviewFieldPolicy,
	},
	Warehouse?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | WarehouseKeySpecifier | (() => undefined | WarehouseKeySpecifier),
		fields?: WarehouseFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;