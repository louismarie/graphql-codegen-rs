/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type EnvironmentTier =
  | 'DEV'
  | 'LEGACY_QA'
  | 'PRODUCTION'
  | 'STAGING';

export type QuotaAllocationInput =
  {   fixedCostBudget: number; unlimitedEnterpriseTier?: never; }
  |  { fixedCostBudget?: never;   unlimitedEnterpriseTier: boolean; };

export type ClusterCardFragment = { id: string, name: string, region: string, tier: EnvironmentTier, monthlyCost: number } & { ' $fragmentName'?: 'ClusterCardFragment' };

export type LoadClusterIncrementalQueryVariables = Exact<{
  id: string | number;
}>;


export type LoadClusterIncrementalQuery = { cluster: { ' $fragmentRefs'?: { 'ClusterCardFragment': ClusterCardFragment } } & ({ metrics: Array<{ id: string, operationName: string, staticCost: number, measuredAt: string }> } | { metrics?: never }) | null };

export type SetClusterQuotaMutationVariables = Exact<{
  clusterId: string | number;
  allocation: QuotaAllocationInput;
}>;


export type SetClusterQuotaMutation = { updateClusterQuota: { ' $fragmentRefs'?: { 'ClusterCardFragment': ClusterCardFragment } } };

export const ClusterCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<ClusterCardFragment, unknown>;
export const LoadClusterIncrementalDocument = {"__meta__":{"hash":"sha256:c5f9b1a7e095bc627d7ede166f40c6e2d4a58d92579bc7be3d5a69e3a2beaf1b"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LoadClusterIncremental"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cluster"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ClusterCard"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"directives":[{"kind":"Directive","name":{"kind":"Name","value":"defer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"label"},"value":{"kind":"StringValue","value":"metrics","block":false}}]}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"metrics"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"10"}}],"directives":[{"kind":"Directive","name":{"kind":"Name","value":"stream"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"initialCount"},"value":{"kind":"IntValue","value":"2"}}]}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"operationName"}},{"kind":"Field","name":{"kind":"Name","value":"staticCost"}},{"kind":"Field","name":{"kind":"Name","value":"measuredAt"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<LoadClusterIncrementalQuery, LoadClusterIncrementalQueryVariables>;
export const SetClusterQuotaDocument = {"__meta__":{"hash":"sha256:39075f5f72ab97ee97e10768882abfe1a31f9037cb6e82d77fdf599ddb5c7188"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SetClusterQuota"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clusterId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"allocation"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"QuotaAllocationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateClusterQuota"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"clusterId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clusterId"}}},{"kind":"Argument","name":{"kind":"Name","value":"allocation"},"value":{"kind":"Variable","name":{"kind":"Name","value":"allocation"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ClusterCard"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<SetClusterQuotaMutation, SetClusterQuotaMutationVariables>;