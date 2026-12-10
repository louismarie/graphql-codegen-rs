import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrgLookup =
  {   id: string | number; slug?: never; }
  |  { id?: never;   slug: string; };

export type OrgCardFragment = { id: string, slug: string, balance: number, createdAt: Date };

export type AuditLineFragment = { id: string, action: string, occurredAt: Date };

export type LoadOrganizationQueryVariables = Exact<{
  lookup: OrgLookup;
}>;


export type LoadOrganizationQuery = { organization: { id: string, slug: string, balance: number, createdAt: Date, auditTrail: Array<{ id: string, action: string, occurredAt: Date }> } | null };

export type ListOrganizationsQueryVariables = Exact<{
  first: number;
  after?: string | null | undefined;
}>;


export type ListOrganizationsQuery = { organizations: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, slug: string, balance: number, createdAt: Date } }> } };

export type CreditOrgMutationVariables = Exact<{
  id: string | number;
  amount: number;
}>;


export type CreditOrgMutation = { creditOrganization: { id: string, slug: string, balance: number, createdAt: Date } };

export type WatchOrgAuditSubscriptionVariables = Exact<{
  orgId: string | number;
}>;


export type WatchOrgAuditSubscription = { auditEventLogged: { id: string, action: string, occurredAt: Date } };

export const OrgCardFragmentDoc = `
    fragment OrgCard on Organization {
  id
  slug
  balance
  createdAt
}
    `;
export const AuditLineFragmentDoc = `
    fragment AuditLine on AuditEvent {
  id
  action
  occurredAt
}
    `;
export const LoadOrganizationDocument = `
    query LoadOrganization($lookup: OrgLookup!) {
  organization(lookup: $lookup) {
    ...OrgCard
    auditTrail @stream(initialCount: 3) {
      ...AuditLine
    }
  }
}
    fragment OrgCard on Organization {
  id
  slug
  balance
  createdAt
}
fragment AuditLine on AuditEvent {
  id
  action
  occurredAt
}`;
export const ListOrganizationsDocument = `
    query ListOrganizations($first: Int!, $after: String) {
  organizations(first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...OrgCard
      }
    }
  }
}
    fragment OrgCard on Organization {
  id
  slug
  balance
  createdAt
}`;
export const CreditOrgDocument = `
    mutation CreditOrg($id: ID!, $amount: Money!) {
  creditOrganization(id: $id, amount: $amount) {
    ...OrgCard
  }
}
    fragment OrgCard on Organization {
  id
  slug
  balance
  createdAt
}`;
export const WatchOrgAuditDocument = `
    subscription WatchOrgAudit($orgId: ID!) {
  auditEventLogged(orgId: $orgId) {
    ...AuditLine
  }
}
    fragment AuditLine on AuditEvent {
  id
  action
  occurredAt
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    LoadOrganization(variables: LoadOrganizationQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LoadOrganizationQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LoadOrganizationQuery>(LoadOrganizationDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LoadOrganization', 'query', variables);
    },
    ListOrganizations(variables: ListOrganizationsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListOrganizationsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListOrganizationsQuery>(ListOrganizationsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListOrganizations', 'query', variables);
    },
    CreditOrg(variables: CreditOrgMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: CreditOrgMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<CreditOrgMutation>(CreditOrgDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'CreditOrg', 'mutation', variables);
    },
    WatchOrgAudit(variables: WatchOrgAuditSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchOrgAuditSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchOrgAuditSubscription>(WatchOrgAuditDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchOrgAudit', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;