import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type CarrierKeySpecifier = ('active' | 'name' | 'scac' | CarrierKeySpecifier)[];
export type CarrierFieldPolicy = {
	active?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>,
	scac?: FieldPolicy<any> | FieldReadFunction<any>
};
export type CheckpointKeySpecifier = ('location' | 'recordedAt' | 'status' | CheckpointKeySpecifier)[];
export type CheckpointFieldPolicy = {
	location?: FieldPolicy<any> | FieldReadFunction<any>,
	recordedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	status?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('carrier' | 'shipment' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	carrier?: FieldPolicy<any> | FieldReadFunction<any>,
	shipment?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ShipmentKeySpecifier = ('carrier' | 'checkpoints' | 'createdAt' | 'delivered' | 'estimatedDutyUsd' | 'hsCode' | 'mode' | 'trackingId' | 'weightKg' | ShipmentKeySpecifier)[];
export type ShipmentFieldPolicy = {
	carrier?: FieldPolicy<any> | FieldReadFunction<any>,
	checkpoints?: FieldPolicy<any> | FieldReadFunction<any>,
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	delivered?: FieldPolicy<any> | FieldReadFunction<any>,
	estimatedDutyUsd?: FieldPolicy<any> | FieldReadFunction<any>,
	hsCode?: FieldPolicy<any> | FieldReadFunction<any>,
	mode?: FieldPolicy<any> | FieldReadFunction<any>,
	trackingId?: FieldPolicy<any> | FieldReadFunction<any>,
	weightKg?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('shipmentCheckpoints' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	shipmentCheckpoints?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Carrier: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | CarrierKeySpecifier | (() => undefined | CarrierKeySpecifier),
		fields?: CarrierFieldPolicy,
	},
	Checkpoint: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | CheckpointKeySpecifier | (() => undefined | CheckpointKeySpecifier),
		fields?: CheckpointFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Shipment: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ShipmentKeySpecifier | (() => undefined | ShipmentKeySpecifier),
		fields?: ShipmentFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;