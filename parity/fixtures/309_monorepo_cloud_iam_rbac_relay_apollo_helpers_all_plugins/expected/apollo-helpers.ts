import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type HumanUserKeySpecifier = ('email' | 'id' | 'name' | HumanUserKeySpecifier)[];
export type HumanUserFieldPolicy = {
	email?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>
};
export type IamMutationKeySpecifier = ('revokeBinding' | IamMutationKeySpecifier)[];
export type IamMutationFieldPolicy = {
	revokeBinding?: FieldPolicy<any> | FieldReadFunction<any>
};
export type IamQueryKeySpecifier = ('bindings' | IamQueryKeySpecifier)[];
export type IamQueryFieldPolicy = {
	bindings?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PolicyBindingKeySpecifier = ('effect' | 'id' | 'principal' | PolicyBindingKeySpecifier)[];
export type PolicyBindingFieldPolicy = {
	effect?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	principal?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PolicyBindingConnectionKeySpecifier = ('edges' | 'pageInfo' | PolicyBindingConnectionKeySpecifier)[];
export type PolicyBindingConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PolicyBindingEdgeKeySpecifier = ('cursor' | 'node' | PolicyBindingEdgeKeySpecifier)[];
export type PolicyBindingEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PrincipalKeySpecifier = ('id' | 'name' | PrincipalKeySpecifier)[];
export type PrincipalFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ServiceAccountKeySpecifier = ('clientId' | 'id' | 'name' | 'rotatedAt' | ServiceAccountKeySpecifier)[];
export type ServiceAccountFieldPolicy = {
	clientId?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>,
	rotatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	HumanUser: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | HumanUserKeySpecifier | (() => undefined | HumanUserKeySpecifier),
		fields?: HumanUserFieldPolicy,
	},
	IamMutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | IamMutationKeySpecifier | (() => undefined | IamMutationKeySpecifier),
		fields?: IamMutationFieldPolicy,
	},
	IamQuery?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | IamQueryKeySpecifier | (() => undefined | IamQueryKeySpecifier),
		fields?: IamQueryFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	PolicyBinding: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PolicyBindingKeySpecifier | (() => undefined | PolicyBindingKeySpecifier),
		fields?: PolicyBindingFieldPolicy,
	},
	PolicyBindingConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PolicyBindingConnectionKeySpecifier | (() => undefined | PolicyBindingConnectionKeySpecifier),
		fields?: PolicyBindingConnectionFieldPolicy,
	},
	PolicyBindingEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PolicyBindingEdgeKeySpecifier | (() => undefined | PolicyBindingEdgeKeySpecifier),
		fields?: PolicyBindingEdgeFieldPolicy,
	},
	Principal: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PrincipalKeySpecifier | (() => undefined | PrincipalKeySpecifier),
		fields?: PrincipalFieldPolicy,
	},
	ServiceAccount: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ServiceAccountKeySpecifier | (() => undefined | ServiceAccountKeySpecifier),
		fields?: ServiceAccountFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;