export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** ISO-8601 timestamp string in UTC. */
  Timestamp: { input: string; output: string; }
};

/** API credential record with multi-line block descriptions and deprecations. */
export type ApiCredential = {
  readonly __typename?: 'ApiCredential';
  /** Creation timestamp. */
  readonly createdAt: Scalars['Timestamp']['output'];
  /** Opaque stable identifier. */
  readonly id: Scalars['ID']['output'];
  /** @deprecated Field no longer supported */
  readonly legacyFlag?: Maybe<Scalars['Boolean']['output']>;
  /** Public key prefix shown in dashboards. */
  readonly prefix: Scalars['String']['output'];
  /** Current lifecycle state. */
  readonly state: CredentialState;
  /**
   * Deprecated raw token preview.
   * @deprecated Removed for security compliance.
   */
  readonly tokenPreview?: Maybe<Scalars['String']['output']>;
};

/**
 * Polymorphic lookup selector using GraphQL @oneOf.
 * Exactly one field must be provided.
 */
export type CredentialLookup =
  /** Lookup by opaque ID. */
  { readonly id: Scalars['ID']['input']; readonly prefix?: never; }
  |  /** Lookup by public key prefix. */
  { readonly id?: never; readonly prefix: Scalars['String']['input']; };

/** Lifecycle states for an API credential. */
export const enum CredentialState {
  /** Active and accepted for authentication. */
  Active = 'ACTIVE',
  /** @deprecated Field no longer supported */
  LegacyPending = 'LEGACY_PENDING',
  /** Revoked permanently. */
  Revoked = 'REVOKED',
  /** Scheduled for rotation; still accepted during grace period. */
  Rotating = 'ROTATING',
  /**
   * Legacy suspended state.
   * @deprecated Use REVOKED instead.
   */
  Suspended = 'SUSPENDED'
};

export type Query = {
  readonly __typename?: 'Query';
  /**
   * Fetch a single credential by ID or prefix.
   * Rate limited per caller.
   */
  readonly credential?: Maybe<ApiCredential>;
  /** List all credentials in the workspace. */
  readonly credentials: ReadonlyArray<ApiCredential>;
};


export type QueryCredentialArgs = {
  lookup: CredentialLookup;
};


export type QueryCredentialsArgs = {
  state?: InputMaybe<CredentialState>;
};
