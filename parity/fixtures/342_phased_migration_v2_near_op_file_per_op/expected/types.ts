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
  UUID: { input: string; output: string; }
};

export type AccountLookupInput =
  { accountId: Scalars['UUID']['input']; orgSlug?: never; }
  |  { accountId?: never; orgSlug: Scalars['String']['input']; };

export type Entity = {
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['UUID']['output'];
};

export type Member = Entity & {
  __typename?: 'Member';
  createdAt: Scalars['DateTime']['output'];
  displayName: Scalars['String']['output'];
  /** @deprecated Use displayName */
  fullName: Scalars['String']['output'];
  id: Scalars['UUID']['output'];
  role: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  updateBilling: WorkspaceAccount;
};


export type MutationUpdateBillingArgs = {
  accountId: Scalars['UUID']['input'];
  input: UpdateBillingInput;
};

export type Query = {
  __typename?: 'Query';
  account?: Maybe<WorkspaceAccount>;
  accounts: Array<WorkspaceAccount>;
};


export type QueryAccountArgs = {
  lookup: AccountLookupInput;
};


export type QueryAccountsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type Subscription = {
  __typename?: 'Subscription';
  accountUpdated: WorkspaceAccount;
};


export type SubscriptionAccountUpdatedArgs = {
  accountId: Scalars['UUID']['input'];
};

export enum SubscriptionTier {
  Enterprise = 'ENTERPRISE',
  Growth = 'GROWTH',
  /** @deprecated Migrate to GROWTH or ENTERPRISE */
  LegacyTeam = 'LEGACY_TEAM',
  Starter = 'STARTER'
}

export type UpdateBillingInput = {
  billingContactEmail?: InputMaybe<Scalars['String']['input']>;
  /** @deprecated Use billingContactEmail instead */
  legacyBillingEmail?: InputMaybe<Scalars['String']['input']>;
  plan: SubscriptionTier;
};

export type WorkspaceAccount = Entity & {
  __typename?: 'WorkspaceAccount';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['UUID']['output'];
  members: Array<Member>;
  slug: Scalars['String']['output'];
  tier: SubscriptionTier;
};


export type WorkspaceAccountMembersArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
  includeArchived?: InputMaybe<Scalars['Boolean']['input']>;
  statusFilter?: InputMaybe<Scalars['String']['input']>;
};
