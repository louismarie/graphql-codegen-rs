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
    "\n  query CustomerOverview($id: ID!) {\n    customer(id: $id) {\n      id\n      email\n      displayName\n      tier\n      defaultAddress { city countryCode }\n    }\n  }\n": typeof types.CustomerOverviewDocument,
    "\n  fragment ProductCard on Product {\n    sku\n    title\n    listPrice\n    shippingFee\n    inStock\n    averageRating\n  }\n": typeof types.ProductCardFragmentDoc,
    "\n  query GetProductPage($sku: String!) {\n    product(sku: $sku) {\n      ...ProductCard\n      warehouse { code region }\n      reviews { id rating body author { id displayName } }\n    }\n  }\n": typeof types.GetProductPageDocument,
    "mutation ReserveInventory($input: ReserveStockInput!) {\n  reserveStock(input: $input) {\n    sku\n    inStock\n    availableQty\n  }\n}": typeof types.ReserveInventoryDocument,
};
const documents: Documents = {
    "\n  query CustomerOverview($id: ID!) {\n    customer(id: $id) {\n      id\n      email\n      displayName\n      tier\n      defaultAddress { city countryCode }\n    }\n  }\n": types.CustomerOverviewDocument,
    "\n  fragment ProductCard on Product {\n    sku\n    title\n    listPrice\n    shippingFee\n    inStock\n    averageRating\n  }\n": types.ProductCardFragmentDoc,
    "\n  query GetProductPage($sku: String!) {\n    product(sku: $sku) {\n      ...ProductCard\n      warehouse { code region }\n      reviews { id rating body author { id displayName } }\n    }\n  }\n": types.GetProductPageDocument,
    "mutation ReserveInventory($input: ReserveStockInput!) {\n  reserveStock(input: $input) {\n    sku\n    inStock\n    availableQty\n  }\n}": types.ReserveInventoryDocument,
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
export function graphql(source: "\n  query CustomerOverview($id: ID!) {\n    customer(id: $id) {\n      id\n      email\n      displayName\n      tier\n      defaultAddress { city countryCode }\n    }\n  }\n"): (typeof documents)["\n  query CustomerOverview($id: ID!) {\n    customer(id: $id) {\n      id\n      email\n      displayName\n      tier\n      defaultAddress { city countryCode }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment ProductCard on Product {\n    sku\n    title\n    listPrice\n    shippingFee\n    inStock\n    averageRating\n  }\n"): (typeof documents)["\n  fragment ProductCard on Product {\n    sku\n    title\n    listPrice\n    shippingFee\n    inStock\n    averageRating\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetProductPage($sku: String!) {\n    product(sku: $sku) {\n      ...ProductCard\n      warehouse { code region }\n      reviews { id rating body author { id displayName } }\n    }\n  }\n"): (typeof documents)["\n  query GetProductPage($sku: String!) {\n    product(sku: $sku) {\n      ...ProductCard\n      warehouse { code region }\n      reviews { id rating body author { id displayName } }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "mutation ReserveInventory($input: ReserveStockInput!) {\n  reserveStock(input: $input) {\n    sku\n    inStock\n    availableQty\n  }\n}"): (typeof documents)["mutation ReserveInventory($input: ReserveStockInput!) {\n  reserveStock(input: $input) {\n    sku\n    inStock\n    availableQty\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;