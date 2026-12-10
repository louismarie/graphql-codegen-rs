/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment MediaTile on Media {\n    id\n    title\n    streamUrl\n    matchScore\n    watchCount\n  }\n": typeof types.MediaTileFragmentDoc,
    "\n  query GetMediaItem($id: ID!) {\n    media(id: $id) {\n      ...MediaTile\n      ... on Film { runtimeMinutes }\n      ... on Series { seasons }\n    }\n  }\n": typeof types.GetMediaItemDocument,
    "\n  query LoadWatchlist($id: ID!) {\n    viewer(id: $id) {\n      id\n      username\n      watchlist { ...MediaTile }\n    }\n  }\n": typeof types.LoadWatchlistDocument,
};
const documents: Documents = {
    "\n  fragment MediaTile on Media {\n    id\n    title\n    streamUrl\n    matchScore\n    watchCount\n  }\n": types.MediaTileFragmentDoc,
    "\n  query GetMediaItem($id: ID!) {\n    media(id: $id) {\n      ...MediaTile\n      ... on Film { runtimeMinutes }\n      ... on Series { seasons }\n    }\n  }\n": types.GetMediaItemDocument,
    "\n  query LoadWatchlist($id: ID!) {\n    viewer(id: $id) {\n      id\n      username\n      watchlist { ...MediaTile }\n    }\n  }\n": types.LoadWatchlistDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment MediaTile on Media {\n    id\n    title\n    streamUrl\n    matchScore\n    watchCount\n  }\n"): (typeof documents)["\n  fragment MediaTile on Media {\n    id\n    title\n    streamUrl\n    matchScore\n    watchCount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMediaItem($id: ID!) {\n    media(id: $id) {\n      ...MediaTile\n      ... on Film { runtimeMinutes }\n      ... on Series { seasons }\n    }\n  }\n"): (typeof documents)["\n  query GetMediaItem($id: ID!) {\n    media(id: $id) {\n      ...MediaTile\n      ... on Film { runtimeMinutes }\n      ... on Series { seasons }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LoadWatchlist($id: ID!) {\n    viewer(id: $id) {\n      id\n      username\n      watchlist { ...MediaTile }\n    }\n  }\n"): (typeof documents)["\n  query LoadWatchlist($id: ID!) {\n    viewer(id: $id) {\n      id\n      username\n      watchlist { ...MediaTile }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;