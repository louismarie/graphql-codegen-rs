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

export type Author = NamedNode & Node & {
  __typename?: 'Author';
  bio?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type NamedNode = {
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type Organization = NamedNode & Node & {
  __typename?: 'Organization';
  domain: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type OrphanInterfaceFieldHolder = {
  __typename?: 'OrphanInterfaceFieldHolder';
  named?: Maybe<Author | Organization>;
  node: Author | Organization;
  nodes: Array<Author | Organization>;
};

export type Query = {
  __typename?: 'Query';
  holder?: Maybe<OrphanInterfaceFieldHolder>;
  node?: Maybe<Author | Organization>;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};
