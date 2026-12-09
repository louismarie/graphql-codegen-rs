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
  __typename: 'Mutation';
  rename: User;
};


export type MutationRenameArgs = {
  name: Scalars['String']['input'];
};

export type Query = {
  __typename: 'Query';
  me?: Maybe<User>;
  version: Scalars['String']['output'];
};

export type Subscription = {
  __typename: 'Subscription';
  userUpdated: User;
};

export type User = {
  __typename: 'User';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};
