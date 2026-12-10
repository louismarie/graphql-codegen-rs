import type { FieldPolicy, FieldReadFunction, TypePolicies, TypePolicy } from '@apollo/client/cache';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  Decimal: { input: string; output: string; }
};

export type ClearingAccount = {
  __typename?: 'ClearingAccount';
  balance: Scalars['Decimal']['output'];
  bic: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type ComplianceCheck = {
  __typename?: 'ComplianceCheck';
  batch: SettlementBatch;
  id: Scalars['ID']['output'];
  passed: Scalars['Boolean']['output'];
};

export type LedgerEntry = {
  __typename?: 'LedgerEntry';
  amount: Scalars['Decimal']['output'];
  bookedAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  submitBatch: SettlementBatch;
};


export type MutationSubmitBatchArgs = {
  accountId: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  account?: Maybe<ClearingAccount>;
  batch?: Maybe<SettlementBatch>;
  complianceChecks: Array<ComplianceCheck>;
  ledgerEntries: Array<LedgerEntry>;
};


export type QueryAccountArgs = {
  id: Scalars['ID']['input'];
};


export type QueryBatchArgs = {
  id: Scalars['ID']['input'];
};


export type QueryComplianceChecksArgs = {
  batchId: Scalars['ID']['input'];
};


export type QueryLedgerEntriesArgs = {
  accountId: Scalars['ID']['input'];
};

export type SettlementBatch = {
  __typename?: 'SettlementBatch';
  account: ClearingAccount;
  entries: Array<LedgerEntry>;
  id: Scalars['ID']['output'];
  status: SettlementStatus;
};

export type SettlementStatus =
  | 'CLEARED'
  | 'QUEUED'
  | 'REJECTED';

export type ClearingAccountKeySpecifier = ('balance' | 'bic' | 'id' | ClearingAccountKeySpecifier)[];
export type ClearingAccountFieldPolicy = {
	balance?: FieldPolicy<any> | FieldReadFunction<any>,
	bic?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type ComplianceCheckKeySpecifier = ('batch' | 'id' | 'passed' | ComplianceCheckKeySpecifier)[];
export type ComplianceCheckFieldPolicy = {
	batch?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	passed?: FieldPolicy<any> | FieldReadFunction<any>
};
export type LedgerEntryKeySpecifier = ('amount' | 'bookedAt' | 'id' | LedgerEntryKeySpecifier)[];
export type LedgerEntryFieldPolicy = {
	amount?: FieldPolicy<any> | FieldReadFunction<any>,
	bookedAt?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>
};
export type MutationKeySpecifier = ('submitBatch' | MutationKeySpecifier)[];
export type MutationFieldPolicy = {
	submitBatch?: FieldPolicy<any> | FieldReadFunction<any>
};
export type QueryKeySpecifier = ('account' | 'batch' | 'complianceChecks' | 'ledgerEntries' | QueryKeySpecifier)[];
export type QueryFieldPolicy = {
	account?: FieldPolicy<any> | FieldReadFunction<any>,
	batch?: FieldPolicy<any> | FieldReadFunction<any>,
	complianceChecks?: FieldPolicy<any> | FieldReadFunction<any>,
	ledgerEntries?: FieldPolicy<any> | FieldReadFunction<any>
};
export type SettlementBatchKeySpecifier = ('account' | 'entries' | 'id' | 'status' | SettlementBatchKeySpecifier)[];
export type SettlementBatchFieldPolicy = {
	account?: FieldPolicy<any> | FieldReadFunction<any>,
	entries?: FieldPolicy<any> | FieldReadFunction<any>,
	id?: FieldPolicy<any> | FieldReadFunction<any>,
	status?: FieldPolicy<any> | FieldReadFunction<any>
};
export type StrictTypedTypePolicies = {
	ClearingAccount?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ClearingAccountKeySpecifier | (() => undefined | ClearingAccountKeySpecifier),
		fields?: ClearingAccountFieldPolicy,
	},
	ComplianceCheck?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | ComplianceCheckKeySpecifier | (() => undefined | ComplianceCheckKeySpecifier),
		fields?: ComplianceCheckFieldPolicy,
	},
	LedgerEntry?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | LedgerEntryKeySpecifier | (() => undefined | LedgerEntryKeySpecifier),
		fields?: LedgerEntryFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	SettlementBatch?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields: false | SettlementBatchKeySpecifier | (() => undefined | SettlementBatchKeySpecifier),
		fields?: SettlementBatchFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;