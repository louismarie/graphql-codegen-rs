import type * as Types from '../types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type HolderCardsQueryVariables = Exact<{
  id: string | number;
}>;


export type HolderCardsQuery = { accountHolder: { id: string, accounts: Array<{ iban: string, cards: Array<{ id: string, last4: string, frozen: boolean }> }> } | null };


export const HolderCards = gql`
    query HolderCards($id: ID!) {
  accountHolder(id: $id) {
    id
    accounts {
      iban
      cards {
        id
        last4
        frozen
      }
    }
  }
}
    `;
export const namedOperations = {
  Query: {
    HolderCards: 'HolderCards'
  }
}