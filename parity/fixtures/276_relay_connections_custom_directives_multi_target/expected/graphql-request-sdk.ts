import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ListAuditEvents(variables: ListAuditEventsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListAuditEventsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListAuditEventsQuery>({ document: ListAuditEventsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ListAuditEvents', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;