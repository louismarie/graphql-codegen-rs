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
    "\n  query LiveMessages($roomId: ID!, $limit: Int = 50) @live {\n    recentMessages(roomId: $roomId, limit: $limit) {\n      id\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n": typeof types.LiveMessagesDocument,
    "\n  mutation SendChatMessage($roomId: ID!, $text: String!) {\n    sendMessage(roomId: $roomId, text: $text) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n": typeof types.SendChatMessageDocument,
    "\n  subscription OnChatMessage($roomId: ID!) {\n    messageAdded(roomId: $roomId) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n": typeof types.OnChatMessageDocument,
    "fragment ParticipantSummary on Participant {\n  __typename\n  id\n  displayName\n  ... on HumanUser {\n    status\n  }\n  ... on BotUser {\n    version\n  }\n}": typeof types.ParticipantSummaryFragmentDoc,
};
const documents: Documents = {
    "\n  query LiveMessages($roomId: ID!, $limit: Int = 50) @live {\n    recentMessages(roomId: $roomId, limit: $limit) {\n      id\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n": types.LiveMessagesDocument,
    "\n  mutation SendChatMessage($roomId: ID!, $text: String!) {\n    sendMessage(roomId: $roomId, text: $text) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n": types.SendChatMessageDocument,
    "\n  subscription OnChatMessage($roomId: ID!) {\n    messageAdded(roomId: $roomId) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n": types.OnChatMessageDocument,
    "fragment ParticipantSummary on Participant {\n  __typename\n  id\n  displayName\n  ... on HumanUser {\n    status\n  }\n  ... on BotUser {\n    version\n  }\n}": types.ParticipantSummaryFragmentDoc,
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
export function graphql(source: "\n  query LiveMessages($roomId: ID!, $limit: Int = 50) @live {\n    recentMessages(roomId: $roomId, limit: $limit) {\n      id\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n"): (typeof documents)["\n  query LiveMessages($roomId: ID!, $limit: Int = 50) @live {\n    recentMessages(roomId: $roomId, limit: $limit) {\n      id\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation SendChatMessage($roomId: ID!, $text: String!) {\n    sendMessage(roomId: $roomId, text: $text) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation SendChatMessage($roomId: ID!, $text: String!) {\n    sendMessage(roomId: $roomId, text: $text) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription OnChatMessage($roomId: ID!) {\n    messageAdded(roomId: $roomId) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n"): (typeof documents)["\n  subscription OnChatMessage($roomId: ID!) {\n    messageAdded(roomId: $roomId) {\n      id\n      roomId\n      text\n      author {\n        ...ParticipantSummary\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment ParticipantSummary on Participant {\n  __typename\n  id\n  displayName\n  ... on HumanUser {\n    status\n  }\n  ... on BotUser {\n    version\n  }\n}"): (typeof documents)["fragment ParticipantSummary on Participant {\n  __typename\n  id\n  displayName\n  ... on HumanUser {\n    status\n  }\n  ... on BotUser {\n    version\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;