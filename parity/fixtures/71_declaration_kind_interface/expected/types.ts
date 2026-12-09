export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
}

export interface Auditable {
  createdBy: Scalars['String']['output'];
}

export interface Document extends Auditable, Node {
  __typename?: 'Document';
  createdBy: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  revision?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
}


export interface DocumentRevisionArgs {
  number: Scalars['Int']['input'];
}

export interface DocumentFilter {
  limit?: InputMaybe<Scalars['Int']['input']>;
  titleContains?: InputMaybe<Scalars['String']['input']>;
}

export interface Node {
  id: Scalars['ID']['output'];
}

export interface Query {
  __typename?: 'Query';
  documents: Array<Document>;
}


export interface QueryDocumentsArgs {
  filter?: InputMaybe<DocumentFilter>;
}
