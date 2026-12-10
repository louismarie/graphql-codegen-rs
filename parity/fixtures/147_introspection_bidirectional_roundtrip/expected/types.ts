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

export type LookupInput =
  { byId: Scalars['ID']['input']; byName?: never; }
  |  { byId?: never; byName: Scalars['String']['input']; };

export type Mutation = {
  __typename?: 'Mutation';
  updateUserName: User;
};


export type MutationUpdateUserNameArgs = {
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type PageInput = {
  limit?: Scalars['Int']['input'];
  role?: InputMaybe<Role>;
};

export type Post = Node & {
  __typename?: 'Post';
  author: User;
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  search: Array<SearchHit>;
  user?: Maybe<User>;
  users: Array<User>;
};


export type QuerySearchArgs = {
  q: Scalars['String']['input'];
};


export type QueryUserArgs = {
  lookup: LookupInput;
};


export type QueryUsersArgs = {
  page?: InputMaybe<PageInput>;
};

export type Role =
  | 'ADMIN'
  | 'LEGACY'
  | 'MEMBER';

export type SearchHit = Post | User;

export type User = Node & {
  __typename?: 'User';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  /** @deprecated Removed */
  oldBio?: Maybe<Scalars['String']['output']>;
  role: Role;
};
