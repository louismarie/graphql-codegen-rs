import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type ComputeResourceKeySpecifier = ('id' | 'region' | ComputeResourceKeySpecifier)[];
export type ComputeResourceFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	region?: FieldPolicy<any> | FieldReadFunction<any>
};
export type EndpointConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | EndpointConnectionKeySpecifier)[];
export type EndpointConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type EndpointEdgeKeySpecifier = ('cursor' | 'node' | EndpointEdgeKeySpecifier)[];
export type EndpointEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type InferenceEndpointKeySpecifier = ('config' | 'id' | 'modelName' | 'region' | 'state' | 'tokensProcessed' | 'updatedAt' | InferenceEndpointKeySpecifier)[];
export type InferenceEndpointFieldPolicy = {
	config?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	modelName?: FieldPolicy<any> | FieldReadFunction<any>,
	region?: FieldPolicy<any> | FieldReadFunction<any>,
	state?: FieldPolicy<any> | FieldReadFunction<any>,
	tokensProcessed?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('scaleEndpoint' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	scaleEndpoint?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('endpoint' | 'endpoints' | 'recentTraces' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	endpoint?: FieldPolicy<any> | FieldReadFunction<any>,
	endpoints?: FieldPolicy<any> | FieldReadFunction<any>,
	recentTraces?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('traceStream' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	traceStream?: FieldPolicy<any> | FieldReadFunction<any>
};
export type TraceEventKeySpecifier = ('id' | 'latencyMs' | 'recordedAt' | 'tokenCount' | TraceEventKeySpecifier)[];
export type TraceEventFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	latencyMs?: FieldPolicy<any> | FieldReadFunction<any>,
	recordedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	tokenCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	ComputeResource: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ComputeResourceKeySpecifier | (() => undefined | ComputeResourceKeySpecifier),
		fields?: ComputeResourceFieldPolicy,
	},
	EndpointConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | EndpointConnectionKeySpecifier | (() => undefined | EndpointConnectionKeySpecifier),
		fields?: EndpointConnectionFieldPolicy,
	},
	EndpointEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | EndpointEdgeKeySpecifier | (() => undefined | EndpointEdgeKeySpecifier),
		fields?: EndpointEdgeFieldPolicy,
	},
	InferenceEndpoint: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | InferenceEndpointKeySpecifier | (() => undefined | InferenceEndpointKeySpecifier),
		fields?: InferenceEndpointFieldPolicy,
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
	TraceEvent: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | TraceEventKeySpecifier | (() => undefined | TraceEventKeySpecifier),
		fields?: TraceEventFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;