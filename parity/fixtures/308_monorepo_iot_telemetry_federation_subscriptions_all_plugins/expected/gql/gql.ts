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
    "fragment DeviceHeader on Device {\n  serial\n  firmware\n  state\n  lastSeenAt\n}\n\nquery InspectDevice($serial: String!) {\n  device(serial: $serial) {\n    ...DeviceHeader\n  }\n  readings(serial: $serial, limit: 10) {\n    id\n    tempC\n    batteryPct\n    recordedAt\n  }\n}\n\nmutation ConfigureDeviceAlert($serial: String!, $rule: AlertThreshold!) {\n  configureAlert(serial: $serial, rule: $rule) {\n    ...DeviceHeader\n  }\n}\n\nsubscription WatchReadings($serial: String!) {\n  readingReceived(serial: $serial) {\n    id\n    tempC\n    recordedAt\n  }\n}": typeof types.DeviceHeaderFragmentDoc,
};
const documents: Documents = {
    "fragment DeviceHeader on Device {\n  serial\n  firmware\n  state\n  lastSeenAt\n}\n\nquery InspectDevice($serial: String!) {\n  device(serial: $serial) {\n    ...DeviceHeader\n  }\n  readings(serial: $serial, limit: 10) {\n    id\n    tempC\n    batteryPct\n    recordedAt\n  }\n}\n\nmutation ConfigureDeviceAlert($serial: String!, $rule: AlertThreshold!) {\n  configureAlert(serial: $serial, rule: $rule) {\n    ...DeviceHeader\n  }\n}\n\nsubscription WatchReadings($serial: String!) {\n  readingReceived(serial: $serial) {\n    id\n    tempC\n    recordedAt\n  }\n}": types.DeviceHeaderFragmentDoc,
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
export function graphql(source: "fragment DeviceHeader on Device {\n  serial\n  firmware\n  state\n  lastSeenAt\n}\n\nquery InspectDevice($serial: String!) {\n  device(serial: $serial) {\n    ...DeviceHeader\n  }\n  readings(serial: $serial, limit: 10) {\n    id\n    tempC\n    batteryPct\n    recordedAt\n  }\n}\n\nmutation ConfigureDeviceAlert($serial: String!, $rule: AlertThreshold!) {\n  configureAlert(serial: $serial, rule: $rule) {\n    ...DeviceHeader\n  }\n}\n\nsubscription WatchReadings($serial: String!) {\n  readingReceived(serial: $serial) {\n    id\n    tempC\n    recordedAt\n  }\n}"): (typeof documents)["fragment DeviceHeader on Device {\n  serial\n  firmware\n  state\n  lastSeenAt\n}\n\nquery InspectDevice($serial: String!) {\n  device(serial: $serial) {\n    ...DeviceHeader\n  }\n  readings(serial: $serial, limit: 10) {\n    id\n    tempC\n    batteryPct\n    recordedAt\n  }\n}\n\nmutation ConfigureDeviceAlert($serial: String!, $rule: AlertThreshold!) {\n  configureAlert(serial: $serial, rule: $rule) {\n    ...DeviceHeader\n  }\n}\n\nsubscription WatchReadings($serial: String!) {\n  readingReceived(serial: $serial) {\n    id\n    tempC\n    recordedAt\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;