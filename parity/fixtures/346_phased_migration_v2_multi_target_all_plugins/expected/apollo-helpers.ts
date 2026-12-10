import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type EntityKeySpecifier = ('createdAt' | 'id' | EntityKeySpecifier)[];
export type EntityFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MemberKeySpecifier = ('createdAt' | 'displayName' | 'fullName' | 'id' | 'role' | MemberKeySpecifier)[];
export type MemberFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	displayName?: FieldPolicy<any> | FieldReadFunction<any>,
	fullName?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	role?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('updateBilling' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	updateBilling?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('account' | 'accounts' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	account?: FieldPolicy<any> | FieldReadFunction<any>,
	accounts?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('accountUpdated' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	accountUpdated?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WorkspaceAccountKeySpecifier = ('createdAt' | 'id' | 'members' | 'slug' | 'tier' | WorkspaceAccountKeySpecifier)[];
export type WorkspaceAccountFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	members?: FieldPolicy<any> | FieldReadFunction<any>,
	slug?: FieldPolicy<any> | FieldReadFunction<any>,
	tier?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Entity: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | EntityKeySpecifier | (() => undefined | EntityKeySpecifier),
		fields?: EntityFieldPolicy,
	},
	Member: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MemberKeySpecifier | (() => undefined | MemberKeySpecifier),
		fields?: MemberFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	},
	WorkspaceAccount: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | WorkspaceAccountKeySpecifier | (() => undefined | WorkspaceAccountKeySpecifier),
		fields?: WorkspaceAccountFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;