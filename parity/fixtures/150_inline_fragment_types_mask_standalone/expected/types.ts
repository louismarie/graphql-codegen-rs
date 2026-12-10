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

export type Actor = Member | Organization;

export type Entity = {
  id: Scalars['ID']['output'];
};

export type Member = Entity & {
  __typename: 'Member';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  org: Organization;
};

export type Organization = Entity & {
  __typename: 'Organization';
  id: Scalars['ID']['output'];
  seats: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
};

export type Query = {
  __typename: 'Query';
  actor?: Maybe<Actor>;
  entities: Array<Entity>;
};


export type QueryActorArgs = {
  id: Scalars['ID']['input'];
};
