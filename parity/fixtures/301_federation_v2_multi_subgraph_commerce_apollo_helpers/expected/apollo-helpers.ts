import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type ProductKeySpecifier = ('discountedPrice' | 'internalCost' | 'listPrice' | 'sku' | 'title' | 'upc' | ProductKeySpecifier)[];
export type ProductFieldPolicy = {
	discountedPrice?: FieldPolicy<any> | FieldReadFunction<any>,
	internalCost?: FieldPolicy<any> | FieldReadFunction<any>,
	listPrice?: FieldPolicy<any> | FieldReadFunction<any>,
	sku?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>,
	upc?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('product' | 'recentReviews' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	product?: FieldPolicy<any> | FieldReadFunction<any>,
	recentReviews?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ReviewKeySpecifier = ('body' | 'id' | 'product' | 'rating' | ReviewKeySpecifier)[];
export type ReviewFieldPolicy = {
	body?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	product?: FieldPolicy<any> | FieldReadFunction<any>,
	rating?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SellableKeySpecifier = ('sku' | SellableKeySpecifier)[];
export type SellableFieldPolicy = {
	sku?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Product: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ProductKeySpecifier | (() => undefined | ProductKeySpecifier),
		fields?: ProductFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Review: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ReviewKeySpecifier | (() => undefined | ReviewKeySpecifier),
		fields?: ReviewFieldPolicy,
	},
	Sellable: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SellableKeySpecifier | (() => undefined | SellableKeySpecifier),
		fields?: SellableFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;