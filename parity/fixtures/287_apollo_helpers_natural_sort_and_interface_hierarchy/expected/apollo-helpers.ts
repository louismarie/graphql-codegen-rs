import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type EntityKeySpecifier = ('id' | EntityKeySpecifier)[];
export type EntityFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type Metric1KeySpecifier = ('createdAt' | 'id' | 'p50' | 'updatedAt' | Metric1KeySpecifier)[];
export type Metric1FieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	p50?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type Metric2KeySpecifier = ('createdAt' | 'id' | 'p95' | 'updatedAt' | Metric2KeySpecifier)[];
export type Metric2FieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	p95?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type Metric10KeySpecifier = ('createdAt' | 'id' | 'p99' | 'updatedAt' | Metric10KeySpecifier)[];
export type Metric10FieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	p99?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('m1' | 'm2' | 'm10' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	m1?: FieldPolicy<any> | FieldReadFunction<any>,
	m2?: FieldPolicy<any> | FieldReadFunction<any>,
	m10?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TimestampedKeySpecifier = ('createdAt' | 'id' | 'updatedAt' | TimestampedKeySpecifier)[];
export type TimestampedFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Entity: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | EntityKeySpecifier | (() => undefined | EntityKeySpecifier),
		fields?: EntityFieldPolicy,
	},
	Metric1: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | Metric1KeySpecifier | (() => undefined | Metric1KeySpecifier),
		fields?: Metric1FieldPolicy,
	},
	Metric2: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | Metric2KeySpecifier | (() => undefined | Metric2KeySpecifier),
		fields?: Metric2FieldPolicy,
	},
	Metric10: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | Metric10KeySpecifier | (() => undefined | Metric10KeySpecifier),
		fields?: Metric10FieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Timestamped: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | TimestampedKeySpecifier | (() => undefined | TimestampedKeySpecifier),
		fields?: TimestampedFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;