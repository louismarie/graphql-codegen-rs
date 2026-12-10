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
    "query TreasuryOverview($id: ID!) {\n  accountHolder(id: $id) {\n    id\n    legalName\n    dailyWireLimitUsd\n    accounts {\n      iban\n      currency\n      balance\n      cards {\n        id\n        last4\n        frozen\n      }\n    }\n  }\n}\n\nmutation ExecuteWire($src: ID!, $target: TransferTargetInput!, $amt: Decimal!) {\n  initiateWire(sourceIban: $src, target: $target, amount: $amt) {\n    reference\n    amount\n    currency\n  }\n}": typeof types.TreasuryOverviewDocument,
};
const documents: Documents = {
    "query TreasuryOverview($id: ID!) {\n  accountHolder(id: $id) {\n    id\n    legalName\n    dailyWireLimitUsd\n    accounts {\n      iban\n      currency\n      balance\n      cards {\n        id\n        last4\n        frozen\n      }\n    }\n  }\n}\n\nmutation ExecuteWire($src: ID!, $target: TransferTargetInput!, $amt: Decimal!) {\n  initiateWire(sourceIban: $src, target: $target, amount: $amt) {\n    reference\n    amount\n    currency\n  }\n}": types.TreasuryOverviewDocument,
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
export function graphql(source: "query TreasuryOverview($id: ID!) {\n  accountHolder(id: $id) {\n    id\n    legalName\n    dailyWireLimitUsd\n    accounts {\n      iban\n      currency\n      balance\n      cards {\n        id\n        last4\n        frozen\n      }\n    }\n  }\n}\n\nmutation ExecuteWire($src: ID!, $target: TransferTargetInput!, $amt: Decimal!) {\n  initiateWire(sourceIban: $src, target: $target, amount: $amt) {\n    reference\n    amount\n    currency\n  }\n}"): (typeof documents)["query TreasuryOverview($id: ID!) {\n  accountHolder(id: $id) {\n    id\n    legalName\n    dailyWireLimitUsd\n    accounts {\n      iban\n      currency\n      balance\n      cards {\n        id\n        last4\n        frozen\n      }\n    }\n  }\n}\n\nmutation ExecuteWire($src: ID!, $target: TransferTargetInput!, $amt: Decimal!) {\n  initiateWire(sourceIban: $src, target: $target, amount: $amt) {\n    reference\n    amount\n    currency\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;