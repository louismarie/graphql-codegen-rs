import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    WatchCatalog(variables?: WatchCatalogQueryVariables, options?: C): Promise<ExecutionResult<WatchCatalogQuery, E>> {
      return requester<WatchCatalogQuery, WatchCatalogQueryVariables>(WatchCatalogDocument, variables, options) as Promise<ExecutionResult<WatchCatalogQuery, E>>;
    },
    ViewerWatchlist(variables: ViewerWatchlistQueryVariables, options?: C): Promise<ExecutionResult<ViewerWatchlistQuery, E>> {
      return requester<ViewerWatchlistQuery, ViewerWatchlistQueryVariables>(ViewerWatchlistDocument, variables, options) as Promise<ExecutionResult<ViewerWatchlistQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;