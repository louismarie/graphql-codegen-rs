import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type NodeKeySpecifier = ('id' | NodeKeySpecifier)[];
export type NodeFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('node' | 'repositories' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	node?: FieldPolicy<any> | FieldReadFunction<any>,
	repositories?: FieldPolicy<any> | FieldReadFunction<any>
};
export type RepositoryKeySpecifier = ('createdAt' | 'id' | 'name' | RepositoryKeySpecifier)[];
export type RepositoryFieldPolicy = {
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>
};
export type RepositoryConnectionKeySpecifier = ('edges' | 'pageInfo' | 'totalCount' | RepositoryConnectionKeySpecifier)[];
export type RepositoryConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type RepositoryEdgeKeySpecifier = ('cursor' | 'node' | RepositoryEdgeKeySpecifier)[];
export type RepositoryEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Node?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | NodeKeySpecifier | (() => undefined | NodeKeySpecifier),
		fields?: NodeFieldPolicy,
	},
	PageInfo?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PageInfoKeySpecifier | (() => undefined | PageInfoKeySpecifier),
		fields?: PageInfoFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	Repository?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | RepositoryKeySpecifier | (() => undefined | RepositoryKeySpecifier),
		fields?: RepositoryFieldPolicy,
	},
	RepositoryConnection?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | RepositoryConnectionKeySpecifier | (() => undefined | RepositoryConnectionKeySpecifier),
		fields?: RepositoryConnectionFieldPolicy,
	},
	RepositoryEdge?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | RepositoryEdgeKeySpecifier | (() => undefined | RepositoryEdgeKeySpecifier),
		fields?: RepositoryEdgeFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;