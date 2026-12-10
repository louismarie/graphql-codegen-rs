/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountTier =
  | 'ENTERPRISE'
  | 'FREE'
  | 'PRO';

export type AuditFilterOneOf =
  {   byIds: Array<string | number>; byTier?: never; byUser?: never; since?: never; }
  |  { byIds?: never;   byTier: AccountTier; byUser?: never; since?: never; }
  |  { byIds?: never; byTier?: never;   byUser: UserByInput; since?: never; }
  |  { byIds?: never; byTier?: never; byUser?: never;   since: string; };

export type ExtendedLookupInput =
  {   externalId: string | number; legacyCode?: never; slug?: never; }
  |  { externalId?: never;   legacyCode: number; slug?: never; }
  |  { externalId?: never; legacyCode?: never;   slug: string; };

/** Identify a user by exactly one unique handle. */
export type UserByInput =
  {   /** Lookup by normalized email. */
  email: string; handle?: never; id?: never; }
  |  { email?: never;   /** Lookup by handle. */
  handle: string; id?: never; }
  |  { email?: never; handle?: never;   /** Lookup by canonical ID. */
  id: string | number; };

export type GetUserByOneOfQueryVariables = Exact<{
  by: UserByInput;
  key: ExtendedLookupInput;
  filter?: AuditFilterOneOf | null | undefined;
}>;


export type GetUserByOneOfQuery = { user: { id: string, email: string, handle: string, tier: AccountTier } | null, lookup: { id: string, handle: string } | null, auditUsers: Array<{ id: string, tier: AccountTier }> };
