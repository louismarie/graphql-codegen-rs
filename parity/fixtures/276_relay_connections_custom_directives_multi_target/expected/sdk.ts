import type { DocumentNode } from 'graphql';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AuditPageInfoFragment = { hasNextPage: boolean, endCursor: string | null };

export type AuditEventNodeFragment = { id: string, seq: bigint, occurredAt: Date, action: string };

export type ListAuditEventsQueryVariables = Exact<{
  first: number;
  after?: string | null | undefined;
  since?: string | null | undefined;
}>;


export type ListAuditEventsQuery = { auditEvents: { edges: Array<{ cursor: string, node: { id: string, seq: bigint, occurredAt: Date, action: string } }>, pageInfo: { hasNextPage: boolean, endCursor: string | null } } };

export const AuditPageInfoFragmentDoc = gql`
    fragment AuditPageInfo on PageInfo {
  hasNextPage
  endCursor
}
    `;
export const AuditEventNodeFragmentDoc = gql`
    fragment AuditEventNode on AuditEvent {
  id
  seq
  occurredAt
  action
}
    `;
export const ListAuditEventsDocument = gql`
    query ListAuditEvents($first: Int!, $after: String, $since: DateTime) {
  auditEvents(first: $first, after: $after, since: $since) @connection(key: "AuditLog_events") {
    edges {
      cursor
      node {
        ...AuditEventNode
      }
    }
    pageInfo {
      ...AuditPageInfo
    }
  }
}
    ${AuditEventNodeFragmentDoc}
${AuditPageInfoFragmentDoc}`;
export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    ListAuditEvents(variables: ListAuditEventsQueryVariables, options?: C): Promise<ListAuditEventsQuery> {
      return requester<ListAuditEventsQuery, ListAuditEventsQueryVariables>(ListAuditEventsDocument, variables, options) as Promise<ListAuditEventsQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;