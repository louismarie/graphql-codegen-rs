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

export type Article = NamedNode & Node & Timestamped & {
  __typename?: 'Article';
  body: Scalars['String']['output'];
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  parent?: Maybe<Article>;
};

export type Comment = Node & Timestamped & {
  __typename?: 'Comment';
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  parent?: Maybe<Node>;
  text: Scalars['String']['output'];
};

export type NamedNode = {
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  parent?: Maybe<Node>;
};

export type Node = {
  id: Scalars['ID']['output'];
  parent?: Maybe<Node>;
};

export type Query = {
  __typename?: 'Query';
  node?: Maybe<Node>;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};

export type Timestamped = {
  createdAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  parent?: Maybe<Node>;
};
