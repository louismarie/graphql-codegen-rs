import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    LoadOrganization(variables: LoadOrganizationQueryVariables, options?: C): Promise<ExecutionResult<LoadOrganizationQuery, E>> {
      return requester<LoadOrganizationQuery, LoadOrganizationQueryVariables>(LoadOrganizationDocument, variables, options) as Promise<ExecutionResult<LoadOrganizationQuery, E>>;
    },
    ListOrganizations(variables: ListOrganizationsQueryVariables, options?: C): Promise<ExecutionResult<ListOrganizationsQuery, E>> {
      return requester<ListOrganizationsQuery, ListOrganizationsQueryVariables>(ListOrganizationsDocument, variables, options) as Promise<ExecutionResult<ListOrganizationsQuery, E>>;
    },
    CreditOrg(variables: CreditOrgMutationVariables, options?: C): Promise<ExecutionResult<CreditOrgMutation, E>> {
      return requester<CreditOrgMutation, CreditOrgMutationVariables>(CreditOrgDocument, variables, options) as Promise<ExecutionResult<CreditOrgMutation, E>>;
    },
    WatchOrgAudit(variables: WatchOrgAuditSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchOrgAuditSubscription, E>> {
      return requester<WatchOrgAuditSubscription, WatchOrgAuditSubscriptionVariables>(WatchOrgAuditDocument, variables, options) as AsyncIterable<ExecutionResult<WatchOrgAuditSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;