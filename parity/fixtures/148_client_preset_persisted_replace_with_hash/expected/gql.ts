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
    "\n  fragment AuthorBadge on Author {\n    id\n    handle\n    avatarUrl\n  }\n": typeof types.AuthorBadgeFragmentDoc,
    "\n  fragment BookCard on Book {\n    id\n    title\n    pages\n    author {\n      ...AuthorBadge\n    }\n  }\n": typeof types.BookCardFragmentDoc,
    "\n  query SearchCatalog($q: String!) {\n    catalog(query: $q) {\n      __typename\n      ... on Author {\n        ...AuthorBadge\n      }\n      ... on Book {\n        ...BookCard\n      }\n    }\n  }\n": typeof types.SearchCatalogDocument,
    "\n  mutation RenameBook($id: ID!, $title: String!) {\n    renameBook(id: $id, title: $title) {\n      ...BookCard\n    }\n  }\n": typeof types.RenameBookDocument,
};
const documents: Documents = {
    "\n  fragment AuthorBadge on Author {\n    id\n    handle\n    avatarUrl\n  }\n": types.AuthorBadgeFragmentDoc,
    "\n  fragment BookCard on Book {\n    id\n    title\n    pages\n    author {\n      ...AuthorBadge\n    }\n  }\n": types.BookCardFragmentDoc,
    "\n  query SearchCatalog($q: String!) {\n    catalog(query: $q) {\n      __typename\n      ... on Author {\n        ...AuthorBadge\n      }\n      ... on Book {\n        ...BookCard\n      }\n    }\n  }\n": types.SearchCatalogDocument,
    "\n  mutation RenameBook($id: ID!, $title: String!) {\n    renameBook(id: $id, title: $title) {\n      ...BookCard\n    }\n  }\n": types.RenameBookDocument,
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
export function graphql(source: "\n  fragment AuthorBadge on Author {\n    id\n    handle\n    avatarUrl\n  }\n"): (typeof documents)["\n  fragment AuthorBadge on Author {\n    id\n    handle\n    avatarUrl\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment BookCard on Book {\n    id\n    title\n    pages\n    author {\n      ...AuthorBadge\n    }\n  }\n"): (typeof documents)["\n  fragment BookCard on Book {\n    id\n    title\n    pages\n    author {\n      ...AuthorBadge\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchCatalog($q: String!) {\n    catalog(query: $q) {\n      __typename\n      ... on Author {\n        ...AuthorBadge\n      }\n      ... on Book {\n        ...BookCard\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchCatalog($q: String!) {\n    catalog(query: $q) {\n      __typename\n      ... on Author {\n        ...AuthorBadge\n      }\n      ... on Book {\n        ...BookCard\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation RenameBook($id: ID!, $title: String!) {\n    renameBook(id: $id, title: $title) {\n      ...BookCard\n    }\n  }\n"): (typeof documents)["\n  mutation RenameBook($id: ID!, $title: String!) {\n    renameBook(id: $id, title: $title) {\n      ...BookCard\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;