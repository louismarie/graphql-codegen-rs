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
    "\n  fragment MemberRow on Member { id displayName role createdAt }\n  query LoadAccountV2($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) {\n      id\n      slug\n      tier\n      members(first: 20, statusFilter: \"ACTIVE\") { ...MemberRow }\n    }\n  }\n": typeof types.MemberRowFragmentDoc,
    "\n  mutation SaveBillingV2($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { id slug tier }\n  }\n": typeof types.SaveBillingV2Document,
};
const documents: Documents = {
    "\n  fragment MemberRow on Member { id displayName role createdAt }\n  query LoadAccountV2($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) {\n      id\n      slug\n      tier\n      members(first: 20, statusFilter: \"ACTIVE\") { ...MemberRow }\n    }\n  }\n": types.MemberRowFragmentDoc,
    "\n  mutation SaveBillingV2($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { id slug tier }\n  }\n": types.SaveBillingV2Document,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment MemberRow on Member { id displayName role createdAt }\n  query LoadAccountV2($lookup: AccountLookupInput!) {\n    account(lookup: $lookup) {\n      id\n      slug\n      tier\n      members(first: 20, statusFilter: \"ACTIVE\") { ...MemberRow }\n    }\n  }\n"): typeof import('./graphql').MemberRowFragmentDoc;
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation SaveBillingV2($accountId: UUID!, $input: UpdateBillingInput!) {\n    updateBilling(accountId: $accountId, input: $input) { id slug tier }\n  }\n"): typeof import('./graphql').SaveBillingV2Document;


export function gql(source: string) {
  return (documents as any)[source] ?? {};
}
