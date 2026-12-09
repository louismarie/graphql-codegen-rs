import type { DateTime } from './scalars';
import type { MoneyInput } from './scalars';
import type { MoneyOutput } from './scalars';
import type { UuidBrand } from './scalars';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: DateTime; output: DateTime; }
  Money: { input: MoneyInput; output: MoneyOutput; }
  UUID: { input: UuidBrand; output: UuidBrand; }
};

export type CreatePaymentInput = {
  amount: Scalars['Money']['input'];
  scheduledFor?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  createPayment: Payment;
};


export type MutationCreatePaymentArgs = {
  input: CreatePaymentInput;
};

export type Payment = {
  __typename?: 'Payment';
  amount: Scalars['Money']['output'];
  id: Scalars['UUID']['output'];
  settledAt?: Maybe<Scalars['DateTime']['output']>;
};

export type Query = {
  __typename?: 'Query';
  payment?: Maybe<Payment>;
};


export type QueryPaymentArgs = {
  id: Scalars['UUID']['input'];
};
