import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ScaleMlEndpoint(variables: ScaleMlEndpointMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ScaleMlEndpointMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ScaleMlEndpointMutation>(ScaleMlEndpointDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ScaleMlEndpoint', 'mutation', variables);
    },
    ListInferenceEndpoints(variables?: ListInferenceEndpointsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListInferenceEndpointsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListInferenceEndpointsQuery>(ListInferenceEndpointsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListInferenceEndpoints', 'query', variables);
    },
    RecentMlTraces(variables: RecentMlTracesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: RecentMlTracesQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<RecentMlTracesQuery>(RecentMlTracesDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'RecentMlTraces', 'query', variables);
    },
    StreamMlTraces(variables: StreamMlTracesSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: StreamMlTracesSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<StreamMlTracesSubscription>(StreamMlTracesDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'StreamMlTraces', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;