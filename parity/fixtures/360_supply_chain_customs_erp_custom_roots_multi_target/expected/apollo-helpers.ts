import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type ContainerShipmentKeySpecifier = ('destinationPort' | 'eta' | 'grossWeight' | 'id' | 'originPort' | 'status' | ContainerShipmentKeySpecifier)[];
export type ContainerShipmentFieldPolicy = {
	destinationPort?: FieldPolicy<any> | FieldReadFunction<any>,
	eta?: FieldPolicy<any> | FieldReadFunction<any>,
	grossWeight?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	originPort?: FieldPolicy<any> | FieldReadFunction<any>,
	status?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ErpMutationKeySpecifier = ('clearCustoms' | ErpMutationKeySpecifier)[];
export type ErpMutationFieldPolicy = {
	clearCustoms?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ErpQueryKeySpecifier = ('shipment' | 'shipments' | ErpQueryKeySpecifier)[];
export type ErpQueryFieldPolicy = {
	shipment?: FieldPolicy<any> | FieldReadFunction<any>,
	shipments?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ErpSubscriptionKeySpecifier = ('customsStatusStream' | ErpSubscriptionKeySpecifier)[];
export type ErpSubscriptionFieldPolicy = {
	customsStatusStream?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ShipmentConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | ShipmentConnectionKeySpecifier)[];
export type ShipmentConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ShipmentEdgeKeySpecifier = ('cursor' | 'node' | ShipmentEdgeKeySpecifier)[];
export type ShipmentEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TrackableCargoKeySpecifier = ('id' | 'originPort' | TrackableCargoKeySpecifier)[];
export type TrackableCargoFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	originPort?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	ContainerShipment: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ContainerShipmentKeySpecifier | (() => undefined | ContainerShipmentKeySpecifier),
		fields?: ContainerShipmentFieldPolicy,
	},
	ErpMutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ErpMutationKeySpecifier | (() => undefined | ErpMutationKeySpecifier),
		fields?: ErpMutationFieldPolicy,
	},
	ErpQuery?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ErpQueryKeySpecifier | (() => undefined | ErpQueryKeySpecifier),
		fields?: ErpQueryFieldPolicy,
	},
	ErpSubscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ErpSubscriptionKeySpecifier | (() => undefined | ErpSubscriptionKeySpecifier),
		fields?: ErpSubscriptionFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	ShipmentConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ShipmentConnectionKeySpecifier | (() => undefined | ShipmentConnectionKeySpecifier),
		fields?: ShipmentConnectionFieldPolicy,
	},
	ShipmentEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ShipmentEdgeKeySpecifier | (() => undefined | ShipmentEdgeKeySpecifier),
		fields?: ShipmentEdgeFieldPolicy,
	},
	TrackableCargo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | TrackableCargoKeySpecifier | (() => undefined | TrackableCargoKeySpecifier),
		fields?: TrackableCargoFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;