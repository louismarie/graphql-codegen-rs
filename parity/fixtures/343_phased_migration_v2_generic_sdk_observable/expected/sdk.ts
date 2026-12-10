import type { Observable } from './observable';
import type { DocumentNode, ExecutionResult } from 'graphql';
import { gql } from 'graphql-tag';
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

export type FetchAccountQueryVariables = Exact<{
  lookup: AccountLookupInput;
}>;


export type FetchAccountQuery = { account: { id: string, slug: string, tier: SubscriptionTier, members: Array<{ id: string, displayName: string, role: string }> } | null };

export type PatchBillingMutationVariables = Exact<{
  accountId: string;
  input: UpdateBillingInput;
}>;


export type PatchBillingMutation = { updateBilling: { id: string, slug: string, tier: SubscriptionTier } };

export type StreamAccountSubscriptionVariables = Exact<{
  accountId: string;
}>;


export type StreamAccountSubscription = { accountUpdated: { id: string, slug: string, tier: SubscriptionTier } };


export const FetchAccountDocument = gql`
    query FetchAccount($lookup: AccountLookupInput!) {
  account(lookup: $lookup) {
    id
    slug
    tier
    members(first: 10) {
      id
      displayName
      role
    }
  }
}
    `;
export const PatchBillingDocument = gql`
    mutation PatchBilling($accountId: UUID!, $input: UpdateBillingInput!) {
  updateBilling(accountId: $accountId, input: $input) {
    id
    slug
    tier
  }
}
    `;
export const StreamAccountDocument = gql`
    subscription StreamAccount($accountId: UUID!) {
  accountUpdated(accountId: $accountId) {
    id
    slug
    tier
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | Observable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    FetchAccount(variables: FetchAccountQueryVariables, options?: C): Promise<ExecutionResult<FetchAccountQuery, E>> {
      return requester<FetchAccountQuery, FetchAccountQueryVariables>(FetchAccountDocument, variables, options) as Promise<ExecutionResult<FetchAccountQuery, E>>;
    },
    PatchBilling(variables: PatchBillingMutationVariables, options?: C): Promise<ExecutionResult<PatchBillingMutation, E>> {
      return requester<PatchBillingMutation, PatchBillingMutationVariables>(PatchBillingDocument, variables, options) as Promise<ExecutionResult<PatchBillingMutation, E>>;
    },
    StreamAccount(variables: StreamAccountSubscriptionVariables, options?: C): Observable<ExecutionResult<StreamAccountSubscription, E>> {
      return requester<StreamAccountSubscription, StreamAccountSubscriptionVariables>(StreamAccountDocument, variables, options) as Observable<ExecutionResult<StreamAccountSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;