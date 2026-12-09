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
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
};

export type BillingDoc = CreditNote | Invoice;

export type CreditNote = Entity & {
  __typename?: 'CreditNote';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  reason: Scalars['String']['output'];
};

export type Entity = {
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
};

/** Customer billing invoice */
export type Invoice = Entity & {
  __typename?: 'Invoice';
  amountCents: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  /** @deprecated Replaced by id */
  legacyRef?: Maybe<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  state: InvoiceState;
};

export type InvoiceFilter = {
  limit?: Scalars['Int']['input'];
  search?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<InvoiceState>;
};

/** Lifecycle state of an invoice */
export enum InvoiceState {
  /** @deprecated No longer supported */
  Canceled = 'CANCELED',
  Paid = 'PAID',
  /** Waiting for payment */
  Pending = 'PENDING',
  /** @deprecated Use CANCELED */
  Voided = 'VOIDED'
}

export type LookupKey =
  { byId: Scalars['ID']['input']; byRef?: never; }
  |  { byId?: never; byRef: Scalars['String']['input']; };

export type RootMutation = {
  __typename?: 'RootMutation';
  markPaid: Invoice;
};


export type RootMutationMarkPaidArgs = {
  id: Scalars['ID']['input'];
};

export type RootQuery = {
  __typename?: 'RootQuery';
  documents: Array<BillingDoc>;
  invoice?: Maybe<Invoice>;
  invoices: Array<Invoice>;
};


export type RootQueryInvoiceArgs = {
  key: LookupKey;
};


export type RootQueryInvoicesArgs = {
  filter?: InputMaybe<InvoiceFilter>;
  includeVoided?: InputMaybe<Scalars['Boolean']['input']>;
};
