/* eslint-disable */
import * as types from './graphql';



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
    "\n  fragment UserSummary on User {\n    id\n    name\n    role\n  }\n": typeof types.UserSummaryFragmentDoc,
    "\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      ...UserSummary\n      createdAt\n    }\n  }\n": typeof types.GetUserDocument,
    "\n  query ListUsers($role: Role) {\n    users(role: $role) {\n      ...UserSummary\n    }\n  }\n": typeof types.ListUsersDocument,
};
const documents: Documents = {
    "\n  fragment UserSummary on User {\n    id\n    name\n    role\n  }\n": types.UserSummaryFragmentDoc,
    "\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      ...UserSummary\n      createdAt\n    }\n  }\n": types.GetUserDocument,
    "\n  query ListUsers($role: Role) {\n    users(role: $role) {\n      ...UserSummary\n    }\n  }\n": types.ListUsersDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  fragment UserSummary on User {\n    id\n    name\n    role\n  }\n"): typeof import('./graphql').UserSummaryFragmentDoc;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetUser($id: ID!) {\n    user(id: $id) {\n      ...UserSummary\n      createdAt\n    }\n  }\n"): typeof import('./graphql').GetUserDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListUsers($role: Role) {\n    users(role: $role) {\n      ...UserSummary\n    }\n  }\n"): typeof import('./graphql').ListUsersDocument;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
