import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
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
	Address: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | AddressKeySpecifier | (() => undefined | AddressKeySpecifier),
		fields?: AddressFieldPolicy,
	},
	Bundle: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BundleKeySpecifier | (() => undefined | BundleKeySpecifier),
		fields?: BundleFieldPolicy,
	},
	Customer: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | CustomerKeySpecifier | (() => undefined | CustomerKeySpecifier),
		fields?: CustomerFieldPolicy,
	},
	Merchandisable: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MerchandisableKeySpecifier | (() => undefined | MerchandisableKeySpecifier),
		fields?: MerchandisableFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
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
	Warehouse: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | WarehouseKeySpecifier | (() => undefined | WarehouseKeySpecifier),
		fields?: WarehouseFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;