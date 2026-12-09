export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
};

export type Article = Entity & Timestamped & {
  __typename?: 'Article';
  author: User;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  version: Scalars['Int']['output'];
};

export type Entity = {
  id: Scalars['ID']['output'];
  version: Scalars['Int']['output'];
};

export type RootMutation = {
  __typename?: 'RootMutation';
  publishArticle: Article;
};


export type RootMutationPublishArticleArgs = {
  authorId: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};

export type RootQuery = {
  __typename?: 'RootQuery';
  search: Array<SearchResult>;
  user?: Maybe<User>;
};


export type RootQuerySearchArgs = {
  filter?: InputMaybe<SearchFilter>;
};


export type RootQueryUserArgs = {
  id: Scalars['ID']['input'];
};

export type SearchFilter = {
  limit?: Scalars['Int']['input'];
  query?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<UserRole>;
};

export type SearchResult = Article | User;

export type Timestamped = {
  createdAt: Scalars['DateTime']['output'];
};

export type User = Entity & Timestamped & {
  __typename?: 'User';
  createdAt: Scalars['DateTime']['output'];
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  role: UserRole;
  version: Scalars['Int']['output'];
};

export enum UserRole {
  Admin = 'ADMIN',
  Auditor = 'AUDITOR',
  /** @deprecated Use VIEWER */
  Guest = 'GUEST',
  Member = 'MEMBER'
}
