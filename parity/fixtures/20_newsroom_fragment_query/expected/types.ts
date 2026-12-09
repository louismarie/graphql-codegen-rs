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

export type NewsStory = Story & {
  __typename?: 'NewsStory';
  headline: Scalars['String']['output'];
  location?: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
};

export type OpinionStory = Story & {
  __typename?: 'OpinionStory';
  columnist: Scalars['String']['output'];
  headline: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  leadStory?: Maybe<Story>;
  opinion: Array<OpinionStory>;
};

export type Story = {
  headline: Scalars['String']['output'];
  slug: Scalars['String']['output'];
};
