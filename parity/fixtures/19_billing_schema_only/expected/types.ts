export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: string; output: string; }
};

export type Invoice = {
  __typename?: 'Invoice';
  id: Scalars['ID']['output'];
  state: InvoiceState;
  totalMinorUnits: Scalars['BigInt']['output'];
};

export enum InvoiceState {
  Open = 'OPEN',
  Paid = 'PAID',
  Void = 'VOID'
}

export type Mutation = {
  __typename?: 'Mutation';
  recordPayment: Invoice;
};


export type MutationRecordPaymentArgs = {
  input: PaymentInput;
};

export type PaymentInput = {
  amountMinorUnits: Scalars['BigInt']['input'];
  invoiceId: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  invoice?: Maybe<Invoice>;
};


export type QueryInvoiceArgs = {
  id: Scalars['ID']['input'];
};
