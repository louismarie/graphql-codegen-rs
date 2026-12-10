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
    "fragment VideoTranscript on Video {\n  transcript\n}\n\nquery WatchVideo($lookup: MediaLookupInput!) {\n  video(lookup: $lookup) {\n    id\n    slug\n    quality\n    ...VideoTranscript @defer(label: \"transcript\")\n    chapters @stream(initialCount: 2, label: \"chapters\") {\n      index\n      title\n    }\n  }\n}": typeof types.VideoTranscriptFragmentDoc,
};
const documents: Documents = {
    "fragment VideoTranscript on Video {\n  transcript\n}\n\nquery WatchVideo($lookup: MediaLookupInput!) {\n  video(lookup: $lookup) {\n    id\n    slug\n    quality\n    ...VideoTranscript @defer(label: \"transcript\")\n    chapters @stream(initialCount: 2, label: \"chapters\") {\n      index\n      title\n    }\n  }\n}": types.VideoTranscriptFragmentDoc,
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
export function graphql(source: "fragment VideoTranscript on Video {\n  transcript\n}\n\nquery WatchVideo($lookup: MediaLookupInput!) {\n  video(lookup: $lookup) {\n    id\n    slug\n    quality\n    ...VideoTranscript @defer(label: \"transcript\")\n    chapters @stream(initialCount: 2, label: \"chapters\") {\n      index\n      title\n    }\n  }\n}"): (typeof documents)["fragment VideoTranscript on Video {\n  transcript\n}\n\nquery WatchVideo($lookup: MediaLookupInput!) {\n  video(lookup: $lookup) {\n    id\n    slug\n    quality\n    ...VideoTranscript @defer(label: \"transcript\")\n    chapters @stream(initialCount: 2, label: \"chapters\") {\n      index\n      title\n    }\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;