import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type ClusterConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | ClusterConnectionKeySpecifier)[];
export type ClusterConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ClusterEdgeKeySpecifier = ('cursor' | 'node' | ClusterEdgeKeySpecifier)[];
export type ClusterEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type CostMetricKeySpecifier = ('id' | 'measuredAt' | 'operationName' | 'staticCost' | CostMetricKeySpecifier)[];
export type CostMetricFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	measuredAt?: FieldPolicy<any> | FieldReadFunction<any>,
	operationName?: FieldPolicy<any> | FieldReadFunction<any>,
	staticCost?: FieldPolicy<any> | FieldReadFunction<any>
};
export type IncidentNoticeKeySpecifier = ('createdAt' | 'id' | 'summary' | IncidentNoticeKeySpecifier)[];
export type IncidentNoticeFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	summary?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('updateClusterQuota' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	updateClusterQuota?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PlatformNodeKeySpecifier = ('id' | PlatformNodeKeySpecifier)[];
export type PlatformNodeFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('cluster' | 'clusters' | 'platformFeed' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	cluster?: FieldPolicy<any> | FieldReadFunction<any>,
	clusters?: FieldPolicy<any> | FieldReadFunction<any>,
	platformFeed?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ServiceClusterKeySpecifier = ('id' | 'legacyRegionCode' | 'metrics' | 'monthlyCost' | 'name' | 'region' | 'tier' | ServiceClusterKeySpecifier)[];
export type ServiceClusterFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	legacyRegionCode?: FieldPolicy<any> | FieldReadFunction<any>,
	metrics?: FieldPolicy<any> | FieldReadFunction<any>,
	monthlyCost?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>,
	region?: FieldPolicy<any> | FieldReadFunction<any>,
	tier?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('clusterCostEvents' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	clusterCostEvents?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	ClusterConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClusterConnectionKeySpecifier | (() => undefined | ClusterConnectionKeySpecifier),
		fields?: ClusterConnectionFieldPolicy,
	},
	ClusterEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClusterEdgeKeySpecifier | (() => undefined | ClusterEdgeKeySpecifier),
		fields?: ClusterEdgeFieldPolicy,
	},
	CostMetric: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | CostMetricKeySpecifier | (() => undefined | CostMetricKeySpecifier),
		fields?: CostMetricFieldPolicy,
	},
	IncidentNotice: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | IncidentNoticeKeySpecifier | (() => undefined | IncidentNoticeKeySpecifier),
		fields?: IncidentNoticeFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	PlatformNode: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PlatformNodeKeySpecifier | (() => undefined | PlatformNodeKeySpecifier),
		fields?: PlatformNodeFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	ServiceCluster: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ServiceClusterKeySpecifier | (() => undefined | ServiceClusterKeySpecifier),
		fields?: ServiceClusterFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;