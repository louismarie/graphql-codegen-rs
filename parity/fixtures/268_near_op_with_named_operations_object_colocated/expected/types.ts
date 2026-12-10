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
  id: Scalars['ID']['output'];
  published: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  publishArticle: Article;
};


export type MutationPublishArticleArgs = {
  id: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  article?: Maybe<Article>;
};


export type QueryArticleArgs = {
  id: Scalars['ID']['input'];
};
