import { GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type NodeId_Article_Fragment = { id: string };

type NodeId_Video_Fragment = { id: string };

export type NodeIdFragment =
  | NodeId_Article_Fragment
  | NodeId_Video_Fragment
;

export type ArticleMetaFragment = { title: string, publishedAt: string, id: string };

export type VideoMetaFragment = { title: string, durationSec: number, id: string };

type FeedItem_Article_Fragment = { __typename: 'Article', title: string, publishedAt: string, id: string };

type FeedItem_Video_Fragment = { __typename: 'Video', title: string, durationSec: number, id: string };

export type FeedItemFragment =
  | FeedItem_Article_Fragment
  | FeedItem_Video_Fragment
;

export type GetFeedQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type GetFeedQuery = { feed: Array<
    | { __typename: 'Article', title: string, publishedAt: string, id: string }
    | { __typename: 'Video', title: string, durationSec: number, id: string }
  > };

export const NodeIdFragmentDoc = gql`
    fragment NodeId on Node {
  id
}
    `;
export const ArticleMetaFragmentDoc = gql`
    fragment ArticleMeta on Article {
  ...NodeId
  title
  publishedAt
}
    ${NodeIdFragmentDoc}`;
export const VideoMetaFragmentDoc = gql`
    fragment VideoMeta on Video {
  ...NodeId
  title
  durationSec
}
    ${NodeIdFragmentDoc}`;
export const FeedItemFragmentDoc = gql`
    fragment FeedItem on FeedEntry {
  __typename
  ...ArticleMeta
  ...VideoMeta
}
    ${ArticleMetaFragmentDoc}
${VideoMetaFragmentDoc}`;
export const GetFeedDocument = gql`
    query GetFeed($limit: Int = 10) {
  feed(limit: $limit) {
    ...FeedItem
  }
}
    ${FeedItemFragmentDoc}
${ArticleMetaFragmentDoc}
${NodeIdFragmentDoc}
${VideoMetaFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetFeed(variables?: GetFeedQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetFeedQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetFeedQuery>({ document: GetFeedDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetFeed', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;