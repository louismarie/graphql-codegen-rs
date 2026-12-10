/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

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
    "\n  fragment ZShipping on Product {\n    shippingNotes\n  }\n": typeof types.ZShippingFragmentDoc,
    "\n  fragment ADescription on Product {\n    longDescription\n    priceCents\n  }\n": typeof types.ADescriptionFragmentDoc,
    "\n  query ProductPage($id: ID!, $enableDefer: Boolean!) {\n    product(id: $id) {\n      id\n      name\n      ...ZShipping @defer(if: $enableDefer, label: \"shipping\")\n      ...ADescription @defer(label: \"description\")\n      ... on Product @defer(label: \"inlinePrice\") {\n        priceCents\n      }\n      reviews @stream(initialCount: 3, label: \"reviewsStream\") {\n        id\n        rating\n        body\n      }\n    }\n  }\n": typeof types.ProductPageDocument,
};
const documents: Documents = {
    "\n  fragment ZShipping on Product {\n    shippingNotes\n  }\n": types.ZShippingFragmentDoc,
    "\n  fragment ADescription on Product {\n    longDescription\n    priceCents\n  }\n": types.ADescriptionFragmentDoc,
    "\n  query ProductPage($id: ID!, $enableDefer: Boolean!) {\n    product(id: $id) {\n      id\n      name\n      ...ZShipping @defer(if: $enableDefer, label: \"shipping\")\n      ...ADescription @defer(label: \"description\")\n      ... on Product @defer(label: \"inlinePrice\") {\n        priceCents\n      }\n      reviews @stream(initialCount: 3, label: \"reviewsStream\") {\n        id\n        rating\n        body\n      }\n    }\n  }\n": types.ProductPageDocument,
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
export function graphql(source: "\n  fragment ZShipping on Product {\n    shippingNotes\n  }\n"): (typeof documents)["\n  fragment ZShipping on Product {\n    shippingNotes\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ADescription on Product {\n    longDescription\n    priceCents\n  }\n"): (typeof documents)["\n  fragment ADescription on Product {\n    longDescription\n    priceCents\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductPage($id: ID!, $enableDefer: Boolean!) {\n    product(id: $id) {\n      id\n      name\n      ...ZShipping @defer(if: $enableDefer, label: \"shipping\")\n      ...ADescription @defer(label: \"description\")\n      ... on Product @defer(label: \"inlinePrice\") {\n        priceCents\n      }\n      reviews @stream(initialCount: 3, label: \"reviewsStream\") {\n        id\n        rating\n        body\n      }\n    }\n  }\n"): (typeof documents)["\n  query ProductPage($id: ID!, $enableDefer: Boolean!) {\n    product(id: $id) {\n      id\n      name\n      ...ZShipping @defer(if: $enableDefer, label: \"shipping\")\n      ...ADescription @defer(label: \"description\")\n      ... on Product @defer(label: \"inlinePrice\") {\n        priceCents\n      }\n      reviews @stream(initialCount: 3, label: \"reviewsStream\") {\n        id\n        rating\n        body\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;