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

export type Mutation = {
  __typename?: 'Mutation';
  markOrderPaid: Order;
  updateUserName: User;
};


export type MutationMarkOrderPaidArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateUserNameArgs = {
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

export type Order = Node & {
  __typename?: 'Order';
  buyer: User;
  id: Scalars['ID']['output'];
  status: OrderStatus;
  totalCents: Scalars['Int']['output'];
};

export enum OrderStatus {
  Paid = 'PAID',
  Pending = 'PENDING',
  Shipped = 'SHIPPED'
}

export type Query = {
  __typename?: 'Query';
  order?: Maybe<Order>;
  search: Array<SearchResult>;
  user?: Maybe<User>;
};


export type QueryOrderArgs = {
  id: Scalars['ID']['input'];
};


export type QuerySearchArgs = {
  q: Scalars['String']['input'];
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};

export enum Role {
  Admin = 'ADMIN',
  Guest = 'GUEST',
  Member = 'MEMBER'
}

export type SearchResult = Order | User;

export type User = Node & {
  __typename?: 'User';
  createdAt: Scalars['DateTime']['output'];
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  role: Role;
};
