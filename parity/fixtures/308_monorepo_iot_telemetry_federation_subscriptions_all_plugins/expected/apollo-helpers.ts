import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type DeviceKeySpecifier = ('firmware' | 'lastSeenAt' | 'serial' | 'state' | DeviceKeySpecifier)[];
export type DeviceFieldPolicy = {
	firmware?: FieldPolicy<any> | FieldReadFunction<any>,
	lastSeenAt?: FieldPolicy<any> | FieldReadFunction<any>,
	serial?: FieldPolicy<any> | FieldReadFunction<any>,
	state?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('configureAlert' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	configureAlert?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('device' | 'readings' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	device?: FieldPolicy<any> | FieldReadFunction<any>,
	readings?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ReadingKeySpecifier = ('batteryPct' | 'id' | 'recordedAt' | 'tempC' | ReadingKeySpecifier)[];
export type ReadingFieldPolicy = {
	batteryPct?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	recordedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	tempC?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('readingReceived' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	readingReceived?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Device?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | DeviceKeySpecifier | (() => undefined | DeviceKeySpecifier),
		fields?: DeviceFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Reading?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ReadingKeySpecifier | (() => undefined | ReadingKeySpecifier),
		fields?: ReadingFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;