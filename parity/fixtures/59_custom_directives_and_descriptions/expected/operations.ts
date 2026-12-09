/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/**
 * Polymorphic lookup selector using GraphQL @oneOf.
 * Exactly one field must be provided.
 */
export type CredentialLookup =
  {   /** Lookup by opaque ID. */
  readonly id: string | number; readonly prefix?: never; }
  |  { readonly id?: never;   /** Lookup by public key prefix. */
  readonly prefix: string; };

/** Lifecycle states for an API credential. */
export type CredentialState =
  /** Active and accepted for authentication. */
  | 'ACTIVE'
  | 'LEGACY_PENDING'
  /** Revoked permanently. */
  | 'REVOKED'
  /** Scheduled for rotation; still accepted during grace period. */
  | 'ROTATING'
  /** Legacy suspended state. */
  | 'SUSPENDED';

export type FindCredentialQueryVariables = Exact<{
  lookup: CredentialLookup;
}>;


export type FindCredentialQuery = { readonly credential: { readonly id: string, readonly prefix: string, readonly state: CredentialState, readonly createdAt: string, readonly tokenPreview: string | null } | null };

export type ListActiveCredentialsQueryVariables = Exact<{ [key: string]: never; }>;


export type ListActiveCredentialsQuery = { readonly credentials: ReadonlyArray<{ readonly id: string, readonly prefix: string, readonly state: CredentialState }> };
