import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type AccountHolderKeySpecifier = ('accounts' | 'dailyWireLimitUsd' | 'id' | 'kycVerified' | 'legalName' | AccountHolderKeySpecifier)[];
export type AccountHolderFieldPolicy = {
	accounts?: FieldPolicy<any> | FieldReadFunction<any>,
	dailyWireLimitUsd?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	kycVerified?: FieldPolicy<any> | FieldReadFunction<any>,
	legalName?: FieldPolicy<any> | FieldReadFunction<any>
};
export type BankAccountKeySpecifier = ('balance' | 'cards' | 'currency' | 'holder' | 'iban' | BankAccountKeySpecifier)[];
export type BankAccountFieldPolicy = {
	balance?: FieldPolicy<any> | FieldReadFunction<any>,
	cards?: FieldPolicy<any> | FieldReadFunction<any>,
	currency?: FieldPolicy<any> | FieldReadFunction<any>,
	holder?: FieldPolicy<any> | FieldReadFunction<any>,
	iban?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('initiateWire' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	initiateWire?: FieldPolicy<any> | FieldReadFunction<any>
};
export type PaymentCardKeySpecifier = ('frozen' | 'id' | 'last4' | PaymentCardKeySpecifier)[];
export type PaymentCardFieldPolicy = {
	frozen?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	last4?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('accountHolder' | 'bankAccount' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	accountHolder?: FieldPolicy<any> | FieldReadFunction<any>,
	bankAccount?: FieldPolicy<any> | FieldReadFunction<any>
};
export type WireTransferKeySpecifier = ('amount' | 'currency' | 'executedAt' | 'reference' | WireTransferKeySpecifier)[];
export type WireTransferFieldPolicy = {
	amount?: FieldPolicy<any> | FieldReadFunction<any>,
	currency?: FieldPolicy<any> | FieldReadFunction<any>,
	executedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	reference?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	AccountHolder: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | AccountHolderKeySpecifier | (() => undefined | AccountHolderKeySpecifier),
		fields?: AccountHolderFieldPolicy,
	},
	BankAccount: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | BankAccountKeySpecifier | (() => undefined | BankAccountKeySpecifier),
		fields?: BankAccountFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PaymentCard: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | PaymentCardKeySpecifier | (() => undefined | PaymentCardKeySpecifier),
		fields?: PaymentCardFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	WireTransfer: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | WireTransferKeySpecifier | (() => undefined | WireTransferKeySpecifier),
		fields?: WireTransferFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;