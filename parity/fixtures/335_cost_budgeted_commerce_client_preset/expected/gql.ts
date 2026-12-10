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
    "\n  fragment ProductSummary on Product {\n    id\n    sku\n    name\n    price\n    currency\n  }\n": typeof types.ProductSummaryFragmentDoc,
    "\n  query ListCatalogProducts($first: Int, $filter: CatalogFilterInput) {\n    products(first: $first, filter: $filter) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ProductSummary\n          reviews(limit: 5) { id rating body createdAt }\n        }\n      }\n    }\n  }\n": typeof types.ListCatalogProductsDocument,
    "\n  query SearchCatalogHits($term: String!, $limit: Int = 10) {\n    searchCatalog(term: $term, limit: $limit) {\n      __typename\n      ... on Product { id sku name price }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort events(limit: 3) { id rating } }\n    }\n  }\n": typeof types.SearchCatalogHitsDocument,
};
const documents: Documents = {
    "\n  fragment ProductSummary on Product {\n    id\n    sku\n    name\n    price\n    currency\n  }\n": types.ProductSummaryFragmentDoc,
    "\n  query ListCatalogProducts($first: Int, $filter: CatalogFilterInput) {\n    products(first: $first, filter: $filter) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ProductSummary\n          reviews(limit: 5) { id rating body createdAt }\n        }\n      }\n    }\n  }\n": types.ListCatalogProductsDocument,
    "\n  query SearchCatalogHits($term: String!, $limit: Int = 10) {\n    searchCatalog(term: $term, limit: $limit) {\n      __typename\n      ... on Product { id sku name price }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort events(limit: 3) { id rating } }\n    }\n  }\n": types.SearchCatalogHitsDocument,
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
export function graphql(source: "\n  fragment ProductSummary on Product {\n    id\n    sku\n    name\n    price\n    currency\n  }\n"): (typeof documents)["\n  fragment ProductSummary on Product {\n    id\n    sku\n    name\n    price\n    currency\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListCatalogProducts($first: Int, $filter: CatalogFilterInput) {\n    products(first: $first, filter: $filter) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ProductSummary\n          reviews(limit: 5) { id rating body createdAt }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListCatalogProducts($first: Int, $filter: CatalogFilterInput) {\n    products(first: $first, filter: $filter) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ProductSummary\n          reviews(limit: 5) { id rating body createdAt }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query SearchCatalogHits($term: String!, $limit: Int = 10) {\n    searchCatalog(term: $term, limit: $limit) {\n      __typename\n      ... on Product { id sku name price }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort events(limit: 3) { id rating } }\n    }\n  }\n"): (typeof documents)["\n  query SearchCatalogHits($term: String!, $limit: Int = 10) {\n    searchCatalog(term: $term, limit: $limit) {\n      __typename\n      ... on Product { id sku name price }\n      ... on BundleHit { id bundleCode discountPct }\n      ... on DeepAnalyticsHit { id cohort events(limit: 3) { id rating } }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;