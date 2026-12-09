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

export type Node = {
  id: Scalars['ID']['output'];
};

export type Profile = {
  __typename?: 'Profile';
  avatar: Scalars['String']['output'];
  tagline?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  node?: Maybe<Node>;
  user: User;
};

export type User = Node & {
  __typename?: 'User';
  bio?: Maybe<Scalars['String']['output']>;
  friend?: Maybe<Profile>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  profile: Profile;
};
