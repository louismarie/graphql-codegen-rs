import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AuditedKeySpecifier = ('id' | 'updatedAt' | AuditedKeySpecifier)[];
export type AuditedFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type BiospecimenKeySpecifier = ('id' | 'phase' | 'protocolCode' | 'sampleBarcode' | 'updatedAt' | BiospecimenKeySpecifier)[];
export type BiospecimenFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	phase?: FieldPolicy<any> | FieldReadFunction<any>,
	protocolCode?: FieldPolicy<any> | FieldReadFunction<any>,
	sampleBarcode?: FieldPolicy<any> | FieldReadFunction<any>,
	updatedAt?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ClinicalEntityKeySpecifier = ('id' | 'protocolCode' | ClinicalEntityKeySpecifier)[];
export type ClinicalEntityFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	protocolCode?: FieldPolicy<any> | FieldReadFunction<any>
};
export type IdentifiableKeySpecifier = ('id' | IdentifiableKeySpecifier)[];
export type IdentifiableFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('advanceTrialPhase' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	advanceTrialPhase?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PageInfoKeySpecifier = ('endCursor' | 'hasNextPage' | PageInfoKeySpecifier)[];
export type PageInfoFieldPolicy = {
	endCursor?: FieldPolicy<any> | FieldReadFunction<any>,
	hasNextPage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('clinicalEntities' | 'specimen' | 'specimens' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	clinicalEntities?: FieldPolicy<any> | FieldReadFunction<any>,
	specimen?: FieldPolicy<any> | FieldReadFunction<any>,
	specimens?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SpecimenConnectionKeySpecifier = ('edges' | 'nodes' | 'pageInfo' | 'totalCount' | SpecimenConnectionKeySpecifier)[];
export type SpecimenConnectionFieldPolicy = {
	edges?: FieldPolicy<any> | FieldReadFunction<any>,
	nodes?: FieldPolicy<any> | FieldReadFunction<any>,
	pageInfo?: FieldPolicy<any> | FieldReadFunction<any>,
	totalCount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SpecimenEdgeKeySpecifier = ('cursor' | 'node' | SpecimenEdgeKeySpecifier)[];
export type SpecimenEdgeFieldPolicy = {
	cursor?: FieldPolicy<any> | FieldReadFunction<any>,
	node?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('specimenUpdated' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	specimenUpdated?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Audited: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | AuditedKeySpecifier | (() => undefined | AuditedKeySpecifier),
		fields?: AuditedFieldPolicy,
	},
	Biospecimen: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BiospecimenKeySpecifier | (() => undefined | BiospecimenKeySpecifier),
		fields?: BiospecimenFieldPolicy,
	},
	ClinicalEntity: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClinicalEntityKeySpecifier | (() => undefined | ClinicalEntityKeySpecifier),
		fields?: ClinicalEntityFieldPolicy,
	},
	Identifiable: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | IdentifiableKeySpecifier | (() => undefined | IdentifiableKeySpecifier),
		fields?: IdentifiableFieldPolicy,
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
	SpecimenConnection: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SpecimenConnectionKeySpecifier | (() => undefined | SpecimenConnectionKeySpecifier),
		fields?: SpecimenConnectionFieldPolicy,
	},
	SpecimenEdge: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SpecimenEdgeKeySpecifier | (() => undefined | SpecimenEdgeKeySpecifier),
		fields?: SpecimenEdgeFieldPolicy,
	},
	Subscription?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SubscriptionKeySpecifier | (() => undefined | SubscriptionKeySpecifier),
		fields?: SubscriptionFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;