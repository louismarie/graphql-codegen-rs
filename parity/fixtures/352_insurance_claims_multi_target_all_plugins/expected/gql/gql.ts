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
    "\n  mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {\n    settleClaim(claimId: $claimId, amount: $amount, method: $method) { ...ClaimSummary }\n  }\n": typeof types.ExecuteSettlementDocument,
    "fragment ClaimSummary on Claim { id claimNumber state claimedAmount filedAt }": typeof types.ClaimSummaryFragmentDoc,
    "\n  query ListClaimsPage($first: Int = 25) {\n    claims(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ClaimSummary\n          policy {\n            __typename\n            ... on AutoPolicy { id policyNumber vin }\n            ... on PropertyPolicy { id policyNumber parcelId }\n          }\n        }\n      }\n    }\n  }\n": typeof types.ListClaimsPageDocument,
    "subscription WatchClaimState($claimId: ID!) {\n  claimStateChanged(claimId: $claimId) {\n    ...ClaimSummary\n  }\n}": typeof types.WatchClaimStateDocument,
};
const documents: Documents = {
    "\n  mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {\n    settleClaim(claimId: $claimId, amount: $amount, method: $method) { ...ClaimSummary }\n  }\n": types.ExecuteSettlementDocument,
    "fragment ClaimSummary on Claim { id claimNumber state claimedAmount filedAt }": types.ClaimSummaryFragmentDoc,
    "\n  query ListClaimsPage($first: Int = 25) {\n    claims(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ClaimSummary\n          policy {\n            __typename\n            ... on AutoPolicy { id policyNumber vin }\n            ... on PropertyPolicy { id policyNumber parcelId }\n          }\n        }\n      }\n    }\n  }\n": types.ListClaimsPageDocument,
    "subscription WatchClaimState($claimId: ID!) {\n  claimStateChanged(claimId: $claimId) {\n    ...ClaimSummary\n  }\n}": types.WatchClaimStateDocument,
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
export function graphql(source: "\n  mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {\n    settleClaim(claimId: $claimId, amount: $amount, method: $method) { ...ClaimSummary }\n  }\n"): (typeof documents)["\n  mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {\n    settleClaim(claimId: $claimId, amount: $amount, method: $method) { ...ClaimSummary }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment ClaimSummary on Claim { id claimNumber state claimedAmount filedAt }"): (typeof documents)["fragment ClaimSummary on Claim { id claimNumber state claimedAmount filedAt }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListClaimsPage($first: Int = 25) {\n    claims(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ClaimSummary\n          policy {\n            __typename\n            ... on AutoPolicy { id policyNumber vin }\n            ... on PropertyPolicy { id policyNumber parcelId }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListClaimsPage($first: Int = 25) {\n    claims(first: $first) {\n      totalCount\n      pageInfo { hasNextPage endCursor }\n      edges {\n        cursor\n        node {\n          ...ClaimSummary\n          policy {\n            __typename\n            ... on AutoPolicy { id policyNumber vin }\n            ... on PropertyPolicy { id policyNumber parcelId }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "subscription WatchClaimState($claimId: ID!) {\n  claimStateChanged(claimId: $claimId) {\n    ...ClaimSummary\n  }\n}"): (typeof documents)["subscription WatchClaimState($claimId: ID!) {\n  claimStateChanged(claimId: $claimId) {\n    ...ClaimSummary\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;