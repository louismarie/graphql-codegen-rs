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
    "\n  mutation ApproveCustoms($shipmentId: ID!, $note: String) {\n    clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) { ...ShipmentCard }\n  }\n": typeof types.ApproveCustomsDocument,
    "fragment ShipmentCard on ContainerShipment { id originPort destinationPort grossWeight status eta }": typeof types.ShipmentCardFragmentDoc,
    "\n  query ListCustomsShipments($first: Int = 25) {\n    shipments(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...ShipmentCard } } }\n  }\n": typeof types.ListCustomsShipmentsDocument,
    "subscription WatchCustoms($shipmentId: ID!) {\n  customsStatusStream(shipmentId: $shipmentId) {\n    ...ShipmentCard\n  }\n}": typeof types.WatchCustomsDocument,
};
const documents: Documents = {
    "\n  mutation ApproveCustoms($shipmentId: ID!, $note: String) {\n    clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) { ...ShipmentCard }\n  }\n": types.ApproveCustomsDocument,
    "fragment ShipmentCard on ContainerShipment { id originPort destinationPort grossWeight status eta }": types.ShipmentCardFragmentDoc,
    "\n  query ListCustomsShipments($first: Int = 25) {\n    shipments(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...ShipmentCard } } }\n  }\n": types.ListCustomsShipmentsDocument,
    "subscription WatchCustoms($shipmentId: ID!) {\n  customsStatusStream(shipmentId: $shipmentId) {\n    ...ShipmentCard\n  }\n}": types.WatchCustomsDocument,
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
export function graphql(source: "\n  mutation ApproveCustoms($shipmentId: ID!, $note: String) {\n    clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) { ...ShipmentCard }\n  }\n"): (typeof documents)["\n  mutation ApproveCustoms($shipmentId: ID!, $note: String) {\n    clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) { ...ShipmentCard }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment ShipmentCard on ContainerShipment { id originPort destinationPort grossWeight status eta }"): (typeof documents)["fragment ShipmentCard on ContainerShipment { id originPort destinationPort grossWeight status eta }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListCustomsShipments($first: Int = 25) {\n    shipments(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...ShipmentCard } } }\n  }\n"): (typeof documents)["\n  query ListCustomsShipments($first: Int = 25) {\n    shipments(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...ShipmentCard } } }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchCustoms($shipmentId: ID!) {\n  customsStatusStream(shipmentId: $shipmentId) {\n    ...ShipmentCard\n  }\n}"): (typeof documents)["subscription WatchCustoms($shipmentId: ID!) {\n  customsStatusStream(shipmentId: $shipmentId) {\n    ...ShipmentCard\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;