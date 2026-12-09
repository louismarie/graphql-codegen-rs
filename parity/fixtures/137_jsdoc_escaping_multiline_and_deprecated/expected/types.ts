export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /**
   * Custom JSON scalar supporting /* nested *\/ comment markers
   * and multiple lines.
   *
   * Second paragraph after blank line.
   */
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
};

/**
 * Document record with *\/ escape and multiline docs.
 *
 * - Bullet one
 * - Bullet two *\/ end
 */
export type Document = Resource & {
  __typename?: 'Document';
  id: Scalars['ID']['output'];
  /** @deprecated Field no longer supported */
  legacyFlag?: Maybe<Scalars['Boolean']['output']>;
  meta?: Maybe<Scalars['JSON']['output']>;
  /**
   * Deprecated body field *\/ migrate soon
   * @deprecated Use content instead *\/ v2
   */
  oldBody?: Maybe<Scalars['String']['output']>;
  state: Lifecycle;
  /** Document title */
  title: Scalars['String']['output'];
};

/**
 * Filter input with *\/ in description.
 * Second line.
 */
export type DocumentFilter = {
  /** @deprecated Field no longer supported */
  obsolete?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * Deprecated tag filter
   * @deprecated Use tags
   */
  oldTag?: InputMaybe<Scalars['String']['input']>;
  /** Search query with *\/ marker */
  q?: InputMaybe<Scalars['String']['input']>;
};

/**
 * Lifecycle state with *\/ escape.
 * Line two of enum doc.
 */
export enum Lifecycle {
  /** Active state *\/ currently live */
  Active = 'ACTIVE',
  /**
   * Old draft state
   * @deprecated Use PENDING instead *\/ see migration guide
   */
  LegacyDraft = 'LEGACY_DRAFT',
  /** Pending approval */
  Pending = 'PENDING',
  /** @deprecated Field no longer supported */
  Retired = 'RETIRED'
}

export type Query = {
  __typename?: 'Query';
  /** Fetch documents with *\/ doc */
  documents: Array<Document>;
};


export type QueryDocumentsArgs = {
  filter?: InputMaybe<DocumentFilter>;
};

/** Entity interface with *\/ in doc */
export type Resource = {
  /** Stable identifier */
  id: Scalars['ID']['output'];
};
