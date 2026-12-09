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

export type Attachment = Photo | Video;

export type Media = {
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  deleteMedia: Scalars['Boolean']['output'];
};


export type MutationDeleteMediaArgs = {
  id: Scalars['ID']['input'];
};

export type Photo = Media & {
  __typename?: 'Photo';
  height: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
  width: Scalars['Int']['output'];
};

export type Query = {
  __typename?: 'Query';
  attachments: Array<Attachment>;
  media?: Maybe<Media>;
};


export type QueryMediaArgs = {
  id: Scalars['ID']['input'];
};

export type Video = Media & {
  __typename?: 'Video';
  durationSec: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
};
