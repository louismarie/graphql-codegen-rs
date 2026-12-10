import type * as Types from '../types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FetchHolderQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchHolderQuery = { accountHolder: { id: string, legalName: string, kycVerified: boolean, dailyWireLimitUsd: number } | null };


export const FetchHolder = gql`
    query FetchHolder($id: ID!) {
  accountHolder(id: $id) {
    id
    legalName
    kycVerified
    dailyWireLimitUsd
  }
}
    `;
export const namedOperations = {
  Query: {
    FetchHolder: 'FetchHolder'
  }
}