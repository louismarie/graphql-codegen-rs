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

export type Article = {
  __typename?: 'Article';
  author: Author;
  headline: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  summary?: Maybe<Scalars['String']['output']>;
};

export type Author = {
  __typename?: 'Author';
  avatar?: Maybe<Avatar>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Avatar = {
  __typename?: 'Avatar';
  alt?: Maybe<Scalars['String']['output']>;
  url: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  article?: Maybe<Article>;
};


export type QueryArticleArgs = {
  slug: Scalars['String']['input'];
};
