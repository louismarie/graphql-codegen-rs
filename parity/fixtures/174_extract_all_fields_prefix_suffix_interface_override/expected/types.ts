export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export interface Scalars {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
}

export interface ApiAddressRes {
  readonly __typename?: 'Address';
  readonly city: Scalars['String']['output'];
  readonly zip?: Maybe<Scalars['String']['output']>;
}

export interface ApiCustomerRes {
  readonly __typename?: 'Customer';
  readonly billing?: Maybe<ApiAddressRes>;
  readonly id: Scalars['ID']['output'];
  readonly name: Scalars['String']['output'];
  readonly shipping: ApiAddressRes;
}

export interface ApiQueryRes {
  readonly __typename?: 'Query';
  readonly customer?: Maybe<ApiCustomerRes>;
}


export interface ApiQueryCustomerArgsRes {
  id: Scalars['ID']['input'];
}
