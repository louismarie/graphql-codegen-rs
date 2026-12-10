import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CreditTargetInput =
  {   slug: string; workspaceId?: never; }
  |  { slug?: never;   workspaceId: string | number; };

export type WorkspacePlan =
  | 'ENTERPRISE'
  | 'SCALE'
  | 'STARTER';

export type ListWorkspacesQueryVariables = Exact<{
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type ListWorkspacesQuery = { workspaces: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, slug: string, name: string, plan: WorkspacePlan, monthlySpend: number } }> } };

export type ApplyWorkspaceCreditMutationVariables = Exact<{
  target: CreditTargetInput;
  amount: number;
}>;


export type ApplyWorkspaceCreditMutation = { applyCredit: { id: string, slug: string, monthlySpend: number } };

export type WatchWorkspaceEventsSubscriptionVariables = Exact<{
  workspaceId: string | number;
}>;


export type WatchWorkspaceEventsSubscription = { workspaceEvents: { id: string, action: string, actor: string, occurredAt: Date } };

export type WorkspaceCardFragment = { id: string, slug: string, name: string, plan: WorkspacePlan, monthlySpend: number };

export type LoadWorkspaceQueryVariables = Exact<{
  id: string | number;
}>;


export type LoadWorkspaceQuery = { workspace: { id: string, slug: string, name: string, plan: WorkspacePlan, monthlySpend: number, recentEvents: Array<{ id: string, action: string, actor: string, occurredAt: Date }> } & ({ projects: Array<{ id: string, key: string, title: string }> } | { projects?: never }) | null };

export const WorkspaceCardFragmentDoc = `
    fragment WorkspaceCard on Workspace {
  id
  slug
  name
  plan
  monthlySpend
}
    `;
export const ListWorkspacesDocument = `
    query ListWorkspaces($first: Int = 20, $after: String) {
  workspaces(first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...WorkspaceCard
      }
    }
  }
}
    fragment WorkspaceCard on Workspace {
  id
  slug
  name
  plan
  monthlySpend
}`;
export const ApplyWorkspaceCreditDocument = `
    mutation ApplyWorkspaceCredit($target: CreditTargetInput!, $amount: Money!) {
  applyCredit(target: $target, amount: $amount) {
    id
    slug
    monthlySpend
  }
}
    `;
export const WatchWorkspaceEventsDocument = `
    subscription WatchWorkspaceEvents($workspaceId: ID!) {
  workspaceEvents(workspaceId: $workspaceId) {
    id
    action
    actor
    occurredAt
  }
}
    `;
export const LoadWorkspaceDocument = `
    query LoadWorkspace($id: ID!) {
  workspace(id: $id) {
    ...WorkspaceCard
    ... @defer(label: "projects") {
      projects {
        id
        key
        title
      }
    }
    recentEvents(limit: 5) @stream(initialCount: 2) {
      id
      action
      actor
      occurredAt
    }
  }
}
    fragment WorkspaceCard on Workspace {
  id
  slug
  name
  plan
  monthlySpend
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ListWorkspaces(variables?: ListWorkspacesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListWorkspacesQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListWorkspacesQuery>(ListWorkspacesDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListWorkspaces', 'query', variables);
    },
    ApplyWorkspaceCredit(variables: ApplyWorkspaceCreditMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ApplyWorkspaceCreditMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ApplyWorkspaceCreditMutation>(ApplyWorkspaceCreditDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ApplyWorkspaceCredit', 'mutation', variables);
    },
    WatchWorkspaceEvents(variables: WatchWorkspaceEventsSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchWorkspaceEventsSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchWorkspaceEventsSubscription>(WatchWorkspaceEventsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchWorkspaceEvents', 'subscription', variables);
    },
    LoadWorkspace(variables: LoadWorkspaceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LoadWorkspaceQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LoadWorkspaceQuery>(LoadWorkspaceDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LoadWorkspace', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;