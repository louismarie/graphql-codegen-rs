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

export type Clip = Media & {
  readonly __typename: 'Clip';
  readonly durationSec: Scalars['Int']['output'];
  readonly id: Scalars['ID']['output'];
  readonly url: Scalars['String']['output'];
};

export type Media = {
  readonly id: Scalars['ID']['output'];
  readonly url: Scalars['String']['output'];
};

export type Photo = Media & {
  readonly __typename: 'Photo';
  readonly caption?: Maybe<Scalars['String']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly url: Scalars['String']['output'];
};

export type Post = {
  readonly __typename: 'Post';
  readonly attachments: ReadonlyArray<Media>;
  readonly id: Scalars['ID']['output'];
  readonly title: Scalars['String']['output'];
};

export type Query = {
  readonly __typename: 'Query';
  readonly post?: Maybe<Post>;
};


export type QueryPostArgs = {
  id: Scalars['ID']['input'];
};
