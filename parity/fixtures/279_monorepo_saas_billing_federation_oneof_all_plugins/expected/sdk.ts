import type { DocumentNode } from 'graphql';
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

export const BillableSummaryFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BillableSummary"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Billable"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Invoice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CreditNote"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]} as unknown as DocumentNode;
export const GetSubscriptionAccountDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSubscriptionAccount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"target"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubscriptionTarget"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subscriptionAccount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"Variable","name":{"kind":"Name","value":"target"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"latestBillable"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BillableSummary"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BillableSummary"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Billable"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Invoice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CreditNote"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]} as unknown as DocumentNode;
export const UpgradePlanDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpgradePlan"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"target"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubscriptionTarget"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"tier"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlanTier"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upgradePlan"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"Variable","name":{"kind":"Name","value":"target"}}},{"kind":"Argument","name":{"kind":"Name","value":"tier"},"value":{"kind":"Variable","name":{"kind":"Name","value":"tier"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}}]}}]}}]} as unknown as DocumentNode;
export const OnInvoiceIssuedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"OnInvoiceIssued"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orgId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"invoiceIssued"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orgId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orgId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}}]}}]} as unknown as DocumentNode;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    GetSubscriptionAccount(variables: GetSubscriptionAccountQueryVariables, options?: C): Promise<GetSubscriptionAccountQuery> {
      return requester<GetSubscriptionAccountQuery, GetSubscriptionAccountQueryVariables>(GetSubscriptionAccountDocument, variables, options) as Promise<GetSubscriptionAccountQuery>;
    },
    UpgradePlan(variables: UpgradePlanMutationVariables, options?: C): Promise<UpgradePlanMutation> {
      return requester<UpgradePlanMutation, UpgradePlanMutationVariables>(UpgradePlanDocument, variables, options) as Promise<UpgradePlanMutation>;
    },
    OnInvoiceIssued(variables: OnInvoiceIssuedSubscriptionVariables, options?: C): AsyncIterable<OnInvoiceIssuedSubscription> {
      return requester<OnInvoiceIssuedSubscription, OnInvoiceIssuedSubscriptionVariables>(OnInvoiceIssuedDocument, variables, options) as AsyncIterable<OnInvoiceIssuedSubscription>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;