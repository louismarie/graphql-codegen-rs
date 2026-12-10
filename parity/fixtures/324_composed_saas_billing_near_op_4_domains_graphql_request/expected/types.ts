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

export type Invoice = {
  __typename?: 'Invoice';
  id: Scalars['ID']['output'];
  issuedAt: Scalars['DateTime']['output'];
  number: Scalars['String']['output'];
  organization: Organization;
  state: InvoiceState;
  total: Scalars['Decimal']['output'];
};

export enum InvoiceState {
  Draft = 'DRAFT',
  Open = 'OPEN',
  Paid = 'PAID',
  Void = 'VOID'
}

export type Mutation = {
  __typename?: 'Mutation';
  upgradePlan: Organization;
};


export type MutationUpgradePlanArgs = {
  input: UpgradePlanInput;
};

export type Organization = {
  __typename?: 'Organization';
  activeSeats: Scalars['Int']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  invoices: Array<Invoice>;
  name: Scalars['String']['output'];
  overageSeats: Scalars['Int']['output'];
  plan: PlanTier;
  seatLimit: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
};


export type OrganizationInvoicesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export enum PlanTier {
  Enterprise = 'ENTERPRISE',
  Free = 'FREE',
  Pro = 'PRO'
}

export type Query = {
  __typename?: 'Query';
  invoice?: Maybe<Invoice>;
  organization?: Maybe<Organization>;
};


export type QueryInvoiceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrganizationArgs = {
  id: Scalars['ID']['input'];
};

export type UpgradePlanInput = {
  organizationId: Scalars['ID']['input'];
  plan: PlanTier;
  seatLimit: Scalars['Int']['input'];
};
