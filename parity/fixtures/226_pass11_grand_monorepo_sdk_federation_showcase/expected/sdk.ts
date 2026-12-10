/* Pass 11 Grand Monorepo Showcase */
import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LookupWorkspaceInput =
  {   id: string | number; slug?: never; }
  |  { id?: never;   slug: string; };

export type PlanTier =
  | 'ENTERPRISE'
  | 'FREE'
  | 'PRO';

export type ActivityFeedQueryVariables = Exact<{
  since: string;
}>;


export type ActivityFeedQuery = { activity: Array<
    | { __typename: 'Deployment', id: string, commitSha: string, createdAt: Date }
    | { __typename: 'Workspace', id: string, slug: string, name: string, plan: PlanTier, createdAt: Date }
  > };

export type RenameWorkspaceMutationVariables = Exact<{
  id: string | number;
  name: string;
}>;


export type RenameWorkspaceMutation = { renameWorkspace: { id: string, slug: string, name: string, plan: PlanTier, createdAt: Date } };

export type WatchDeploymentsSubscriptionVariables = Exact<{
  workspaceId: string | number;
}>;


export type WatchDeploymentsSubscription = { deploymentEvents: { id: string, workspaceId: string, commitSha: string, createdAt: Date } };

export type FetchWorkspaceQueryVariables = Exact<{
  by: LookupWorkspaceInput;
}>;


export type FetchWorkspaceQuery = { workspace: { metadata: unknown, id: string, slug: string, name: string, plan: PlanTier, createdAt: Date } | null };

export type WorkspaceSummaryFragment = { id: string, slug: string, name: string, plan: PlanTier, createdAt: Date };

export const WorkspaceSummaryFragmentDoc = `
    fragment WorkspaceSummary on Workspace {
  id
  slug
  name
  plan
  createdAt
}
    `;
export const ActivityFeedDocument = `
    query ActivityFeed($since: DateTime!) {
  activity(since: $since) {
    __typename
    ... on Workspace {
      ...WorkspaceSummary
    }
    ... on Deployment {
      id
      commitSha
      createdAt
    }
  }
}
    fragment WorkspaceSummary on Workspace {
  id
  slug
  name
  plan
  createdAt
}`;
export const RenameWorkspaceDocument = `
    mutation RenameWorkspace($id: ID!, $name: String!) {
  renameWorkspace(id: $id, name: $name) {
    ...WorkspaceSummary
  }
}
    fragment WorkspaceSummary on Workspace {
  id
  slug
  name
  plan
  createdAt
}`;
export const WatchDeploymentsDocument = `
    subscription WatchDeployments($workspaceId: ID!) {
  deploymentEvents(workspaceId: $workspaceId) {
    id
    workspaceId
    commitSha
    createdAt
  }
}
    `;
export const FetchWorkspaceDocument = `
    query FetchWorkspace($by: LookupWorkspaceInput!) {
  workspace(by: $by) {
    ...WorkspaceSummary
    metadata
  }
}
    fragment WorkspaceSummary on Workspace {
  id
  slug
  name
  plan
  createdAt
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    ActivityFeed(variables: ActivityFeedQueryVariables, options?: C): Promise<ExecutionResult<ActivityFeedQuery, E>> {
      return requester<ActivityFeedQuery, ActivityFeedQueryVariables>(ActivityFeedDocument, variables, options) as Promise<ExecutionResult<ActivityFeedQuery, E>>;
    },
    RenameWorkspace(variables: RenameWorkspaceMutationVariables, options?: C): Promise<ExecutionResult<RenameWorkspaceMutation, E>> {
      return requester<RenameWorkspaceMutation, RenameWorkspaceMutationVariables>(RenameWorkspaceDocument, variables, options) as Promise<ExecutionResult<RenameWorkspaceMutation, E>>;
    },
    WatchDeployments(variables: WatchDeploymentsSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchDeploymentsSubscription, E>> {
      return requester<WatchDeploymentsSubscription, WatchDeploymentsSubscriptionVariables>(WatchDeploymentsDocument, variables, options) as AsyncIterable<ExecutionResult<WatchDeploymentsSubscription, E>>;
    },
    FetchWorkspace(variables: FetchWorkspaceQueryVariables, options?: C): Promise<ExecutionResult<FetchWorkspaceQuery, E>> {
      return requester<FetchWorkspaceQuery, FetchWorkspaceQueryVariables>(FetchWorkspaceDocument, variables, options) as Promise<ExecutionResult<FetchWorkspaceQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;