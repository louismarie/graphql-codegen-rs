import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AuditEventKeySpecifier = ('action' | 'actor' | 'id' | 'occurredAt' | AuditEventKeySpecifier)[];
export type AuditEventFieldPolicy = {
	action?: FieldPolicy<any> | FieldReadFunction<any>,
	actor?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	occurredAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('applyCredit' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	applyCredit?: FieldPolicy<any> | FieldReadFunction<any>
};
export type NodeKeySpecifier = ('id' | NodeKeySpecifier)[];
export type NodeFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ProjectKeySpecifier = ('id' | 'key' | 'title' | 'workspace' | ProjectKeySpecifier)[];
export type ProjectFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	key?: FieldPolicy<any> | FieldReadFunction<any>,
	title?: FieldPolicy<any> | FieldReadFunction<any>,
	workspace?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('workspace' | 'workspaces' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	workspace?: FieldPolicy<any> | FieldReadFunction<any>,
	workspaces?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('workspaceEvents' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	workspaceEvents?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WorkspaceKeySpecifier = ('createdAt' | 'id' | 'monthlySpend' | 'name' | 'plan' | 'projects' | 'recentEvents' | 'slug' | WorkspaceKeySpecifier)[];
export type WorkspaceFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	monthlySpend?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>,
	plan?: FieldPolicy<any> | FieldReadFunction<any>,
	projects?: FieldPolicy<any> | FieldReadFunction<any>,
	recentEvents?: FieldPolicy<any> | FieldReadFunction<any>,
	slug?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WorkspaceConnectionKeySpecifier = ('edges' | 'pageInfo' | 'totalCount' | WorkspaceConnectionKeySpecifier)[];
export type WorkspaceConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WorkspaceEdgeKeySpecifier = ('cursor' | 'node' | WorkspaceEdgeKeySpecifier)[];
export type WorkspaceEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	AuditEvent: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | AuditEventKeySpecifier | (() => undefined | AuditEventKeySpecifier),
		fields?: AuditEventFieldPolicy,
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
	Project: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ProjectKeySpecifier | (() => undefined | ProjectKeySpecifier),
		fields?: ProjectFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	Workspace: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | WorkspaceKeySpecifier | (() => undefined | WorkspaceKeySpecifier),
		fields?: WorkspaceFieldPolicy,
	},
	WorkspaceConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | WorkspaceConnectionKeySpecifier | (() => undefined | WorkspaceConnectionKeySpecifier),
		fields?: WorkspaceConnectionFieldPolicy,
	},
	WorkspaceEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | WorkspaceEdgeKeySpecifier | (() => undefined | WorkspaceEdgeKeySpecifier),
		fields?: WorkspaceEdgeFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;