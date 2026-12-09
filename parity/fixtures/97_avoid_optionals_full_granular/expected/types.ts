export type Maybe<T> = T | null | undefined;
export type InputMaybe<T> = T | null;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  CustomBlob: { input: unknown; output: unknown; }
};

export type FilterInput = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  requiredTag: Scalars['String']['input'];
};

export type Item = {
  __typename?: 'Item';
  blob: Maybe<Scalars['CustomBlob']['output']>;
  id: Scalars['ID']['output'];
  note: Maybe<Scalars['String']['output']>;
};

export type Query = {
  __typename?: 'Query';
  items: Array<Item>;
};


export type QueryItemsArgs = {
  cursor: InputMaybe<Scalars['String']['input']>;
  filter: InputMaybe<FilterInput>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};
