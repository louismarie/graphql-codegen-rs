import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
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
	BundleHit: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BundleHitKeySpecifier | (() => undefined | BundleHitKeySpecifier),
		fields?: BundleHitFieldPolicy,
	},
	DeepAnalyticsHit: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | DeepAnalyticsHitKeySpecifier | (() => undefined | DeepAnalyticsHitKeySpecifier),
		fields?: DeepAnalyticsHitFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Node: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | NodeKeySpecifier | (() => undefined | NodeKeySpecifier),
		fields?: NodeFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Product: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ProductKeySpecifier | (() => undefined | ProductKeySpecifier),
		fields?: ProductFieldPolicy,
	},
	ProductConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ProductConnectionKeySpecifier | (() => undefined | ProductConnectionKeySpecifier),
		fields?: ProductConnectionFieldPolicy,
	},
	ProductEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ProductEdgeKeySpecifier | (() => undefined | ProductEdgeKeySpecifier),
		fields?: ProductEdgeFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Review: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ReviewKeySpecifier | (() => undefined | ReviewKeySpecifier),
		fields?: ReviewFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;