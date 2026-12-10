import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    LoadPlatformFeed(variables?: LoadPlatformFeedQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LoadPlatformFeedQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LoadPlatformFeedQuery>(LoadPlatformFeedDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LoadPlatformFeed', 'query', variables);
    },
    ListGrandClusters(variables?: ListGrandClustersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListGrandClustersQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListGrandClustersQuery>(ListGrandClustersDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListGrandClusters', 'query', variables);
    },
    WatchGrandCostEvents(variables: WatchGrandCostEventsSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchGrandCostEventsSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchGrandCostEventsSubscription>(WatchGrandCostEventsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchGrandCostEvents', 'subscription', variables);
    },
    AllocateClusterQuota(variables: AllocateClusterQuotaMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: AllocateClusterQuotaMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<AllocateClusterQuotaMutation>(AllocateClusterQuotaDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'AllocateClusterQuota', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;