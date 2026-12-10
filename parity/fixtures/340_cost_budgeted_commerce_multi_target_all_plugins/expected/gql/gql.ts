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
    "\n  query SearchCostCatalog($term: String!) {\n    searchCatalog(term: $term, limit: 8) {\n      __typename\n      ... on Product { ...ProdCard }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort }\n    }\n  }\n": typeof types.SearchCostCatalogDocument,
    "fragment ProdCard on Product { id sku name price currency }": typeof types.ProdCardFragmentDoc,
    "\n  query ListCostProducts($first: Int = 10) {\n    products(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...ProdCard reviews(limit: 5) { id rating createdAt } } }\n    }\n  }\n": typeof types.ListCostProductsDocument,
    "\n  mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {\n    placeQuickOrder(productId: $productId, payment: $payment) { ...ProdCard }\n  }\n": typeof types.PlaceCostOrderDocument,
    "subscription WatchCostPrice($sku: String!) {\n  productPriceChanged(sku: $sku) {\n    id\n    sku\n    price\n  }\n}": typeof types.WatchCostPriceDocument,
};
const documents: Documents = {
    "\n  query SearchCostCatalog($term: String!) {\n    searchCatalog(term: $term, limit: 8) {\n      __typename\n      ... on Product { ...ProdCard }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort }\n    }\n  }\n": types.SearchCostCatalogDocument,
    "fragment ProdCard on Product { id sku name price currency }": types.ProdCardFragmentDoc,
    "\n  query ListCostProducts($first: Int = 10) {\n    products(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...ProdCard reviews(limit: 5) { id rating createdAt } } }\n    }\n  }\n": types.ListCostProductsDocument,
    "\n  mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {\n    placeQuickOrder(productId: $productId, payment: $payment) { ...ProdCard }\n  }\n": types.PlaceCostOrderDocument,
    "subscription WatchCostPrice($sku: String!) {\n  productPriceChanged(sku: $sku) {\n    id\n    sku\n    price\n  }\n}": types.WatchCostPriceDocument,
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
export function graphql(source: "\n  query SearchCostCatalog($term: String!) {\n    searchCatalog(term: $term, limit: 8) {\n      __typename\n      ... on Product { ...ProdCard }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort }\n    }\n  }\n"): (typeof documents)["\n  query SearchCostCatalog($term: String!) {\n    searchCatalog(term: $term, limit: 8) {\n      __typename\n      ... on Product { ...ProdCard }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment ProdCard on Product { id sku name price currency }"): (typeof documents)["fragment ProdCard on Product { id sku name price currency }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListCostProducts($first: Int = 10) {\n    products(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...ProdCard reviews(limit: 5) { id rating createdAt } } }\n    }\n  }\n"): (typeof documents)["\n  query ListCostProducts($first: Int = 10) {\n    products(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges { cursor node { ...ProdCard reviews(limit: 5) { id rating createdAt } } }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {\n    placeQuickOrder(productId: $productId, payment: $payment) { ...ProdCard }\n  }\n"): (typeof documents)["\n  mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {\n    placeQuickOrder(productId: $productId, payment: $payment) { ...ProdCard }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchCostPrice($sku: String!) {\n  productPriceChanged(sku: $sku) {\n    id\n    sku\n    price\n  }\n}"): (typeof documents)["subscription WatchCostPrice($sku: String!) {\n  productPriceChanged(sku: $sku) {\n    id\n    sku\n    price\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;