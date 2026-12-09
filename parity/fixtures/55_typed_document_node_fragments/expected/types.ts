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

export type Deployment = {
  __typename?: 'Deployment';
  commitSha: Scalars['String']['output'];
  environment: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  owner: Owner;
  tags: Array<Tag>;
};

export type Owner = {
  __typename?: 'Owner';
  avatarUrl?: Maybe<Scalars['String']['output']>;
  displayName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
};

export type Query = {
  __typename?: 'Query';
  deployment?: Maybe<Deployment>;
  deployments: Array<Deployment>;
};


export type QueryDeploymentArgs = {
  id: Scalars['ID']['input'];
};

export type Tag = {
  __typename?: 'Tag';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};
