import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type MediaPlayback_Film_Fragment = { id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number };

type MediaPlayback_Series_Fragment = { id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number };

export type MediaPlaybackFragment =
  | MediaPlayback_Film_Fragment
  | MediaPlayback_Series_Fragment
;

export type WatchCatalogQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type WatchCatalogQuery = { featuredCatalog: Array<
    | { runtimeMinutes: number, id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number }
    | { seasons: number, id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number }
  > };

export type ViewerWatchlistQueryVariables = Exact<{
  id: string | number;
}>;


export type ViewerWatchlistQuery = { viewer: { id: string, username: string, watchlist: Array<{ id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number }> } | null };

export const MediaPlaybackFragmentDoc = `
    fragment MediaPlayback on Media {
  id
  title
  streamUrl
  hdr10Supported
  matchScore
  watchCount
}
    `;
export const WatchCatalogDocument = `
    query WatchCatalog($limit: Int = 5) {
  featuredCatalog(limit: $limit) {
    ...MediaPlayback
    ... on Film {
      runtimeMinutes
    }
    ... on Series {
      seasons
    }
  }
}
    fragment MediaPlayback on Media {
  id
  title
  streamUrl
  hdr10Supported
  matchScore
  watchCount
}`;
export const ViewerWatchlistDocument = `
    query ViewerWatchlist($id: ID!) {
  viewer(id: $id) {
    id
    username
    watchlist {
      ...MediaPlayback
    }
  }
}
    fragment MediaPlayback on Media {
  id
  title
  streamUrl
  hdr10Supported
  matchScore
  watchCount
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    WatchCatalog(variables?: WatchCatalogQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchCatalogQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchCatalogQuery>(WatchCatalogDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchCatalog', 'query', variables);
    },
    ViewerWatchlist(variables: ViewerWatchlistQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ViewerWatchlistQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ViewerWatchlistQuery>(ViewerWatchlistDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ViewerWatchlist', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;