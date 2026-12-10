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
    "\n  mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { ...AccSummary }\n  }\n": typeof types.UpdateMigratedBillingDocument,
    "fragment AccSummary on WorkspaceAccount { id slug tier createdAt }": typeof types.AccSummaryFragmentDoc,
    "\n  query GetMigratedAccount($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) { ...AccSummary members(first: 25) { id displayName role } }\n  }\n": typeof types.GetMigratedAccountDocument,
    "subscription WatchMigratedAccount($accountId: UUID!) {\n  accountUpdated(accountId: $accountId) {\n    ...AccSummary\n  }\n}": typeof types.WatchMigratedAccountDocument,
};
const documents: Documents = {
    "\n  mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { ...AccSummary }\n  }\n": types.UpdateMigratedBillingDocument,
    "fragment AccSummary on WorkspaceAccount { id slug tier createdAt }": types.AccSummaryFragmentDoc,
    "\n  query GetMigratedAccount($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) { ...AccSummary members(first: 25) { id displayName role } }\n  }\n": types.GetMigratedAccountDocument,
    "subscription WatchMigratedAccount($accountId: UUID!) {\n  accountUpdated(accountId: $accountId) {\n    ...AccSummary\n  }\n}": types.WatchMigratedAccountDocument,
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
export function graphql(source: "\n  mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { ...AccSummary }\n  }\n"): (typeof documents)["\n  mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { ...AccSummary }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment AccSummary on WorkspaceAccount { id slug tier createdAt }"): (typeof documents)["fragment AccSummary on WorkspaceAccount { id slug tier createdAt }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query GetMigratedAccount($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) { ...AccSummary members(first: 25) { id displayName role } }\n  }\n"): (typeof documents)["\n  query GetMigratedAccount($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) { ...AccSummary members(first: 25) { id displayName role } }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchMigratedAccount($accountId: UUID!) {\n  accountUpdated(accountId: $accountId) {\n    ...AccSummary\n  }\n}"): (typeof documents)["subscription WatchMigratedAccount($accountId: UUID!) {\n  accountUpdated(accountId: $accountId) {\n    ...AccSummary\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;