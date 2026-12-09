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

export type Article = MediaItem & {
  __typename?: 'Article';
  id: Scalars['ID']['output'];
  summary?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  wordCount: Scalars['Int']['output'];
};

export type FeedEntry = Article | Video;

export type MediaItem = {
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  feed: Array<FeedEntry>;
  media?: Maybe<MediaItem>;
};


export type QueryFeedArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMediaArgs = {
  id: Scalars['ID']['input'];
};

export type Video = MediaItem & {
  __typename?: 'Video';
  captionsUrl?: Maybe<Scalars['String']['output']>;
  durationSec: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  title: Scalars['String']['output'];
};
