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

export type Feed = {
  __typename?: 'Feed';
  headline: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  items: Array<Media>;
  summary?: Maybe<Scalars['String']['output']>;
};

export type Media = {
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Podcast = Media & {
  __typename?: 'Podcast';
  episodes: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  feed: Feed;
};


export type QueryFeedArgs = {
  id: Scalars['ID']['input'];
};

export type Video = Media & {
  __typename?: 'Video';
  durationSec: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  transcript?: Maybe<Scalars['String']['output']>;
};
