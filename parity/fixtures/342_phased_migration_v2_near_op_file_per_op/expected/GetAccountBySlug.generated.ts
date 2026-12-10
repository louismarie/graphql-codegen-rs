import type * as Types from './types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountLookupInput =
  {   accountId: string; orgSlug?: never; }
  |  { accountId?: never;   orgSlug: string; };

export type SubscriptionTier =
  | 'ENTERPRISE'
  | 'GROWTH'
  | 'LEGACY_TEAM'
  | 'STARTER';

export type GetAccountBySlugQueryVariables = Exact<{
  lookup: Types.AccountLookupInput;
}>;


export type GetAccountBySlugQuery = { account: { id: string, slug: string, tier: Types.SubscriptionTier, createdAt: string } | null };

export type ListAllAccountsQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type ListAllAccountsQuery = { accounts: Array<{ id: string, slug: string, tier: Types.SubscriptionTier }> };


export const GetAccountBySlug = gql`
    query GetAccountBySlug($lookup: AccountLookupInput!) {
  account(lookup: $lookup) {
    id
    slug
    tier
    createdAt
  }
}
    `;
export const ListAllAccounts = gql`
    query ListAllAccounts($limit: Int = 20) {
  accounts(limit: $limit) {
    id
    slug
    tier
  }
}
    `;
export const namedOperations = {
  Query: {
    GetAccountBySlug: 'GetAccountBySlug',
    ListAllAccounts: 'ListAllAccounts'
  }
}