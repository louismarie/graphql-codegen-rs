import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type EncounterKeySpecifier = ('admittedAt' | 'copayDue' | 'id' | 'insuranceClaimId' | 'notes' | 'patient' | 'triage' | EncounterKeySpecifier)[];
export type EncounterFieldPolicy = {
	admittedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	copayDue?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	insuranceClaimId?: FieldPolicy<any> | FieldReadFunction<any>,
	notes?: FieldPolicy<any> | FieldReadFunction<any>,
	patient?: FieldPolicy<any> | FieldReadFunction<any>,
	triage?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('issuePrescription' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	issuePrescription?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PatientKeySpecifier = ('birthYear' | 'encounters' | 'fullName' | 'mrn' | 'pediatricDosingEligible' | 'prescriptions' | PatientKeySpecifier)[];
export type PatientFieldPolicy = {
	birthYear?: FieldPolicy<any> | FieldReadFunction<any>,
	encounters?: FieldPolicy<any> | FieldReadFunction<any>,
	fullName?: FieldPolicy<any> | FieldReadFunction<any>,
	mrn?: FieldPolicy<any> | FieldReadFunction<any>,
	pediatricDosingEligible?: FieldPolicy<any> | FieldReadFunction<any>,
	prescriptions?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PrescriptionKeySpecifier = ('dosageMg' | 'issuedAt' | 'medication' | 'rxNumber' | PrescriptionKeySpecifier)[];
export type PrescriptionFieldPolicy = {
	dosageMg?: FieldPolicy<any> | FieldReadFunction<any>,
	issuedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	medication?: FieldPolicy<any> | FieldReadFunction<any>,
	rxNumber?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('encounter' | 'patient' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	encounter?: FieldPolicy<any> | FieldReadFunction<any>,
	patient?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SubscriptionKeySpecifier = ('encounterStatusChanged' | SubscriptionKeySpecifier)[];
export type SubscriptionFieldPolicy = {
	encounterStatusChanged?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Encounter: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | EncounterKeySpecifier | (() => undefined | EncounterKeySpecifier),
		fields?: EncounterFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Patient: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PatientKeySpecifier | (() => undefined | PatientKeySpecifier),
		fields?: PatientFieldPolicy,
	},
	Prescription: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PrescriptionKeySpecifier | (() => undefined | PrescriptionKeySpecifier),
		fields?: PrescriptionFieldPolicy,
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