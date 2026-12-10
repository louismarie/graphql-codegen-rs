export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type FieldWrapper<T> = T | Promise<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Node = {
  id: FieldWrapper<Scalars['ID']['output']>;
};

export type Query = {
  __typename?: 'Query';
  hits: Array<FieldWrapper<SearchHit>>;
  repo?: Maybe<FieldWrapper<Repo>>;
};


export type QueryHitsArgs = {
  q: Scalars['String']['input'];
};


export type QueryRepoArgs = {
  filter?: InputMaybe<RepoFilter>;
  id: Scalars['ID']['input'];
};

export type Repo = Node & {
  __typename?: 'Repo';
  description?: Maybe<FieldWrapper<Scalars['String']['output']>>;
  id: FieldWrapper<Scalars['ID']['output']>;
  name: FieldWrapper<Scalars['String']['output']>;
  stargazers?: Maybe<Array<Maybe<FieldWrapper<Scalars['String']['output']>>>>;
  tags: Array<FieldWrapper<TagKind>>;
};

export type RepoFilter = {
  name?: InputMaybe<Scalars['String']['input']>;
  tag?: InputMaybe<TagKind>;
};

export type SearchHit = Repo;

export enum TagKind {
  Lang = 'LANG',
  Topic = 'TOPIC'
}
