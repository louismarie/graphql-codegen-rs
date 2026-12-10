import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    UpdateMigratedBilling(variables: UpdateMigratedBillingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: UpdateMigratedBillingMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<UpdateMigratedBillingMutation>(UpdateMigratedBillingDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'UpdateMigratedBilling', 'mutation', variables);
    },
    GetMigratedAccount(variables: GetMigratedAccountQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetMigratedAccountQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetMigratedAccountQuery>(GetMigratedAccountDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetMigratedAccount', 'query', variables);
    },
    WatchMigratedAccount(variables: WatchMigratedAccountSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchMigratedAccountSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchMigratedAccountSubscription>(WatchMigratedAccountDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchMigratedAccount', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;