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

export type Actor = Bot | User;

export type Article = Auditable & Node & {
  __typename?: 'Article';
  author: Actor;
  createdBy: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Auditable = {
  createdBy: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type Bot = Node & {
  __typename?: 'Bot';
  handle: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  owner?: Maybe<User>;
};

export type ExprInput = {
  equals?: InputMaybe<Scalars['String']['input']>;
  field: Scalars['String']['input'];
  subGroup?: InputMaybe<GroupInput>;
};

export type FeedItem = Article | Bot | User;

export type GroupInput = {
  and?: InputMaybe<Array<GroupInput>>;
  exprs?: InputMaybe<Array<ExprInput>>;
  matrix?: InputMaybe<Array<InputMaybe<Array<InputMaybe<GroupInput>>>>>;
  not?: InputMaybe<GroupInput>;
  or?: InputMaybe<Array<GroupInput>>;
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  actor?: Maybe<Actor>;
  feed: Array<FeedItem>;
};


export type QueryActorArgs = {
  id: Scalars['ID']['input'];
};


export type QueryFeedArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<GroupInput>;
};

export type User = Auditable & Node & {
  __typename?: 'User';
  createdBy: Scalars['String']['output'];
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};
