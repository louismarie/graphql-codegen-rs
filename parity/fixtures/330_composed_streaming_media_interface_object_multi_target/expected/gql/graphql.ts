/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type MediaPlayback_Film_Fragment = { id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number } & { ' $fragmentName'?: 'MediaPlayback_Film_Fragment' };

type MediaPlayback_Series_Fragment = { id: string, title: string, streamUrl: string, hdr10Supported: boolean, matchScore: number, watchCount: number } & { ' $fragmentName'?: 'MediaPlayback_Series_Fragment' };

export type MediaPlaybackFragment =
  | MediaPlayback_Film_Fragment
  | MediaPlayback_Series_Fragment
;

export type WatchCatalogQueryVariables = Exact<{
  limit?: number | null | undefined;
}>;


export type WatchCatalogQuery = { featuredCatalog: Array<
    | (
      { runtimeMinutes: number }
      & { ' $fragmentRefs'?: { 'MediaPlayback_Film_Fragment': MediaPlayback_Film_Fragment } }
    )
    | (
      { seasons: number }
      & { ' $fragmentRefs'?: { 'MediaPlayback_Series_Fragment': MediaPlayback_Series_Fragment } }
    )
  > };

export type ViewerWatchlistQueryVariables = Exact<{
  id: string | number;
}>;


export type ViewerWatchlistQuery = { viewer: { id: string, username: string, watchlist: Array<
      | { ' $fragmentRefs'?: { 'MediaPlayback_Film_Fragment': MediaPlayback_Film_Fragment } }
      | { ' $fragmentRefs'?: { 'MediaPlayback_Series_Fragment': MediaPlayback_Series_Fragment } }
    > } | null };

export const MediaPlaybackFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MediaPlayback"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Media"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"streamUrl"}},{"kind":"Field","name":{"kind":"Name","value":"hdr10Supported"}},{"kind":"Field","name":{"kind":"Name","value":"matchScore"}},{"kind":"Field","name":{"kind":"Name","value":"watchCount"}}]}}]} as unknown as DocumentNode<MediaPlaybackFragment, unknown>;
export const WatchCatalogDocument = {"__meta__":{"hash":"sha256:d06e16311ff67bfa2cec212857f52c30d4a2da40a3f1e1a3fdf82608a8f4d1aa"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"WatchCatalog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"5"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"featuredCatalog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MediaPlayback"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Film"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"runtimeMinutes"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Series"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seasons"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MediaPlayback"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Media"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"streamUrl"}},{"kind":"Field","name":{"kind":"Name","value":"hdr10Supported"}},{"kind":"Field","name":{"kind":"Name","value":"matchScore"}},{"kind":"Field","name":{"kind":"Name","value":"watchCount"}}]}}]} as unknown as DocumentNode<WatchCatalogQuery, WatchCatalogQueryVariables>;
export const ViewerWatchlistDocument = {"__meta__":{"hash":"sha256:4a939a2929c20fc6539dec11fb5f80ef9cba40765fe2292850c4b50996dfd80e"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ViewerWatchlist"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"watchlist"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MediaPlayback"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MediaPlayback"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Media"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"streamUrl"}},{"kind":"Field","name":{"kind":"Name","value":"hdr10Supported"}},{"kind":"Field","name":{"kind":"Name","value":"matchScore"}},{"kind":"Field","name":{"kind":"Name","value":"watchCount"}}]}}]} as unknown as DocumentNode<ViewerWatchlistQuery, ViewerWatchlistQueryVariables>;