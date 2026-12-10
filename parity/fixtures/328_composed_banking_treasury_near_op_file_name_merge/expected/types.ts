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

export type AccountHolder = {
  __typename?: 'AccountHolder';
  accounts: Array<BankAccount>;
  dailyWireLimitUsd: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  kycVerified: Scalars['Boolean']['output'];
  legalName: Scalars['String']['output'];
};

export type BankAccount = {
  __typename?: 'BankAccount';
  balance: Scalars['Decimal']['output'];
  cards: Array<PaymentCard>;
  currency: Currency;
  holder: AccountHolder;
  iban: Scalars['ID']['output'];
};

export enum Currency {
  Eur = 'EUR',
  Gbp = 'GBP',
  Usd = 'USD'
}

export type Mutation = {
  __typename?: 'Mutation';
  initiateWire: WireTransfer;
};


export type MutationInitiateWireArgs = {
  amount: Scalars['Decimal']['input'];
  sourceIban: Scalars['ID']['input'];
  target: TransferTargetInput;
};

export type PaymentCard = {
  __typename?: 'PaymentCard';
  frozen: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  last4: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  accountHolder?: Maybe<AccountHolder>;
  bankAccount?: Maybe<BankAccount>;
};


export type QueryAccountHolderArgs = {
  id: Scalars['ID']['input'];
};


export type QueryBankAccountArgs = {
  iban: Scalars['ID']['input'];
};

export type TransferTargetInput =
  { bicAccount: Scalars['String']['input']; iban?: never; }
  |  { bicAccount?: never; iban: Scalars['ID']['input']; };

export type WireTransfer = {
  __typename?: 'WireTransfer';
  amount: Scalars['Decimal']['output'];
  currency: Currency;
  executedAt: Scalars['DateTime']['output'];
  reference: Scalars['ID']['output'];
};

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
	AccountHolder?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | AccountHolderKeySpecifier | (() => undefined | AccountHolderKeySpecifier),
		fields?: AccountHolderFieldPolicy,
	},
	BankAccount?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | BankAccountKeySpecifier | (() => undefined | BankAccountKeySpecifier),
		fields?: BankAccountFieldPolicy,
	},
	Mutation?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | MutationKeySpecifier | (() => undefined | MutationKeySpecifier),
		fields?: MutationFieldPolicy,
	},
	PaymentCard?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | PaymentCardKeySpecifier | (() => undefined | PaymentCardKeySpecifier),
		fields?: PaymentCardFieldPolicy,
	},
	Query?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | QueryKeySpecifier | (() => undefined | QueryKeySpecifier),
		fields?: QueryFieldPolicy,
	},
	WireTransfer?: Omit<TypePolicy, "fields" | "keyFields"> & {
		keyFields?: false | WireTransferKeySpecifier | (() => undefined | WireTransferKeySpecifier),
		fields?: WireTransferFieldPolicy,
	}
};
export type TypedTypePolicies = StrictTypedTypePolicies & TypePolicies;