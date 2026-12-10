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
    "fragment PrincipalDetails on Principal {\n  id\n  name\n  ... on HumanUser {\n    email\n  }\n  ... on ServiceAccount {\n    clientId\n    rotatedAt\n  }\n}\n\nquery ListBindings($first: Int!, $after: String) {\n  bindings(first: $first, after: $after) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      cursor\n      node {\n        id\n        effect\n        principal {\n          ...PrincipalDetails\n        }\n      }\n    }\n  }\n}\n\nmutation RevokeBinding($id: ID!) {\n  revokeBinding(id: $id)\n}": typeof types.PrincipalDetailsFragmentDoc,
};
const documents: Documents = {
    "fragment PrincipalDetails on Principal {\n  id\n  name\n  ... on HumanUser {\n    email\n  }\n  ... on ServiceAccount {\n    clientId\n    rotatedAt\n  }\n}\n\nquery ListBindings($first: Int!, $after: String) {\n  bindings(first: $first, after: $after) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      cursor\n      node {\n        id\n        effect\n        principal {\n          ...PrincipalDetails\n        }\n      }\n    }\n  }\n}\n\nmutation RevokeBinding($id: ID!) {\n  revokeBinding(id: $id)\n}": types.PrincipalDetailsFragmentDoc,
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
export function graphql(source: "fragment PrincipalDetails on Principal {\n  id\n  name\n  ... on HumanUser {\n    email\n  }\n  ... on ServiceAccount {\n    clientId\n    rotatedAt\n  }\n}\n\nquery ListBindings($first: Int!, $after: String) {\n  bindings(first: $first, after: $after) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      cursor\n      node {\n        id\n        effect\n        principal {\n          ...PrincipalDetails\n        }\n      }\n    }\n  }\n}\n\nmutation RevokeBinding($id: ID!) {\n  revokeBinding(id: $id)\n}"): (typeof documents)["fragment PrincipalDetails on Principal {\n  id\n  name\n  ... on HumanUser {\n    email\n  }\n  ... on ServiceAccount {\n    clientId\n    rotatedAt\n  }\n}\n\nquery ListBindings($first: Int!, $after: String) {\n  bindings(first: $first, after: $after) {\n    pageInfo {\n      hasNextPage\n      endCursor\n    }\n    edges {\n      cursor\n      node {\n        id\n        effect\n        principal {\n          ...PrincipalDetails\n        }\n      }\n    }\n  }\n}\n\nmutation RevokeBinding($id: ID!) {\n  revokeBinding(id: $id)\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;