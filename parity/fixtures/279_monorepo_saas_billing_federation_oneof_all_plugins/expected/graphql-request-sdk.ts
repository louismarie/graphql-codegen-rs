import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PlanTier =
  | 'ENTERPRISE'
  | 'FREE'
  | 'PRO';

export type SubscriptionTarget =
  {   byOrgId: string | number; byStripeCustomerId?: never; }
  |  { byOrgId?: never;   byStripeCustomerId: string; };

export type GetSubscriptionAccountQueryVariables = Exact<{
  target: SubscriptionTarget;
}>;


export type GetSubscriptionAccountQuery = { subscriptionAccount: { id: string, tier: PlanTier, latestBillable:
      | { reason: string, id: string, amount: string }
      | { issuedAt: string, id: string, amount: string }
     | null } | null };

export type UpgradePlanMutationVariables = Exact<{
  target: SubscriptionTarget;
  tier: PlanTier;
}>;


export type UpgradePlanMutation = { upgradePlan: { id: string, tier: PlanTier } };

export type OnInvoiceIssuedSubscriptionVariables = Exact<{
  orgId: string | number;
}>;


export type OnInvoiceIssuedSubscription = { invoiceIssued: { id: string, amount: string, issuedAt: string } };

type BillableSummary_CreditNote_Fragment = { reason: string, id: string, amount: string };

type BillableSummary_Invoice_Fragment = { issuedAt: string, id: string, amount: string };

export type BillableSummaryFragment =
  | BillableSummary_CreditNote_Fragment
  | BillableSummary_Invoice_Fragment
;

export const BillableSummaryFragmentDoc = `
    fragment BillableSummary on Billable {
  id
  amount
  ... on Invoice {
    issuedAt
  }
  ... on CreditNote {
    reason
  }
}
    `;
export const GetSubscriptionAccountDocument = `
    query GetSubscriptionAccount($target: SubscriptionTarget!) {
  subscriptionAccount(target: $target) {
    id
    tier
    latestBillable {
      ...BillableSummary
    }
  }
}
    fragment BillableSummary on Billable {
  id
  amount
  ... on Invoice {
    issuedAt
  }
  ... on CreditNote {
    reason
  }
}`;
export const UpgradePlanDocument = `
    mutation UpgradePlan($target: SubscriptionTarget!, $tier: PlanTier!) {
  upgradePlan(target: $target, tier: $tier) {
    id
    tier
  }
}
    `;
export const OnInvoiceIssuedDocument = `
    subscription OnInvoiceIssued($orgId: ID!) {
  invoiceIssued(orgId: $orgId) {
    id
    amount
    issuedAt
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetSubscriptionAccount(variables: GetSubscriptionAccountQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetSubscriptionAccountQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetSubscriptionAccountQuery>(GetSubscriptionAccountDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetSubscriptionAccount', 'query', variables);
    },
    UpgradePlan(variables: UpgradePlanMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: UpgradePlanMutation; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<UpgradePlanMutation>(UpgradePlanDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'UpgradePlan', 'mutation', variables);
    },
    OnInvoiceIssued(variables: OnInvoiceIssuedSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: OnInvoiceIssuedSubscription; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<OnInvoiceIssuedSubscription>(OnInvoiceIssuedDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'OnInvoiceIssued', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;