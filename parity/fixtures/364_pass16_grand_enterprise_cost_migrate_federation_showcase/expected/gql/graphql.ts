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

export type LoadPlatformFeedQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type LoadPlatformFeedQuery = { platformFeed: Array<
    | { __typename: 'IncidentNotice', id: string, summary: string, createdAt: Date }
    | (
      { __typename: 'ServiceCluster' }
      & { ' $fragmentRefs'?: { 'GrandClusterCardFragment': GrandClusterCardFragment } }
    )
  > };

export type GrandClusterCardFragment = { id: string, name: string, region: string, tier: EnvironmentTier, monthlyCost: number } & { ' $fragmentName'?: 'GrandClusterCardFragment' };

export type ListGrandClustersQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListGrandClustersQuery = { clusters: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: (
        { metrics: Array<{ id: string, operationName: string, staticCost: number, measuredAt: Date }> }
        & { ' $fragmentRefs'?: { 'GrandClusterCardFragment': GrandClusterCardFragment } }
      ) }> } };

export type WatchGrandCostEventsSubscriptionVariables = Exact<{
  clusterId: string | number;
}>;


export type WatchGrandCostEventsSubscription = { clusterCostEvents: { id: string, operationName: string, staticCost: number, measuredAt: Date } };

export type AllocateClusterQuotaMutationVariables = Exact<{
  clusterId: string | number;
  allocation: QuotaAllocationInput;
}>;


export type AllocateClusterQuotaMutation = { updateClusterQuota: { ' $fragmentRefs'?: { 'GrandClusterCardFragment': GrandClusterCardFragment } } };

export const GrandClusterCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GrandClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<GrandClusterCardFragment, unknown>;
export const LoadPlatformFeedDocument = {"__meta__":{"hash":"sha256:f0ac739b19cb4775131a4934484d5c257cfca36c64310b659c38d148348c6987"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LoadPlatformFeed"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"10"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"platformFeed"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"GrandClusterCard"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"IncidentNotice"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GrandClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<LoadPlatformFeedQuery, LoadPlatformFeedQueryVariables>;
export const ListGrandClustersDocument = {"__meta__":{"hash":"sha256:70c568eff0abaa84fe20052cc2614ca74f01eb0532dec52f9ab5ef5dd1312ce5"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListGrandClusters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"20"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"clusters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"GrandClusterCard"}},{"kind":"Field","name":{"kind":"Name","value":"metrics"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"10"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"operationName"}},{"kind":"Field","name":{"kind":"Name","value":"staticCost"}},{"kind":"Field","name":{"kind":"Name","value":"measuredAt"}}]}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GrandClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<ListGrandClustersQuery, ListGrandClustersQueryVariables>;
export const WatchGrandCostEventsDocument = {"__meta__":{"hash":"sha256:373730a02867040d09bf2421bf650d7eabad11d057ebb787dc64458d861cdb63"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"WatchGrandCostEvents"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clusterId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"clusterCostEvents"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"clusterId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clusterId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"operationName"}},{"kind":"Field","name":{"kind":"Name","value":"staticCost"}},{"kind":"Field","name":{"kind":"Name","value":"measuredAt"}}]}}]}}]} as unknown as DocumentNode<WatchGrandCostEventsSubscription, WatchGrandCostEventsSubscriptionVariables>;
export const AllocateClusterQuotaDocument = {"__meta__":{"hash":"sha256:dfe860f8addd11c00d38f19193898436191c082f55db210ce5e25feeabadb911"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AllocateClusterQuota"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"clusterId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"allocation"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"QuotaAllocationInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updateClusterQuota"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"clusterId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"clusterId"}}},{"kind":"Argument","name":{"kind":"Name","value":"allocation"},"value":{"kind":"Variable","name":{"kind":"Name","value":"allocation"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"GrandClusterCard"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"GrandClusterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ServiceCluster"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"tier"}},{"kind":"Field","name":{"kind":"Name","value":"monthlyCost"}}]}}]} as unknown as DocumentNode<AllocateClusterQuotaMutation, AllocateClusterQuotaMutationVariables>;