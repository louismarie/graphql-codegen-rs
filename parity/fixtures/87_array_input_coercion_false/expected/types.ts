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

export type Filter = {
  readonly matrix?: InputMaybe<ReadonlyArray<InputMaybe<ReadonlyArray<Scalars['Int']['input']>>>>;
  readonly tags?: InputMaybe<ReadonlyArray<Tag>>;
};

export type Query = {
  readonly __typename?: 'Query';
  readonly search: ReadonlyArray<Scalars['String']['output']>;
};


export type QuerySearchArgs = {
  filter?: InputMaybe<Filter>;
  ids: ReadonlyArray<Scalars['ID']['input']>;
  matrix?: InputMaybe<ReadonlyArray<InputMaybe<ReadonlyArray<Scalars['String']['input']>>>>;
  optionalTags?: InputMaybe<ReadonlyArray<InputMaybe<Tag>>>;
};

export enum Tag {
  Alpha = 'ALPHA',
  Beta = 'BETA'
}
