import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentState =
  | 'DRAINING'
  | 'PROVISIONING'
  | 'READY'
  | 'SCALING';

export type ModelTargetInput =
  {   alias: string; modelId?: never; }
  |  { alias?: never;   modelId: string | number; };

export type ScaleMlEndpointMutationVariables = Exact<{
  target: ModelTargetInput;
  minReplicas: number;
}>;


export type ScaleMlEndpointMutation = { scaleEndpoint: { id: string, region: string, modelName: string, state: DeploymentState, tokensProcessed: bigint, updatedAt: Date } };

export type EndpointInfoFragment = { id: string, region: string, modelName: string, state: DeploymentState, tokensProcessed: bigint, updatedAt: Date };

export type ListInferenceEndpointsQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListInferenceEndpointsQuery = { endpoints: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { config: Record<string, unknown>, id: string, region: string, modelName: string, state: DeploymentState, tokensProcessed: bigint, updatedAt: Date } }> } };

export type RecentMlTracesQueryVariables = Exact<{
  endpointId: string | number;
  limit?: number | null | undefined;
}>;


export type RecentMlTracesQuery = { recentTraces: Array<{ id: string, latencyMs: number, tokenCount: number, recordedAt: Date }> };

export type StreamMlTracesSubscriptionVariables = Exact<{
  endpointId: string | number;
}>;


export type StreamMlTracesSubscription = { traceStream: { id: string, latencyMs: number, tokenCount: number } };

export const EndpointInfoFragmentDoc = `
    fragment EndpointInfo on InferenceEndpoint {
  id
  region
  modelName
  state
  tokensProcessed
  updatedAt
}
    `;
export const ScaleMlEndpointDocument = `
    mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {
  scaleEndpoint(target: $target, minReplicas: $minReplicas) {
    ...EndpointInfo
  }
}
    fragment EndpointInfo on InferenceEndpoint {
  id
  region
  modelName
  state
  tokensProcessed
  updatedAt
}`;
export const ListInferenceEndpointsDocument = `
    query ListInferenceEndpoints($first: Int = 20) {
  endpoints(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...EndpointInfo
        config
      }
    }
  }
}
    fragment EndpointInfo on InferenceEndpoint {
  id
  region
  modelName
  state
  tokensProcessed
  updatedAt
}`;
export const RecentMlTracesDocument = `
    query RecentMlTraces($endpointId: ID!, $limit: Int = 25) {
  recentTraces(endpointId: $endpointId, limit: $limit) {
    id
    latencyMs
    tokenCount
    recordedAt
  }
}
    `;
export const StreamMlTracesDocument = `
    subscription StreamMlTraces($endpointId: ID!) {
  traceStream(endpointId: $endpointId) {
    id
    latencyMs
    tokenCount
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    ScaleMlEndpoint(variables: ScaleMlEndpointMutationVariables, options?: C): Promise<ExecutionResult<ScaleMlEndpointMutation, E>> {
      return requester<ScaleMlEndpointMutation, ScaleMlEndpointMutationVariables>(ScaleMlEndpointDocument, variables, options) as Promise<ExecutionResult<ScaleMlEndpointMutation, E>>;
    },
    ListInferenceEndpoints(variables?: ListInferenceEndpointsQueryVariables, options?: C): Promise<ExecutionResult<ListInferenceEndpointsQuery, E>> {
      return requester<ListInferenceEndpointsQuery, ListInferenceEndpointsQueryVariables>(ListInferenceEndpointsDocument, variables, options) as Promise<ExecutionResult<ListInferenceEndpointsQuery, E>>;
    },
    RecentMlTraces(variables: RecentMlTracesQueryVariables, options?: C): Promise<ExecutionResult<RecentMlTracesQuery, E>> {
      return requester<RecentMlTracesQuery, RecentMlTracesQueryVariables>(RecentMlTracesDocument, variables, options) as Promise<ExecutionResult<RecentMlTracesQuery, E>>;
    },
    StreamMlTraces(variables: StreamMlTracesSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<StreamMlTracesSubscription, E>> {
      return requester<StreamMlTracesSubscription, StreamMlTracesSubscriptionVariables>(StreamMlTracesDocument, variables, options) as AsyncIterable<ExecutionResult<StreamMlTracesSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;