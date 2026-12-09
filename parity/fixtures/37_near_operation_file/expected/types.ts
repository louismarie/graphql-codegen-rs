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

export type Order = {
  __typename?: 'Order';
  buyer: User;
  id: Scalars['ID']['output'];
  total: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  orders: Array<Order>;
  users: Array<User>;
};


export type QueryUsersArgs = {
  filter?: InputMaybe<UserFilter>;
};

export enum Role {
  Admin = 'ADMIN',
  Member = 'MEMBER'
}

export type User = {
  __typename?: 'User';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  role: Role;
};

export type UserFilter = {
  role?: InputMaybe<Role>;
  search?: InputMaybe<Scalars['String']['input']>;
};
