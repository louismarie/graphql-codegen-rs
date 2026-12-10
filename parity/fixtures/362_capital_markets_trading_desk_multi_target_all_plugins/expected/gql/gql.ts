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
    "\n  mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {\n    submitOrder(symbol: $symbol, side: $side, quantity: $quantity, pricing: $pricing) { ...FillSummary }\n  }\n": typeof types.SubmitDeskOrderDocument,
    "fragment FillSummary on TradeFill { id symbol side quantity fillPrice executedAt }": typeof types.FillSummaryFragmentDoc,
    "\n  query ListDeskFills($symbol: String!, $first: Int = 50) {\n    fills(symbol: $symbol, first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...FillSummary } } }\n  }\n": typeof types.ListDeskFillsDocument,
    "subscription WatchMarketTape($symbol: String!) {\n  tape(symbol: $symbol) {\n    ...FillSummary\n  }\n}": typeof types.WatchMarketTapeDocument,
};
const documents: Documents = {
    "\n  mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {\n    submitOrder(symbol: $symbol, side: $side, quantity: $quantity, pricing: $pricing) { ...FillSummary }\n  }\n": types.SubmitDeskOrderDocument,
    "fragment FillSummary on TradeFill { id symbol side quantity fillPrice executedAt }": types.FillSummaryFragmentDoc,
    "\n  query ListDeskFills($symbol: String!, $first: Int = 50) {\n    fills(symbol: $symbol, first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...FillSummary } } }\n  }\n": types.ListDeskFillsDocument,
    "subscription WatchMarketTape($symbol: String!) {\n  tape(symbol: $symbol) {\n    ...FillSummary\n  }\n}": types.WatchMarketTapeDocument,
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
export function graphql(source: "\n  mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {\n    submitOrder(symbol: $symbol, side: $side, quantity: $quantity, pricing: $pricing) { ...FillSummary }\n  }\n"): (typeof documents)["\n  mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {\n    submitOrder(symbol: $symbol, side: $side, quantity: $quantity, pricing: $pricing) { ...FillSummary }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment FillSummary on TradeFill { id symbol side quantity fillPrice executedAt }"): (typeof documents)["fragment FillSummary on TradeFill { id symbol side quantity fillPrice executedAt }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListDeskFills($symbol: String!, $first: Int = 50) {\n    fills(symbol: $symbol, first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...FillSummary } } }\n  }\n"): (typeof documents)["\n  query ListDeskFills($symbol: String!, $first: Int = 50) {\n    fills(symbol: $symbol, first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...FillSummary } } }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchMarketTape($symbol: String!) {\n  tape(symbol: $symbol) {\n    ...FillSummary\n  }\n}"): (typeof documents)["subscription WatchMarketTape($symbol: String!) {\n  tape(symbol: $symbol) {\n    ...FillSummary\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;