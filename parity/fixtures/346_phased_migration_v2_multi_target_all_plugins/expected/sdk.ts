import type { ExecutionResult } from 'graphql';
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

export type UpdateBillingInput = {
  billingContactEmail?: string | null | undefined;
  /** @deprecated Use billingContactEmail instead */
  legacyBillingEmail?: string | null | undefined;
  plan: SubscriptionTier;
};

export type UpdateMigratedBillingMutationVariables = Exact<{
  accountId: string;
  input: UpdateBillingInput;
}>;


export type UpdateMigratedBillingMutation = { updateBilling: { id: string, slug: string, tier: SubscriptionTier, createdAt: Date } };

export type AccSummaryFragment = { id: string, slug: string, tier: SubscriptionTier, createdAt: Date };

export type GetMigratedAccountQueryVariables = Exact<{
  lookup: AccountLookupInput;
}>;


export type GetMigratedAccountQuery = { account: { id: string, slug: string, tier: SubscriptionTier, createdAt: Date, members: Array<{ id: string, displayName: string, role: string }> } | null };

export type WatchMigratedAccountSubscriptionVariables = Exact<{
  accountId: string;
}>;


export type WatchMigratedAccountSubscription = { accountUpdated: { id: string, slug: string, tier: SubscriptionTier, createdAt: Date } };

export const AccSummaryFragmentDoc = `
    fragment AccSummary on WorkspaceAccount {
  id
  slug
  tier
  createdAt
}
    `;
export const UpdateMigratedBillingDocument = `
    mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {
  updateBilling(accountId: $accountId, input: $input) {
    ...AccSummary
  }
}
    fragment AccSummary on WorkspaceAccount {
  id
  slug
  tier
  createdAt
}`;
export const GetMigratedAccountDocument = `
    query GetMigratedAccount($lookup: AccountLookupInput!) {
  account(lookup: $lookup) {
    ...AccSummary
    members(first: 25) {
      id
      displayName
      role
    }
  }
}
    fragment AccSummary on WorkspaceAccount {
  id
  slug
  tier
  createdAt
}`;
export const WatchMigratedAccountDocument = `
    subscription WatchMigratedAccount($accountId: UUID!) {
  accountUpdated(accountId: $accountId) {
    ...AccSummary
  }
}
    fragment AccSummary on WorkspaceAccount {
  id
  slug
  tier
  createdAt
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    UpdateMigratedBilling(variables: UpdateMigratedBillingMutationVariables, options?: C): Promise<ExecutionResult<UpdateMigratedBillingMutation, E>> {
      return requester<UpdateMigratedBillingMutation, UpdateMigratedBillingMutationVariables>(UpdateMigratedBillingDocument, variables, options) as Promise<ExecutionResult<UpdateMigratedBillingMutation, E>>;
    },
    GetMigratedAccount(variables: GetMigratedAccountQueryVariables, options?: C): Promise<ExecutionResult<GetMigratedAccountQuery, E>> {
      return requester<GetMigratedAccountQuery, GetMigratedAccountQueryVariables>(GetMigratedAccountDocument, variables, options) as Promise<ExecutionResult<GetMigratedAccountQuery, E>>;
    },
    WatchMigratedAccount(variables: WatchMigratedAccountSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchMigratedAccountSubscription, E>> {
      return requester<WatchMigratedAccountSubscription, WatchMigratedAccountSubscriptionVariables>(WatchMigratedAccountDocument, variables, options) as AsyncIterable<ExecutionResult<WatchMigratedAccountSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;