import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type StreamQuality =
  | 'HD'
  | 'SD'
  | 'UHD';

type PlayableTile_Episode_Fragment = { __typename: 'Episode', id: string, title: string, season: number, number: number };

type PlayableTile_Movie_Fragment = { __typename: 'Movie', id: string, title: string, runtimeMin: number };

export type PlayableTileFragment =
  | PlayableTile_Episode_Fragment
  | PlayableTile_Movie_Fragment
;

export type BrowseCatalogQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type BrowseCatalogQuery = { catalog: Array<
    | { __typename: 'Episode', id: string, title: string, season: number, number: number }
    | { __typename: 'Movie', id: string, title: string, runtimeMin: number }
  > };

export type SyncProgressMutationVariables = Exact<{
  assetId: string | number;
  positionSec: number;
  quality?: StreamQuality | null | undefined;
}>;


export type SyncProgressMutation = { reportProgress: { assetId: string, positionSec: number, quality: StreamQuality, at: string } };

export type OnPlaybackSyncedSubscriptionVariables = Exact<{
  profileId: string | number;
}>;


export type OnPlaybackSyncedSubscription = { playbackSynced: { assetId: string, positionSec: number, quality: StreamQuality, at: string } };

export const PlayableTileFragmentDoc = `
    fragment PlayableTile on Playable {
  __typename
  ... on Movie {
    id
    title
    runtimeMin
  }
  ... on Episode {
    id
    title
    season
    number
  }
}
    `;
export const BrowseCatalogDocument = `
    query BrowseCatalog($limit: Int = 20) {
  catalog(limit: $limit) {
    ...PlayableTile
  }
}
    fragment PlayableTile on Playable {
  __typename
  ... on Movie {
    id
    title
    runtimeMin
  }
  ... on Episode {
    id
    title
    season
    number
  }
}`;
export const SyncProgressDocument = `
    mutation SyncProgress($assetId: ID!, $positionSec: Int!, $quality: StreamQuality = HD) {
  reportProgress(assetId: $assetId, positionSec: $positionSec, quality: $quality) {
    assetId
    positionSec
    quality
    at
  }
}
    `;
export const OnPlaybackSyncedDocument = `
    subscription OnPlaybackSynced($profileId: ID!) {
  playbackSynced(profileId: $profileId) {
    assetId
    positionSec
    quality
    at
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    BrowseCatalog(variables?: BrowseCatalogQueryVariables, options?: C): Promise<ExecutionResult<BrowseCatalogQuery, E>> {
      return requester<BrowseCatalogQuery, BrowseCatalogQueryVariables>(BrowseCatalogDocument, variables, options) as Promise<ExecutionResult<BrowseCatalogQuery, E>>;
    },
    SyncProgress(variables: SyncProgressMutationVariables, options?: C): Promise<ExecutionResult<SyncProgressMutation, E>> {
      return requester<SyncProgressMutation, SyncProgressMutationVariables>(SyncProgressDocument, variables, options) as Promise<ExecutionResult<SyncProgressMutation, E>>;
    },
    OnPlaybackSynced(variables: OnPlaybackSyncedSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<OnPlaybackSyncedSubscription, E>> {
      return requester<OnPlaybackSyncedSubscription, OnPlaybackSyncedSubscriptionVariables>(OnPlaybackSyncedDocument, variables, options) as AsyncIterable<ExecutionResult<OnPlaybackSyncedSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;