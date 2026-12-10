export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Mutation = {
  __typename?: 'Mutation';
  starRepo: Repo;
};


export type MutationStarRepoArgs = {
  id: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  repo?: Maybe<Repo>;
};


export type QueryRepoArgs = {
  id: Scalars['ID']['input'];
};

export type Repo = {
  __typename?: 'Repo';
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  stars: Scalars['Int']['output'];
};
