/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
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
      | { ' $fragmentRefs'?: { 'BillableSummary_CreditNote_Fragment': BillableSummary_CreditNote_Fragment } }
      | { ' $fragmentRefs'?: { 'BillableSummary_Invoice_Fragment': BillableSummary_Invoice_Fragment } }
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

type BillableSummary_CreditNote_Fragment = { reason: string, id: string, amount: string } & { ' $fragmentName'?: 'BillableSummary_CreditNote_Fragment' };

type BillableSummary_Invoice_Fragment = { issuedAt: string, id: string, amount: string } & { ' $fragmentName'?: 'BillableSummary_Invoice_Fragment' };

export type BillableSummaryFragment =
  | BillableSummary_CreditNote_Fragment
  | BillableSummary_Invoice_Fragment
;

export const BillableSummaryFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BillableSummary"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Billable"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Invoice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CreditNote"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]} as unknown as DocumentNode<BillableSummaryFragment, unknown>;
export const GetSubscriptionAccountDocument = {"__meta__":{"hash":"sha256:203231e7bbfb620e160846fa7d3e2f47093a2b422f6d5db06d09940d664e57a9"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSubscriptionAccount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"target"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubscriptionTarget"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"subscriptionAccount"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"Variable","name":{"kind":"Name","value":"target"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"latestBillable"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"BillableSummary"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"BillableSummary"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Billable"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Invoice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"CreditNote"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reason"}}]}}]}}]} as unknown as DocumentNode<GetSubscriptionAccountQuery, GetSubscriptionAccountQueryVariables>;
export const UpgradePlanDocument = {"__meta__":{"hash":"sha256:6d6dfa9cbc4bc8395e62a3218bab68d83c01129ca0e1bb05c8ffa906ff4fa650"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"UpgradePlan"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"target"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SubscriptionTarget"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"tier"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"PlanTier"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"upgradePlan"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"Variable","name":{"kind":"Name","value":"target"}}},{"kind":"Argument","name":{"kind":"Name","value":"tier"},"value":{"kind":"Variable","name":{"kind":"Name","value":"tier"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}}]}}]}}]} as unknown as DocumentNode<UpgradePlanMutation, UpgradePlanMutationVariables>;
export const OnInvoiceIssuedDocument = {"__meta__":{"hash":"sha256:6071a29127f79bd9a5f648f7c19a5c1d80fd58f2b25c5331059e46b1c87666f1"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"OnInvoiceIssued"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"orgId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"invoiceIssued"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"orgId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"orgId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"amount"}},{"kind":"Field","name":{"kind":"Name","value":"issuedAt"}}]}}]}}]} as unknown as DocumentNode<OnInvoiceIssuedSubscription, OnInvoiceIssuedSubscriptionVariables>;