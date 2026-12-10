import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    UpdateTenantBudget(variables: UpdateTenantBudgetMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: UpdateTenantBudgetMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<UpdateTenantBudgetMutation>(UpdateTenantBudgetDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'UpdateTenantBudget', 'mutation', variables);
    },
    WatchTenant(variables: WatchTenantSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchTenantSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchTenantSubscription>(WatchTenantDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchTenant', 'subscription', variables);
    },
    FindTenant(variables: FindTenantQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: FindTenantQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<FindTenantQuery>(FindTenantDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'FindTenant', 'query', variables);
    },
    ListTenants(variables: ListTenantsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListTenantsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListTenantsQuery>(ListTenantsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListTenants', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;