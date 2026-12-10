import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AppMutationKeySpecifier = ('archiveProject' | AppMutationKeySpecifier)[];
export type AppMutationFieldPolicy = {
	archiveProject?: FieldPolicy<any> | FieldReadFunction<any>
};
export type AppQueryKeySpecifier = ('workspace' | AppQueryKeySpecifier)[];
export type AppQueryFieldPolicy = {
	workspace?: FieldPolicy<any> | FieldReadFunction<any>
};
export type AppSubscriptionKeySpecifier = ('projectChanged' | AppSubscriptionKeySpecifier)[];
export type AppSubscriptionFieldPolicy = {
	projectChanged?: FieldPolicy<any> | FieldReadFunction<any>
};
export type IdentifiableKeySpecifier = ('id' | IdentifiableKeySpecifier)[];
export type IdentifiableFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ProjectKeySpecifier = ('id' | 'key' | 'workspace' | ProjectKeySpecifier)[];
export type ProjectFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	key?: FieldPolicy<any> | FieldReadFunction<any>,
	workspace?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WorkspaceKeySpecifier = ('id' | 'name' | WorkspaceKeySpecifier)[];
export type WorkspaceFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	AppMutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | AppMutationKeySpecifier | (() => undefined | AppMutationKeySpecifier),
		fields?: AppMutationFieldPolicy,
	},
	AppQuery?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | AppQueryKeySpecifier | (() => undefined | AppQueryKeySpecifier),
		fields?: AppQueryFieldPolicy,
	},
	AppSubscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | AppSubscriptionKeySpecifier | (() => undefined | AppSubscriptionKeySpecifier),
		fields?: AppSubscriptionFieldPolicy,
	},
	Identifiable: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | IdentifiableKeySpecifier | (() => undefined | IdentifiableKeySpecifier),
		fields?: IdentifiableFieldPolicy,
	},
	Project: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | ProjectKeySpecifier | (() => undefined | ProjectKeySpecifier),
		fields?: ProjectFieldPolicy,
	},
	Workspace: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | WorkspaceKeySpecifier | (() => undefined | WorkspaceKeySpecifier),
		fields?: WorkspaceFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;