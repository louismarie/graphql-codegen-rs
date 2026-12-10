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
  Decimal: { input: string; output: string; }
  Timestamp: { input: string; output: string; }
};

export type FillConnection = {
  __typename?: 'FillConnection';
  edges: Array<FillEdge>;
  nodes: Array<TradeFill>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int']['output'];
};

export type FillEdge = {
  __typename?: 'FillEdge';
  cursor: Scalars['String']['output'];
  node: TradeFill;
};

export type Mutation = {
  __typename?: 'Mutation';
  submitOrder: TradeFill;
};


export type MutationSubmitOrderArgs = {
  pricing: OrderPriceInput;
  quantity: Scalars['Decimal']['input'];
  side: Side;
  symbol: Scalars['String']['input'];
};

export type OrderPriceInput =
  { limitPrice: Scalars['Decimal']['input']; marketOrder?: never; stopTrigger?: never; }
  |  { limitPrice?: never; marketOrder: Scalars['Boolean']['input']; stopTrigger?: never; }
  |  { limitPrice?: never; marketOrder?: never; stopTrigger: Scalars['Decimal']['input']; };

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  fill?: Maybe<TradeFill>;
  fills: FillConnection;
};


export type QueryFillArgs = {
  id: Scalars['ID']['input'];
};


export type QueryFillsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  symbol: Scalars['String']['input'];
};

export enum Side {
  Buy = 'BUY',
  Sell = 'SELL'
}

export type Subscription = {
  __typename?: 'Subscription';
  tape: TradeFill;
};


export type SubscriptionTapeArgs = {
  symbol: Scalars['String']['input'];
};

export type TradeFill = {
  __typename?: 'TradeFill';
  executedAt: Scalars['Timestamp']['output'];
  fillPrice: Scalars['Decimal']['output'];
  id: Scalars['ID']['output'];
  quantity: Scalars['Decimal']['output'];
  side: Side;
  symbol: Scalars['String']['output'];
};

export type FillConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | FillConnectionKeySpecifier)[];
export type FillConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type FillEdgeKeySpecifier = ('cursor' | 'node' | FillEdgeKeySpecifier)[];
export type FillEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('submitOrder' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	submitOrder?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('fill' | 'fills' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	fill?: FieldPolicy<any> | FieldReadFunction<any>,
	fills?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('tape' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	tape?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TradeFillKeySpecifier = ('executedAt' | 'fillPrice' | 'id' | 'quantity' | 'side' | 'symbol' | TradeFillKeySpecifier)[];
export type TradeFillFieldPolicy = {
	executedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	fillPrice?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	quantity?: FieldPolicy<any> | FieldReadFunction<any>,
	side?: FieldPolicy<any> | FieldReadFunction<any>,
	symbol?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	FillConnection?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | FillConnectionKeySpecifier | (() => undefined | FillConnectionKeySpecifier),
		fields?: FillConnectionFieldPolicy,
	},
	FillEdge?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | FillEdgeKeySpecifier | (() => undefined | FillEdgeKeySpecifier),
		fields?: FillEdgeFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PageInfo?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	TradeFill?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | TradeFillKeySpecifier | (() => undefined | TradeFillKeySpecifier),
		fields?: TradeFillFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;