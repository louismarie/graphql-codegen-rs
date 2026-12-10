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

export type CredentialOneOf =
  { apiKey: Scalars['String']['input']; oauthToken?: never; sessionId?: never; }
  |  { apiKey?: never; oauthToken: Scalars['String']['input']; sessionId?: never; }
  |  { apiKey?: never; oauthToken?: never; sessionId: Scalars['ID']['input']; };

export type Query = {
  __typename?: 'Query';
  verify?: Maybe<Session>;
};


export type QueryVerifyArgs = {
  cred: CredentialOneOf;
};

export type Session = {
  __typename?: 'Session';
  active: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
};
