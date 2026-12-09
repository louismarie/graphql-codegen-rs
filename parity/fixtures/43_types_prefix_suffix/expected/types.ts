export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
};

export enum GqlAccountStatusDto {
  ActiveDto = 'ACTIVE',
  ClosedDto = 'CLOSED',
  SuspendedDto = 'SUSPENDED'
}

export type GqlCustomerDto = GqlNodeDto & {
  __typename?: 'Customer';
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  orders: Array<GqlOrderDto>;
  status: GqlAccountStatusDto;
};


export type GqlCustomerOrdersArgsDto = {
  limit?: InputMaybe<Scalars['Int']['input']>;
};

export type GqlCustomerFilterDto = {
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<GqlAccountStatusDto>;
};

export type GqlLookupHitDto = GqlCustomerDto | GqlOrderDto;

export type GqlNodeDto = {
  id: Scalars['ID']['output'];
};

export type GqlOrderDto = GqlNodeDto & {
  __typename?: 'Order';
  id: Scalars['ID']['output'];
  placedAt: Scalars['DateTime']['output'];
  totalCents: Scalars['Int']['output'];
};

export type GqlQueryDto = {
  __typename?: 'Query';
  customer?: Maybe<GqlCustomerDto>;
  customers: Array<GqlCustomerDto>;
  lookup: Array<GqlLookupHitDto>;
};


export type GqlQueryCustomerArgsDto = {
  id: Scalars['ID']['input'];
};


export type GqlQueryCustomersArgsDto = {
  filter?: InputMaybe<GqlCustomerFilterDto>;
};


export type GqlQueryLookupArgsDto = {
  q: Scalars['String']['input'];
};
