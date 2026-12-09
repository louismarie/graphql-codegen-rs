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

export type Media = {
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Photo = Media & {
  __typename?: 'Photo';
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  width: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  feed: Array<Media>;
};

export type Video = Media & {
  __typename?: 'Video';
  durationSec: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};
