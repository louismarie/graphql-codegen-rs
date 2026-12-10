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
    "\n  mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {\n    dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) { ...MeterCard }\n  }\n": typeof types.DispatchGridCurtailmentDocument,
    "fragment MeterCard on SmartMeter { id substationCode serialNumber status currentKw lastReadingAt }": typeof types.MeterCardFragmentDoc,
    "\n  query ListSmartMeters($first: Int = 50) {\n    meters(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...MeterCard } } }\n  }\n": typeof types.ListSmartMetersDocument,
    "query MeterHistory($meterId: ID!, $limit: Int = 24) {\n  readings(meterId: $meterId, limit: $limit) {\n    id\n    kwh\n    capturedAt\n  }\n}\n\nsubscription LiveReading($meterId: ID!) {\n  liveMeterReading(meterId: $meterId) {\n    id\n    kwh\n    capturedAt\n  }\n}": typeof types.MeterHistoryDocument,
};
const documents: Documents = {
    "\n  mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {\n    dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) { ...MeterCard }\n  }\n": types.DispatchGridCurtailmentDocument,
    "fragment MeterCard on SmartMeter { id substationCode serialNumber status currentKw lastReadingAt }": types.MeterCardFragmentDoc,
    "\n  query ListSmartMeters($first: Int = 50) {\n    meters(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...MeterCard } } }\n  }\n": types.ListSmartMetersDocument,
    "query MeterHistory($meterId: ID!, $limit: Int = 24) {\n  readings(meterId: $meterId, limit: $limit) {\n    id\n    kwh\n    capturedAt\n  }\n}\n\nsubscription LiveReading($meterId: ID!) {\n  liveMeterReading(meterId: $meterId) {\n    id\n    kwh\n    capturedAt\n  }\n}": types.MeterHistoryDocument,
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
export function graphql(source: "\n  mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {\n    dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) { ...MeterCard }\n  }\n"): (typeof documents)["\n  mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {\n    dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) { ...MeterCard }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment MeterCard on SmartMeter { id substationCode serialNumber status currentKw lastReadingAt }"): (typeof documents)["fragment MeterCard on SmartMeter { id substationCode serialNumber status currentKw lastReadingAt }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListSmartMeters($first: Int = 50) {\n    meters(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...MeterCard } } }\n  }\n"): (typeof documents)["\n  query ListSmartMeters($first: Int = 50) {\n    meters(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...MeterCard } } }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query MeterHistory($meterId: ID!, $limit: Int = 24) {\n  readings(meterId: $meterId, limit: $limit) {\n    id\n    kwh\n    capturedAt\n  }\n}\n\nsubscription LiveReading($meterId: ID!) {\n  liveMeterReading(meterId: $meterId) {\n    id\n    kwh\n    capturedAt\n  }\n}"): (typeof documents)["query MeterHistory($meterId: ID!, $limit: Int = 24) {\n  readings(meterId: $meterId, limit: $limit) {\n    id\n    kwh\n    capturedAt\n  }\n}\n\nsubscription LiveReading($meterId: ID!) {\n  liveMeterReading(meterId: $meterId) {\n    id\n    kwh\n    capturedAt\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;