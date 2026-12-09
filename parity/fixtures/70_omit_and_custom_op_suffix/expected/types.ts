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

export type Book = Entity & {
  __typename?: 'Book';
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Entity = {
  id: Scalars['ID']['output'];
};

export type Magazine = Entity & {
  __typename?: 'Magazine';
  id: Scalars['ID']['output'];
  issueNumber: Scalars['Int']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  renameBook: Book;
};


export type MutationRenameBookArgs = {
  id: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  entity?: Maybe<Entity>;
};


export type QueryEntityArgs = {
  id: Scalars['ID']['input'];
};
