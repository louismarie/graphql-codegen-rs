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
};

export enum AccountTier {
  Enterprise = 'ENTERPRISE',
  Free = 'FREE',
  Pro = 'PRO'
}

export type AuditFilterOneOf =
  { byIds: Array<Scalars['ID']['input']>; byTier?: never; byUser?: never; since?: never; }
  |  { byIds?: never; byTier: AccountTier; byUser?: never; since?: never; }
  |  { byIds?: never; byTier?: never; byUser: UserByInput; since?: never; }
  |  { byIds?: never; byTier?: never; byUser?: never; since: Scalars['DateTime']['input']; };

export type ExtendedLookupInput =
  { externalId: Scalars['ID']['input']; legacyCode?: never; slug?: never; }
  |  { externalId?: never; legacyCode: Scalars['Int']['input']; slug?: never; }
  |  { externalId?: never; legacyCode?: never; slug: Scalars['String']['input']; };

export type Query = {
  __typename?: 'Query';
  auditUsers: Array<User>;
  lookup?: Maybe<User>;
  user?: Maybe<User>;
};


export type QueryAuditUsersArgs = {
  filter?: InputMaybe<AuditFilterOneOf>;
};


export type QueryLookupArgs = {
  key: ExtendedLookupInput;
};


export type QueryUserArgs = {
  by: UserByInput;
};

export type User = {
  __typename?: 'User';
  email: Scalars['String']['output'];
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  tier: AccountTier;
};

/** Identify a user by exactly one unique handle. */
export type UserByInput =
  /** Lookup by normalized email. */
  { email: Scalars['String']['input']; handle?: never; id?: never; }
  |  /** Lookup by handle. */
  { email?: never; handle: Scalars['String']['input']; id?: never; }
  |  /** Lookup by canonical ID. */
  { email?: never; handle?: never; id: Scalars['ID']['input']; };
