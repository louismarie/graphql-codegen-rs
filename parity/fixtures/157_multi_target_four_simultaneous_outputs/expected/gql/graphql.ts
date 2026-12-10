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

export type AccountCardFragment = { id: string, email: string, plan: PlanTier } & { ' $fragmentName'?: 'AccountCardFragment' };

export type GetAccountQueryVariables = Exact<{
  id: string | number;
}>;


export type GetAccountQuery = { account: (
    { createdAt: string }
    & { ' $fragmentRefs'?: { 'AccountCardFragment': AccountCardFragment } }
  ) | null };

export type UpgradeAccountMutationVariables = Exact<{
  id: string | number;
  plan: PlanTier;
}>;


export type UpgradeAccountMutation = { upgradeAccount: { ' $fragmentRefs'?: { 'AccountCardFragment': AccountCardFragment } } };

export const AccountCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AccountCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Account"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"plan"}}]}}]} as unknown as DocumentNode<AccountCardFragment, unknown>;
export const GetAccountDocument = {"__meta__":{"hash":"sha256:6160f447fa092686b9ef449b457ec85d45822c9fde6a6f46ccaa2d06fb0bf301"}} as unknown as DocumentNode<GetAccountQuery, GetAccountQueryVariables>;
export const UpgradeAccountDocument = {"__meta__":{"hash":"sha256:4a9f1f980615717abc85e4882dcd72076087555115281f8d0fcff150f081a176"}} as unknown as DocumentNode<UpgradeAccountMutation, UpgradeAccountMutationVariables>;