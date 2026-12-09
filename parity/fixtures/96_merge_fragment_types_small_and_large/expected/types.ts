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

export type Alpha = Entity & {
  __typename: 'Alpha';
  alphaCode: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type Beta = Entity & {
  __typename: 'Beta';
  betaCode: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type Delta = Entity & {
  __typename: 'Delta';
  deltaCode: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type Entity = {
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type Epsilon = Entity & {
  __typename: 'Epsilon';
  epsilonCode: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type Gamma = Entity & {
  __typename: 'Gamma';
  gammaCode: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};

export type Query = {
  __typename: 'Query';
  entities: Array<Entity>;
  pair?: Maybe<SmallPair>;
};

export type SmallPair = Alpha | Beta;
