import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type InvoiceState =
  | 'DRAFT'
  | 'OPEN'
  | 'PAID'
  | 'VOID';

export type PlanTier =
  | 'ENTERPRISE'
  | 'FREE'
  | 'PRO';

export type OrgBillingStatusQueryVariables = Exact<{
  id: string | number;
}>;


export type OrgBillingStatusQuery = { readonly organization: { readonly id: string, readonly slug: string, readonly plan: PlanTier, readonly seatLimit: number, readonly activeSeats: number, readonly overageSeats: number, readonly invoices: ReadonlyArray<{ readonly id: string, readonly number: string, readonly state: InvoiceState, readonly total: string, readonly issuedAt: string }> } | null };

export type InvoiceKeySpecifier = ('id' | 'issuedAt' | 'number' | 'organization' | 'state' | 'total' | InvoiceKeySpecifier)[];
export type InvoiceFieldPolicy = {
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	issuedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	number?: FieldPolicy<any> | FieldReadFunction<any>,
	organization?: FieldPolicy<any> | FieldReadFunction<any>,
	state?: FieldPolicy<any> | FieldReadFunction<any>,
	total?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('upgradePlan' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	upgradePlan?: FieldPolicy<any> | FieldReadFunction<any>
};
export type OrganizationKeySpecifier = ('activeSeats' | 'createdAt' | 'id' | 'invoices' | 'name' | 'overageSeats' | 'plan' | 'seatLimit' | 'slug' | OrganizationKeySpecifier)[];
export type OrganizationFieldPolicy = {
	activeSeats?: FieldPolicy<any> | FieldReadFunction<any>,
	createdAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	invoices?: FieldPolicy<any> | FieldReadFunction<any>,
	name?: FieldPolicy<any> | FieldReadFunction<any>,
	overageSeats?: FieldPolicy<any> | FieldReadFunction<any>,
	plan?: FieldPolicy<any> | FieldReadFunction<any>,
	seatLimit?: FieldPolicy<any> | FieldReadFunction<any>,
	slug?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('invoice' | 'organization' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	invoice?: FieldPolicy<any> | FieldReadFunction<any>,
	organization?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	Invoice?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | InvoiceKeySpecifier | (() => undefined | InvoiceKeySpecifier),
		fields?: InvoiceFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Organization?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | OrganizationKeySpecifier | (() => undefined | OrganizationKeySpecifier),
		fields?: OrganizationFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;