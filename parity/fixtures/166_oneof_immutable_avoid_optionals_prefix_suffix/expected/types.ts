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

export interface GqlPaymentDto {
  readonly __typename?: 'Payment';
  readonly id: Scalars['ID']['output'];
  readonly status: Scalars['String']['output'];
}

export type GqlPaymentMethodOneOfDto =
  { readonly bankIban: Scalars['String']['input']; readonly cardToken?: never; readonly regionWallet?: never; }
  |  { readonly bankIban?: never; readonly cardToken: Scalars['String']['input']; readonly regionWallet?: never; }
  |  { readonly bankIban?: never; readonly cardToken?: never; readonly regionWallet: GqlRegionDto; };

export interface GqlQueryDto {
  readonly __typename?: 'Query';
  readonly payment: Maybe<GqlPaymentDto>;
}


export interface GqlQueryPaymentArgsDto {
  key: GqlSingleKeyOneOfDto;
  method: InputMaybe<GqlPaymentMethodOneOfDto>;
}

export type GqlRegionDto =
  | 'APAC'
  | 'EU'
  | 'US';

/** Single-field @oneOf input */
export interface GqlSingleKeyOneOfDto
  /** Primary identifier */
  { readonly id: Scalars['ID']['input']; }
