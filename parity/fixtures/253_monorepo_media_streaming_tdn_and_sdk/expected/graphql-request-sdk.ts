import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError, print } from 'graphql'
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export const PlayableTileFragmentDoc = gql`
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
export const BrowseCatalogDocument = gql`
    query BrowseCatalog($limit: Int = 20) {
  catalog(limit: $limit) {
    ...PlayableTile
  }
}
    ${PlayableTileFragmentDoc}`;
export const SyncProgressDocument = gql`
    mutation SyncProgress($assetId: ID!, $positionSec: Int!, $quality: StreamQuality = HD) {
  reportProgress(assetId: $assetId, positionSec: $positionSec, quality: $quality) {
    assetId
    positionSec
    quality
    at
  }
}
    `;
export const OnPlaybackSyncedDocument = gql`
    subscription OnPlaybackSynced($profileId: ID!) {
  playbackSynced(profileId: $profileId) {
    assetId
    positionSec
    quality
    at
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();
const BrowseCatalogDocumentString = print(BrowseCatalogDocument);
const SyncProgressDocumentString = print(SyncProgressDocument);
const OnPlaybackSyncedDocumentString = print(OnPlaybackSyncedDocument);
export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    BrowseCatalog(variables?: BrowseCatalogQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: BrowseCatalogQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<BrowseCatalogQuery>(BrowseCatalogDocumentString, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'BrowseCatalog', 'query', variables);
    },
    SyncProgress(variables: SyncProgressMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: SyncProgressMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<SyncProgressMutation>(SyncProgressDocumentString, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'SyncProgress', 'mutation', variables);
    },
    OnPlaybackSynced(variables: OnPlaybackSyncedSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: OnPlaybackSyncedSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<OnPlaybackSyncedSubscription>(OnPlaybackSyncedDocumentString, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'OnPlaybackSynced', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;