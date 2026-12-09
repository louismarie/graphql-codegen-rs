export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: bigint; output: bigint; }
  DateTime: { input: string; output: string; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
  UUID: { input: string; output: string; }
};

export type AuditEntry = {
  __typename?: 'AuditEntry';
  actorId?: Maybe<Scalars['UUID']['output']>;
  details?: Maybe<Scalars['JSON']['output']>;
  recordedAt: Scalars['DateTime']['output'];
  sequence: Scalars['BigInt']['output'];
};

export type AuditFilter = {
  actorId?: InputMaybe<Scalars['UUID']['input']>;
  matchingDetails?: InputMaybe<Scalars['JSON']['input']>;
  minimumSequence?: InputMaybe<Scalars['BigInt']['input']>;
  since: Scalars['DateTime']['input'];
};

export type Query = {
  __typename?: 'Query';
  auditEntries: Array<AuditEntry>;
};


export type QueryAuditEntriesArgs = {
  filter: AuditFilter;
};
