/* Pass 12 Grand Monorepo Showcase */
import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeployState =
  | 'BUILDING'
  | 'FAILED'
  | 'LIVE'
  | 'QUEUED';

export type DeployTargetInput =
  {   containerDigest: string; gitCommit?: never; rollbackDeploymentId?: never; }
  |  { containerDigest?: never;   gitCommit: string; rollbackDeploymentId?: never; }
  |  { containerDigest?: never; gitCommit?: never;   rollbackDeploymentId: string | number; };

export type ListDeploymentsQueryVariables = Exact<{
  service: string;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type ListDeploymentsQuery = { deployments: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { metadata: unknown, id: string, service: string, state: DeployState, createdAt: Date } }> } };

export type TriggerServiceDeployMutationVariables = Exact<{
  service: string;
  target: DeployTargetInput;
  metadata?: Record<string, unknown> | null | undefined;
}>;


export type TriggerServiceDeployMutation = { triggerDeploy: { id: string, service: string, state: DeployState, createdAt: Date } };

export type WatchDeploymentsSubscriptionVariables = Exact<{
  service: string;
}>;


export type WatchDeploymentsSubscription = { deploymentChanged: { id: string, service: string, state: DeployState, createdAt: Date } };

export type DeployCardFragment = { id: string, service: string, state: DeployState, createdAt: Date };

export const DeployCardFragmentDoc = `
    fragment DeployCard on Deployment {
  id
  service
  state
  createdAt
}
    `;
export const ListDeploymentsDocument = `
    query ListDeployments($service: String!, $first: Int = 20, $after: String) {
  deployments(service: $service, first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...DeployCard
        metadata
      }
    }
  }
}
    fragment DeployCard on Deployment {
  id
  service
  state
  createdAt
}`;
export const TriggerServiceDeployDocument = `
    mutation TriggerServiceDeploy($service: String!, $target: DeployTargetInput!, $metadata: JSON) {
  triggerDeploy(service: $service, target: $target, metadata: $metadata) {
    ...DeployCard
  }
}
    fragment DeployCard on Deployment {
  id
  service
  state
  createdAt
}`;
export const WatchDeploymentsDocument = `
    subscription WatchDeployments($service: String!) {
  deploymentChanged(service: $service) {
    ...DeployCard
  }
}
    fragment DeployCard on Deployment {
  id
  service
  state
  createdAt
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ListDeployments(variables: ListDeploymentsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListDeploymentsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListDeploymentsQuery>(ListDeploymentsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListDeployments', 'query', variables);
    },
    TriggerServiceDeploy(variables: TriggerServiceDeployMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: TriggerServiceDeployMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<TriggerServiceDeployMutation>(TriggerServiceDeployDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'TriggerServiceDeploy', 'mutation', variables);
    },
    WatchDeployments(variables: WatchDeploymentsSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchDeploymentsSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchDeploymentsSubscription>(WatchDeploymentsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchDeployments', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;