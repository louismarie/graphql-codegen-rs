export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Invoice = {
  __typename?: 'Invoice';
  amountCents: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  number: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  voidInvoice: Invoice;
};


export type MutationVoidInvoiceArgs = {
  id: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  invoice?: Maybe<Invoice>;
};


export type QueryInvoiceArgs = {
  id: Scalars['ID']['input'];
};
