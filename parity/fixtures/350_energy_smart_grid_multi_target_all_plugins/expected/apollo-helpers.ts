import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type GridAssetKeySpecifier = ('id' | 'substationCode' | GridAssetKeySpecifier)[];
export type GridAssetFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	substationCode?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MeterConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | MeterConnectionKeySpecifier)[];
export type MeterConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MeterEdgeKeySpecifier = ('cursor' | 'node' | MeterEdgeKeySpecifier)[];
export type MeterEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MeterReadingKeySpecifier = ('capturedAt' | 'id' | 'kwh' | 'meterId' | MeterReadingKeySpecifier)[];
export type MeterReadingFieldPolicy = {
	capturedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	kwh?: FieldPolicy<any> | FieldReadFunction<any>,
	meterId?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('dispatchCurtailment' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	dispatchCurtailment?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('meter' | 'meters' | 'readings' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	meter?: FieldPolicy<any> | FieldReadFunction<any>,
	meters?: FieldPolicy<any> | FieldReadFunction<any>,
	readings?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SmartMeterKeySpecifier = ('currentKw' | 'id' | 'lastReadingAt' | 'serialNumber' | 'status' | 'substationCode' | SmartMeterKeySpecifier)[];
export type SmartMeterFieldPolicy = {
	currentKw?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	lastReadingAt?: FieldPolicy<any> | FieldReadFunction<any>,
	serialNumber?: FieldPolicy<any> | FieldReadFunction<any>,
	status?: FieldPolicy<any> | FieldReadFunction<any>,
	substationCode?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('liveMeterReading' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	liveMeterReading?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	GridAsset: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | GridAssetKeySpecifier | (() => undefined | GridAssetKeySpecifier),
		fields?: GridAssetFieldPolicy,
	},
	MeterConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MeterConnectionKeySpecifier | (() => undefined | MeterConnectionKeySpecifier),
		fields?: MeterConnectionFieldPolicy,
	},
	MeterEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MeterEdgeKeySpecifier | (() => undefined | MeterEdgeKeySpecifier),
		fields?: MeterEdgeFieldPolicy,
	},
	MeterReading: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MeterReadingKeySpecifier | (() => undefined | MeterReadingKeySpecifier),
		fields?: MeterReadingFieldPolicy,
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
	SmartMeter: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SmartMeterKeySpecifier | (() => undefined | SmartMeterKeySpecifier),
		fields?: SmartMeterFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;