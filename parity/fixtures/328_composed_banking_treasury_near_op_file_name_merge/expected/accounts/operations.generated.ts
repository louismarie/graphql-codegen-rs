import type * as Types from '../types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Currency =
  | 'EUR'
  | 'GBP'
  | 'USD';

export type FetchAccountQueryVariables = Exact<{
  iban: string | number;
}>;


export type FetchAccountQuery = { bankAccount: { iban: string, currency: Types.Currency, balance: string, cards: Array<{ id: string, last4: string, frozen: boolean }> } | null };


export const FetchAccount = gql`
    query FetchAccount($iban: ID!) {
  bankAccount(iban: $iban) {
    iban
    currency
    balance
    cards {
      id
      last4
      frozen
    }
  }
}
    `;
export const namedOperations = {
  Query: {
    FetchAccount: 'FetchAccount'
  }
}