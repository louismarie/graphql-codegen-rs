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

export type Contact = {
  __typename?: 'Contact';
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  optedIn: Scalars['Boolean']['output'];
};

export type ContactFilter = {
  and?: InputMaybe<Array<ContactFilter>>;
  emailDomain?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<ContactFilter>;
  optedIn?: InputMaybe<Scalars['Boolean']['input']>;
  or?: InputMaybe<Array<ContactFilter>>;
};

export type Query = {
  __typename?: 'Query';
  contacts: Array<Contact>;
};


export type QueryContactsArgs = {
  filter?: InputMaybe<ContactFilter>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
};
