import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentRegion =
  | 'AP_SOUTH'
  | 'EU_CENTRAL'
  | 'US_EAST';

export type TenantLookup =
  {   byId: string | number; bySlug?: never; }
  |  { byId?: never;   bySlug: string; };

export type TenantCardFragment = { id: string, slug: string, region: DeploymentRegion, monthlyBudget: number, createdAt: Date };

export type UpdateTenantBudgetMutationVariables = Exact<{
  lookup: TenantLookup;
  monthlyBudget: number;
}>;


export type UpdateTenantBudgetMutation = { updateBudget: { id: string, slug: string, region: DeploymentRegion, monthlyBudget: number, createdAt: Date } };

export type WatchTenantSubscriptionVariables = Exact<{
  id: string | number;
}>;


export type WatchTenantSubscription = { tenantUpdated: { id: string, slug: string, region: DeploymentRegion, monthlyBudget: number, createdAt: Date } };

export type FindTenantQueryVariables = Exact<{
  lookup: TenantLookup;
}>;


export type FindTenantQuery = { tenant: { id: string, slug: string, region: DeploymentRegion, monthlyBudget: number, createdAt: Date } | null };

export type ListTenantsQueryVariables = Exact<{
  first: number;
  after?: string | null | undefined;
}>;


export type ListTenantsQuery = { tenants: { edges: Array<{ cursor: string, node:
        | ({ id: string, slug: string, region: DeploymentRegion, monthlyBudget: number, createdAt: Date } | { id?: never, slug?: never, region?: never, monthlyBudget?: never, createdAt?: never })
        | Record<PropertyKey, never>
       }>, pageInfo: { hasNextPage: boolean, endCursor: string | null } } };

export const TenantCardFragmentDoc = `
    fragment TenantCard on Tenant {
  id
  slug
  region
  monthlyBudget
  createdAt
}
    `;
export const UpdateTenantBudgetDocument = `
    mutation UpdateTenantBudget($lookup: TenantLookup!, $monthlyBudget: Money!) {
  updateBudget(lookup: $lookup, monthlyBudget: $monthlyBudget) {
    ...TenantCard
  }
}
    fragment TenantCard on Tenant {
  id
  slug
  region
  monthlyBudget
  createdAt
}`;
export const WatchTenantDocument = `
    subscription WatchTenant($id: ID!) {
  tenantUpdated(id: $id) {
    ...TenantCard
  }
}
    fragment TenantCard on Tenant {
  id
  slug
  region
  monthlyBudget
  createdAt
}`;
export const FindTenantDocument = `
    query FindTenant($lookup: TenantLookup!) {
  tenant(lookup: $lookup) {
    ...TenantCard
  }
}
    fragment TenantCard on Tenant {
  id
  slug
  region
  monthlyBudget
  createdAt
}`;
export const ListTenantsDocument = `
    query ListTenants($first: Int!, $after: String) {
  tenants(first: $first, after: $after) {
    edges @stream(initialCount: 5, label: "tenantEdges") {
      cursor
      node {
        ...TenantCard @defer(label: "tenantCard")
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}
    fragment TenantCard on Tenant {
  id
  slug
  region
  monthlyBudget
  createdAt
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    UpdateTenantBudget(variables: UpdateTenantBudgetMutationVariables, options?: C): Promise<ExecutionResult<UpdateTenantBudgetMutation, E>> {
      return requester<UpdateTenantBudgetMutation, UpdateTenantBudgetMutationVariables>(UpdateTenantBudgetDocument, variables, options) as Promise<ExecutionResult<UpdateTenantBudgetMutation, E>>;
    },
    WatchTenant(variables: WatchTenantSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchTenantSubscription, E>> {
      return requester<WatchTenantSubscription, WatchTenantSubscriptionVariables>(WatchTenantDocument, variables, options) as AsyncIterable<ExecutionResult<WatchTenantSubscription, E>>;
    },
    FindTenant(variables: FindTenantQueryVariables, options?: C): Promise<ExecutionResult<FindTenantQuery, E>> {
      return requester<FindTenantQuery, FindTenantQueryVariables>(FindTenantDocument, variables, options) as Promise<ExecutionResult<FindTenantQuery, E>>;
    },
    ListTenants(variables: ListTenantsQueryVariables, options?: C): Promise<ExecutionResult<ListTenantsQuery, E>> {
      return requester<ListTenantsQuery, ListTenantsQueryVariables>(ListTenantsDocument, variables, options) as Promise<ExecutionResult<ListTenantsQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;