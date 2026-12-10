/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type MediaTile_Film_Fragment = { id: string, title: string, streamUrl: string, matchScore: number, watchCount: number } & { ' $fragmentName'?: 'MediaTile_Film_Fragment' };

type MediaTile_Series_Fragment = { id: string, title: string, streamUrl: string, matchScore: number, watchCount: number } & { ' $fragmentName'?: 'MediaTile_Series_Fragment' };

export type MediaTileFragment =
  | MediaTile_Film_Fragment
  | MediaTile_Series_Fragment
;

export type GetMediaItemQueryVariables = Exact<{
  id: string | number;
}>;


export type GetMediaItemQuery = { media:
    | (
      { runtimeMinutes: number }
      & { ' $fragmentRefs'?: { 'MediaTile_Film_Fragment': MediaTile_Film_Fragment } }
    )
    | (
      { seasons: number }
      & { ' $fragmentRefs'?: { 'MediaTile_Series_Fragment': MediaTile_Series_Fragment } }
    )
   | null };

export type LoadWatchlistQueryVariables = Exact<{
  id: string | number;
}>;


export type LoadWatchlistQuery = { viewer: { id: string, username: string, watchlist: Array<
      | { ' $fragmentRefs'?: { 'MediaTile_Film_Fragment': MediaTile_Film_Fragment } }
      | { ' $fragmentRefs'?: { 'MediaTile_Series_Fragment': MediaTile_Series_Fragment } }
    > } | null };

export const MediaTileFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MediaTile"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Media"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"streamUrl"}},{"kind":"Field","name":{"kind":"Name","value":"matchScore"}},{"kind":"Field","name":{"kind":"Name","value":"watchCount"}}]}}]} as unknown as DocumentNode<MediaTileFragment, unknown>;
export const GetMediaItemDocument = {"__meta__":{"hash":"sha256:96e79ec5b9f213244c9a190870d3c4ebde69709907afaab69b21cbaf3aaaa3c6"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMediaItem"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"media"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MediaTile"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Film"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"runtimeMinutes"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Series"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"seasons"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MediaTile"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Media"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"streamUrl"}},{"kind":"Field","name":{"kind":"Name","value":"matchScore"}},{"kind":"Field","name":{"kind":"Name","value":"watchCount"}}]}}]} as unknown as DocumentNode<GetMediaItemQuery, GetMediaItemQueryVariables>;
export const LoadWatchlistDocument = {"__meta__":{"hash":"sha256:91647604006a43d24d182dd85d3701275729b006f38889cade7b8b200ddc8b16"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"LoadWatchlist"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"viewer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"username"}},{"kind":"Field","name":{"kind":"Name","value":"watchlist"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MediaTile"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MediaTile"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Media"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"streamUrl"}},{"kind":"Field","name":{"kind":"Name","value":"matchScore"}},{"kind":"Field","name":{"kind":"Name","value":"watchCount"}}]}}]} as unknown as DocumentNode<LoadWatchlistQuery, LoadWatchlistQueryVariables>;