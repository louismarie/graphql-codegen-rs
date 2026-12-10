/* Pass 12 Grand Monorepo Showcase */
import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    ListDeployments(variables: ListDeploymentsQueryVariables, options?: C): Promise<ExecutionResult<ListDeploymentsQuery, E>> {
      return requester<ListDeploymentsQuery, ListDeploymentsQueryVariables>(ListDeploymentsDocument, variables, options) as Promise<ExecutionResult<ListDeploymentsQuery, E>>;
    },
    TriggerServiceDeploy(variables: TriggerServiceDeployMutationVariables, options?: C): Promise<ExecutionResult<TriggerServiceDeployMutation, E>> {
      return requester<TriggerServiceDeployMutation, TriggerServiceDeployMutationVariables>(TriggerServiceDeployDocument, variables, options) as Promise<ExecutionResult<TriggerServiceDeployMutation, E>>;
    },
    WatchDeployments(variables: WatchDeploymentsSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchDeploymentsSubscription, E>> {
      return requester<WatchDeploymentsSubscription, WatchDeploymentsSubscriptionVariables>(WatchDeploymentsDocument, variables, options) as AsyncIterable<ExecutionResult<WatchDeploymentsSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;