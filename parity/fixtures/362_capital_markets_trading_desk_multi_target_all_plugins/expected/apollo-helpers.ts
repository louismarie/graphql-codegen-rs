import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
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
	FillConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | FillConnectionKeySpecifier | (() => undefined | FillConnectionKeySpecifier),
		fields?: FillConnectionFieldPolicy,
	},
	FillEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | FillEdgeKeySpecifier | (() => undefined | FillEdgeKeySpecifier),
		fields?: FillEdgeFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	TradeFill: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | TradeFillKeySpecifier | (() => undefined | TradeFillKeySpecifier),
		fields?: TradeFillFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;