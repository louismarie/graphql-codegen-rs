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

export type ArchiveRecord = CatalogEntry & {
  __typename?: 'ArchiveRecord';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  shelf: Scalars['String']['output'];
};


export type ArchiveRecordLabelArgs = {
  locale?: InputMaybe<Scalars['String']['input']>;
};

export type Book = CatalogEntry & Loanable & {
  __typename?: 'Book';
  available: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  isbn: Scalars['String']['output'];
  label: Scalars['String']['output'];
};


export type BookLabelArgs = {
  locale?: InputMaybe<Scalars['String']['input']>;
};

export type CatalogEntry = {
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};


export type CatalogEntryLabelArgs = {
  locale?: InputMaybe<Scalars['String']['input']>;
};

export type Loanable = {
  available: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
};


export type LoanableLabelArgs = {
  locale?: InputMaybe<Scalars['String']['input']>;
};

export type Query = {
  __typename?: 'Query';
  book?: Maybe<Book>;
  catalog: Array<CatalogEntry>;
};


export type QueryBookArgs = {
  id: Scalars['ID']['input'];
};
