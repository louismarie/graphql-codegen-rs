import type { DocumentNode } from 'graphql';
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

export type AccountBadgeFragment = { id: string, slug: string, tier: SubscriptionTier };

export type InspectAccountQueryVariables = Exact<{
  lookup: AccountLookupInput;
}>;


export type InspectAccountQuery = { account: { id: string, slug: string, tier: SubscriptionTier } | null };

export type MigrateBillingMutationVariables = Exact<{
  accountId: string;
  input: UpdateBillingInput;
}>;


export type MigrateBillingMutation = { updateBilling: { id: string, slug: string, tier: SubscriptionTier } };

export const V2FragAccountBadgeDocument = /*#__PURE__*/ {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AccountBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkspaceAccount"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}}]}}]} as unknown as DocumentNode;
export const V2InspectAccountDocument = /*#__PURE__*/ {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"InspectAccount"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"lookup"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"AccountLookupInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"account"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"lookup"},"value":{"kind":"Variable","name":{"kind":"Name","value":"lookup"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AccountBadge"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AccountBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkspaceAccount"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}}]}}]} as unknown as DocumentNode;
export const V2MigrateBillingDocument = /*#__PURE__*/ {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"MigrateBilling"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"accountId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UpdateBillingInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateBilling"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"accountId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"accountId"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"AccountBadge"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AccountBadge"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"WorkspaceAccount"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}}]}}]} as unknown as DocumentNode;
export const MigrationV2Ops = {
  Query: {
    InspectAccount: 'InspectAccount' as const
  },
  Mutation: {
    MigrateBilling: 'MigrateBilling' as const
  },
  Fragment: {
    AccountBadge: 'AccountBadge' as const
  }
}