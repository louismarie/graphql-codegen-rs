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

export type Captions = {
  __typename?: 'Captions';
  lang: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type Episode = {
  __typename?: 'Episode';
  artworkUrl?: Maybe<Scalars['String']['output']>;
  captions: Array<Captions>;
  synopsis?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  transcript?: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  episode?: Maybe<Episode>;
};


export type QueryEpisodeArgs = {
  id: Scalars['ID']['input'];
};
