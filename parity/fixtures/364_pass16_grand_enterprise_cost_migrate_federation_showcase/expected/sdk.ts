import type { ExecutionResult } from 'graphql';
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
    | { __typename: 'ServiceCluster', id: string, name: string, region: string, tier: EnvironmentTier, monthlyCost: number }
  > };

export type GrandClusterCardFragment = { id: string, name: string, region: string, tier: EnvironmentTier, monthlyCost: number };

export type ListGrandClustersQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListGrandClustersQuery = { clusters: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, name: string, region: string, tier: EnvironmentTier, monthlyCost: number, metrics: Array<{ id: string, operationName: string, staticCost: number, measuredAt: Date }> } }> } };

export type WatchGrandCostEventsSubscriptionVariables = Exact<{
  clusterId: string | number;
}>;


export type WatchGrandCostEventsSubscription = { clusterCostEvents: { id: string, operationName: string, staticCost: number, measuredAt: Date } };

export type AllocateClusterQuotaMutationVariables = Exact<{
  clusterId: string | number;
  allocation: QuotaAllocationInput;
}>;


export type AllocateClusterQuotaMutation = { updateClusterQuota: { id: string, name: string, region: string, tier: EnvironmentTier, monthlyCost: number } };

export const GrandClusterCardFragmentDoc = `
    fragment GrandClusterCard on ServiceCluster {
  id
  name
  region
  tier
  monthlyCost
}
    `;
export const LoadPlatformFeedDocument = `
    query LoadPlatformFeed($limit: Int = 10) {
  platformFeed(limit: $limit) {
    __typename
    ... on ServiceCluster {
      ...GrandClusterCard
    }
    ... on IncidentNotice {
      id
      summary
      createdAt
    }
  }
}
    fragment GrandClusterCard on ServiceCluster {
  id
  name
  region
  tier
  monthlyCost
}`;
export const ListGrandClustersDocument = `
    query ListGrandClusters($first: Int = 20) {
  clusters(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...GrandClusterCard
        metrics(limit: 10) {
          id
          operationName
          staticCost
          measuredAt
        }
      }
    }
  }
}
    fragment GrandClusterCard on ServiceCluster {
  id
  name
  region
  tier
  monthlyCost
}`;
export const WatchGrandCostEventsDocument = `
    subscription WatchGrandCostEvents($clusterId: ID!) {
  clusterCostEvents(clusterId: $clusterId) {
    id
    operationName
    staticCost
    measuredAt
  }
}
    `;
export const AllocateClusterQuotaDocument = `
    mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {
  updateClusterQuota(clusterId: $clusterId, allocation: $allocation) {
    ...GrandClusterCard
  }
}
    fragment GrandClusterCard on ServiceCluster {
  id
  name
  region
  tier
  monthlyCost
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    LoadPlatformFeed(variables?: LoadPlatformFeedQueryVariables, options?: C): Promise<ExecutionResult<LoadPlatformFeedQuery, E>> {
      return requester<LoadPlatformFeedQuery, LoadPlatformFeedQueryVariables>(LoadPlatformFeedDocument, variables, options) as Promise<ExecutionResult<LoadPlatformFeedQuery, E>>;
    },
    ListGrandClusters(variables?: ListGrandClustersQueryVariables, options?: C): Promise<ExecutionResult<ListGrandClustersQuery, E>> {
      return requester<ListGrandClustersQuery, ListGrandClustersQueryVariables>(ListGrandClustersDocument, variables, options) as Promise<ExecutionResult<ListGrandClustersQuery, E>>;
    },
    WatchGrandCostEvents(variables: WatchGrandCostEventsSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchGrandCostEventsSubscription, E>> {
      return requester<WatchGrandCostEventsSubscription, WatchGrandCostEventsSubscriptionVariables>(WatchGrandCostEventsDocument, variables, options) as AsyncIterable<ExecutionResult<WatchGrandCostEventsSubscription, E>>;
    },
    AllocateClusterQuota(variables: AllocateClusterQuotaMutationVariables, options?: C): Promise<ExecutionResult<AllocateClusterQuotaMutation, E>> {
      return requester<AllocateClusterQuotaMutation, AllocateClusterQuotaMutationVariables>(AllocateClusterQuotaDocument, variables, options) as Promise<ExecutionResult<AllocateClusterQuotaMutation, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;