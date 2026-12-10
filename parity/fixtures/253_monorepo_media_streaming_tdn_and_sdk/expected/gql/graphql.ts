/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type StreamQuality =
  | 'HD'
  | 'SD'
  | 'UHD';

type PlayableTile_Episode_Fragment = { __typename: 'Episode', id: string, title: string, season: number, number: number } & { ' $fragmentName'?: 'PlayableTile_Episode_Fragment' };

type PlayableTile_Movie_Fragment = { __typename: 'Movie', id: string, title: string, runtimeMin: number } & { ' $fragmentName'?: 'PlayableTile_Movie_Fragment' };

export type PlayableTileFragment =
  | PlayableTile_Episode_Fragment
  | PlayableTile_Movie_Fragment
;

export type BrowseCatalogQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type BrowseCatalogQuery = { catalog: Array<
    | { ' $fragmentRefs'?: { 'PlayableTile_Episode_Fragment': PlayableTile_Episode_Fragment } }
    | { ' $fragmentRefs'?: { 'PlayableTile_Movie_Fragment': PlayableTile_Movie_Fragment } }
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

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const PlayableTileFragmentDoc = new TypedDocumentString(`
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
    `, {"fragmentName":"PlayableTile"}) as unknown as TypedDocumentString<PlayableTileFragment, unknown>;
export const BrowseCatalogDocument = new TypedDocumentString(`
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
}`, {"hash":"sha256:9d12289b09934d2a723b136a96d8a3aae250d438d025e38228facec0b804efc0"}) as unknown as TypedDocumentString<BrowseCatalogQuery, BrowseCatalogQueryVariables>;
export const SyncProgressDocument = new TypedDocumentString(`
    mutation SyncProgress($assetId: ID!, $positionSec: Int!, $quality: StreamQuality = HD) {
  reportProgress(assetId: $assetId, positionSec: $positionSec, quality: $quality) {
    assetId
    positionSec
    quality
    at
  }
}
    `, {"hash":"sha256:0cc809a474db3c50c99e838a562715b6ee8537b5eb91abfe18d371c43e479aac"}) as unknown as TypedDocumentString<SyncProgressMutation, SyncProgressMutationVariables>;
export const OnPlaybackSyncedDocument = new TypedDocumentString(`
    subscription OnPlaybackSynced($profileId: ID!) {
  playbackSynced(profileId: $profileId) {
    assetId
    positionSec
    quality
    at
  }
}
    `, {"hash":"sha256:d97796022c2aeba9c09e28dbce99dd3a68591692b5df08e2b90fd6500c361723"}) as unknown as TypedDocumentString<OnPlaybackSyncedSubscription, OnPlaybackSyncedSubscriptionVariables>;