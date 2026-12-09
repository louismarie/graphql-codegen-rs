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
    "\n  fragment UserCore on User {\n    name\n    id\n  }\n": typeof types.UserCoreFragmentDoc,
    "\n  fragment UserWithRole on User {\n    role\n    ...UserCore\n  }\n": typeof types.UserWithRoleFragmentDoc,
    "\n  query GetUserAndOrder($orderId: ID!, $userId: ID!) {\n    order(id: $orderId) {\n      totalCents\n      status\n      buyer {\n        ...UserWithRole\n      }\n    }\n    user(id: $userId) {\n      email\n      ...UserCore\n    }\n  }\n": typeof types.GetUserAndOrderDocument,
    "\n  mutation UpdateBoth($userId: ID!, $name: String!, $orderId: ID!) {\n    updateUserName(id: $userId, name: $name) {\n      name\n      id\n    }\n    markOrderPaid(id: $orderId) {\n      status\n      id\n    }\n  }\n": typeof types.UpdateBothDocument,
};
const documents: Documents = {
    "\n  fragment UserCore on User {\n    name\n    id\n  }\n": types.UserCoreFragmentDoc,
    "\n  fragment UserWithRole on User {\n    role\n    ...UserCore\n  }\n": types.UserWithRoleFragmentDoc,
    "\n  query GetUserAndOrder($orderId: ID!, $userId: ID!) {\n    order(id: $orderId) {\n      totalCents\n      status\n      buyer {\n        ...UserWithRole\n      }\n    }\n    user(id: $userId) {\n      email\n      ...UserCore\n    }\n  }\n": types.GetUserAndOrderDocument,
    "\n  mutation UpdateBoth($userId: ID!, $name: String!, $orderId: ID!) {\n    updateUserName(id: $userId, name: $name) {\n      name\n      id\n    }\n    markOrderPaid(id: $orderId) {\n      status\n      id\n    }\n  }\n": types.UpdateBothDocument,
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
export function graphql(source: "\n  fragment UserCore on User {\n    name\n    id\n  }\n"): (typeof documents)["\n  fragment UserCore on User {\n    name\n    id\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment UserWithRole on User {\n    role\n    ...UserCore\n  }\n"): (typeof documents)["\n  fragment UserWithRole on User {\n    role\n    ...UserCore\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUserAndOrder($orderId: ID!, $userId: ID!) {\n    order(id: $orderId) {\n      totalCents\n      status\n      buyer {\n        ...UserWithRole\n      }\n    }\n    user(id: $userId) {\n      email\n      ...UserCore\n    }\n  }\n"): (typeof documents)["\n  query GetUserAndOrder($orderId: ID!, $userId: ID!) {\n    order(id: $orderId) {\n      totalCents\n      status\n      buyer {\n        ...UserWithRole\n      }\n    }\n    user(id: $userId) {\n      email\n      ...UserCore\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateBoth($userId: ID!, $name: String!, $orderId: ID!) {\n    updateUserName(id: $userId, name: $name) {\n      name\n      id\n    }\n    markOrderPaid(id: $orderId) {\n      status\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateBoth($userId: ID!, $name: String!, $orderId: ID!) {\n    updateUserName(id: $userId, name: $name) {\n      name\n      id\n    }\n    markOrderPaid(id: $orderId) {\n      status\n      id\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;