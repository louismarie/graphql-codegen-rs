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
    "fragment CursorPageInfo on PageInfo {\n  hasNextPage\n  hasPreviousPage\n  startCursor\n  endCursor\n}": typeof types.CursorPageInfoFragmentDoc,
    "fragment ReleaseEdgeCard on ReleaseEdge {\n  cursor\n  node {\n    id\n    tagName\n    notes\n    publishedAt\n  }\n}": typeof types.ReleaseEdgeCardFragmentDoc,
    "\n  query SearchRepositories($first: Int = 20, $after: String, $query: String) {\n    repositories(first: $first, after: $after, query: $query) {\n      totalCount\n      pageInfo {\n        ...CursorPageInfo\n      }\n      edges {\n        cursor\n        node {\n          id\n          nameWithOwner\n          stars\n          updatedAt\n          releases(first: 5) {\n            totalCount\n            edges {\n              ...ReleaseEdgeCard\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.SearchRepositoriesDocument,
};
const documents: Documents = {
    "fragment CursorPageInfo on PageInfo {\n  hasNextPage\n  hasPreviousPage\n  startCursor\n  endCursor\n}": types.CursorPageInfoFragmentDoc,
    "fragment ReleaseEdgeCard on ReleaseEdge {\n  cursor\n  node {\n    id\n    tagName\n    notes\n    publishedAt\n  }\n}": types.ReleaseEdgeCardFragmentDoc,
    "\n  query SearchRepositories($first: Int = 20, $after: String, $query: String) {\n    repositories(first: $first, after: $after, query: $query) {\n      totalCount\n      pageInfo {\n        ...CursorPageInfo\n      }\n      edges {\n        cursor\n        node {\n          id\n          nameWithOwner\n          stars\n          updatedAt\n          releases(first: 5) {\n            totalCount\n            edges {\n              ...ReleaseEdgeCard\n            }\n          }\n        }\n      }\n    }\n  }\n": types.SearchRepositoriesDocument,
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
export function graphql(source: "fragment CursorPageInfo on PageInfo {\n  hasNextPage\n  hasPreviousPage\n  startCursor\n  endCursor\n}"): (typeof documents)["fragment CursorPageInfo on PageInfo {\n  hasNextPage\n  hasPreviousPage\n  startCursor\n  endCursor\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment ReleaseEdgeCard on ReleaseEdge {\n  cursor\n  node {\n    id\n    tagName\n    notes\n    publishedAt\n  }\n}"): (typeof documents)["fragment ReleaseEdgeCard on ReleaseEdge {\n  cursor\n  node {\n    id\n    tagName\n    notes\n    publishedAt\n  }\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchRepositories($first: Int = 20, $after: String, $query: String) {\n    repositories(first: $first, after: $after, query: $query) {\n      totalCount\n      pageInfo {\n        ...CursorPageInfo\n      }\n      edges {\n        cursor\n        node {\n          id\n          nameWithOwner\n          stars\n          updatedAt\n          releases(first: 5) {\n            totalCount\n            edges {\n              ...ReleaseEdgeCard\n            }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query SearchRepositories($first: Int = 20, $after: String, $query: String) {\n    repositories(first: $first, after: $after, query: $query) {\n      totalCount\n      pageInfo {\n        ...CursorPageInfo\n      }\n      edges {\n        cursor\n        node {\n          id\n          nameWithOwner\n          stars\n          updatedAt\n          releases(first: 5) {\n            totalCount\n            edges {\n              ...ReleaseEdgeCard\n            }\n          }\n        }\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;