import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FeedFilter =
  {   byAuthor: string | number; byTag?: never; }
  |  { byAuthor?: never;   byTag: string; };

export type FeedPriority =
  | 'HIGH'
  | 'NORMAL';

export type FeedBodyFragment = { body: string };

export type StreamFeedQueryVariables = Exact<{
  filter: FeedFilter;
}>;


export type StreamFeedQuery = { feed: Array<{ id: string, headline: string, priority: FeedPriority } & ({ body: string } | { body?: never })> };

export const FeedBodyFragmentDoc = gql`
    fragment FeedBody on FeedItem {
  body
}
    `;
export const StreamFeedDocument = gql`
    query StreamFeed($filter: FeedFilter!) {
  feed(filter: $filter) @stream(initialCount: 2, label: "feedItems") {
    id
    headline
    priority
    ...FeedBody @defer(label: "feedBody")
  }
}
    ${FeedBodyFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    StreamFeed(variables: StreamFeedQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StreamFeedQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<StreamFeedQuery>({ document: StreamFeedDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StreamFeed', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;