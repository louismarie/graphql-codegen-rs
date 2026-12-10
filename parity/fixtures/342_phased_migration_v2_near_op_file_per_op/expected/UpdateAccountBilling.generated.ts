import type * as Types from './types';

import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type SubscriptionTier =
  | 'ENTERPRISE'
  | 'GROWTH'
  | 'LEGACY_TEAM'
  | 'STARTER';

export type UpdateBillingInput = {
  billingContactEmail?: string | null | undefined;
  /** @deprecated Use billingContactEmail instead */
  legacyBillingEmail?: string | null | undefined;
  plan: SubscriptionTier;
};

export type UpdateAccountBillingMutationVariables = Exact<{
  accountId: string;
  input: Types.UpdateBillingInput;
}>;


export type UpdateAccountBillingMutation = { updateBilling: { id: string, slug: string, tier: Types.SubscriptionTier } };

export type OnAccountUpdatedSubscriptionVariables = Exact<{
  accountId: string;
}>;


export type OnAccountUpdatedSubscription = { accountUpdated: { id: string, slug: string, tier: Types.SubscriptionTier } };


export const UpdateAccountBilling = gql`
    mutation UpdateAccountBilling($accountId: UUID!, $input: UpdateBillingInput!) {
  updateBilling(accountId: $accountId, input: $input) {
    id
    slug
    tier
  }
}
    `;
export const OnAccountUpdated = gql`
    subscription OnAccountUpdated($accountId: UUID!) {
  accountUpdated(accountId: $accountId) {
    id
    slug
    tier
  }
}
    `;
export const namedOperations = {
  Mutation: {
    UpdateAccountBilling: 'UpdateAccountBilling'
  },
  Subscription: {
    OnAccountUpdated: 'OnAccountUpdated'
  }
}