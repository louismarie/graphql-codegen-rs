export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
}

export interface CreateWorkspaceInput {
  readonly settings?: InputMaybe<Scalars['JSON']['input']>;
  readonly slug: Scalars['String']['input'];
}

export interface Identifiable {
  readonly id: Scalars['ID']['output'];
}

export interface Mutation {
  readonly __typename?: 'Mutation';
  readonly createWorkspace: Workspace;
}


export interface MutationCreateWorkspaceArgs {
  input: CreateWorkspaceInput;
}

export interface Query {
  readonly __typename?: 'Query';
  readonly workspace?: Maybe<Workspace>;
}


export interface QueryWorkspaceArgs {
  id: Scalars['ID']['input'];
}

export interface Workspace extends Identifiable {
  readonly __typename?: 'Workspace';
  readonly id: Scalars['ID']['output'];
  readonly settings?: Maybe<Scalars['JSON']['output']>;
  readonly slug: Scalars['String']['output'];
}
