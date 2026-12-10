import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AutoPolicyKeySpecifier = ('id' | 'policyNumber' | 'vin' | AutoPolicyKeySpecifier)[];
export type AutoPolicyFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	policyNumber?: FieldPolicy<any> | FieldReadFunction<any>,
	vin?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ClaimKeySpecifier = ('claimNumber' | 'claimedAmount' | 'filedAt' | 'id' | 'policy' | 'state' | ClaimKeySpecifier)[];
export type ClaimFieldPolicy = {
	claimNumber?: FieldPolicy<any> | FieldReadFunction<any>,
	claimedAmount?: FieldPolicy<any> | FieldReadFunction<any>,
	filedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	policy?: FieldPolicy<any> | FieldReadFunction<any>,
	state?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ClaimConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | ClaimConnectionKeySpecifier)[];
export type ClaimConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ClaimEdgeKeySpecifier = ('cursor' | 'node' | ClaimEdgeKeySpecifier)[];
export type ClaimEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('settleClaim' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	settleClaim?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PolicyDocumentKeySpecifier = ('id' | 'policyNumber' | PolicyDocumentKeySpecifier)[];
export type PolicyDocumentFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	policyNumber?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PropertyPolicyKeySpecifier = ('id' | 'parcelId' | 'policyNumber' | PropertyPolicyKeySpecifier)[];
export type PropertyPolicyFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	parcelId?: FieldPolicy<any> | FieldReadFunction<any>,
	policyNumber?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('claim' | 'claims' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	claim?: FieldPolicy<any> | FieldReadFunction<any>,
	claims?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('claimStateChanged' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	claimStateChanged?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	AutoPolicy: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | AutoPolicyKeySpecifier | (() => undefined | AutoPolicyKeySpecifier),
		fields?: AutoPolicyFieldPolicy,
	},
	Claim: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClaimKeySpecifier | (() => undefined | ClaimKeySpecifier),
		fields?: ClaimFieldPolicy,
	},
	ClaimConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClaimConnectionKeySpecifier | (() => undefined | ClaimConnectionKeySpecifier),
		fields?: ClaimConnectionFieldPolicy,
	},
	ClaimEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClaimEdgeKeySpecifier | (() => undefined | ClaimEdgeKeySpecifier),
		fields?: ClaimEdgeFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PageInfo: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	PolicyDocument: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PolicyDocumentKeySpecifier | (() => undefined | PolicyDocumentKeySpecifier),
		fields?: PolicyDocumentFieldPolicy,
	},
	PropertyPolicy: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PropertyPolicyKeySpecifier | (() => undefined | PropertyPolicyKeySpecifier),
		fields?: PropertyPolicyFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;