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
    "\n  query GetSubscriptionAccount($target: SubscriptionTarget!) {\n    subscriptionAccount(target: $target) {\n      id\n      tier\n      latestBillable {\n        ...BillableSummary\n      }\n    }\n  }\n": typeof types.GetSubscriptionAccountDocument,
    "\n  mutation UpgradePlan($target: SubscriptionTarget!, $tier: PlanTier!) {\n    upgradePlan(target: $target, tier: $tier) {\n      id\n      tier\n    }\n  }\n": typeof types.UpgradePlanDocument,
    "\n  subscription OnInvoiceIssued($orgId: ID!) {\n    invoiceIssued(orgId: $orgId) {\n      id\n      amount\n      issuedAt\n    }\n  }\n": typeof types.OnInvoiceIssuedDocument,
    "fragment BillableSummary on Billable {\n  id\n  amount\n  ... on Invoice {\n    issuedAt\n  }\n  ... on CreditNote {\n    reason\n  }\n}": typeof types.BillableSummaryFragmentDoc,
};
const documents: Documents = {
    "\n  query GetSubscriptionAccount($target: SubscriptionTarget!) {\n    subscriptionAccount(target: $target) {\n      id\n      tier\n      latestBillable {\n        ...BillableSummary\n      }\n    }\n  }\n": types.GetSubscriptionAccountDocument,
    "\n  mutation UpgradePlan($target: SubscriptionTarget!, $tier: PlanTier!) {\n    upgradePlan(target: $target, tier: $tier) {\n      id\n      tier\n    }\n  }\n": types.UpgradePlanDocument,
    "\n  subscription OnInvoiceIssued($orgId: ID!) {\n    invoiceIssued(orgId: $orgId) {\n      id\n      amount\n      issuedAt\n    }\n  }\n": types.OnInvoiceIssuedDocument,
    "fragment BillableSummary on Billable {\n  id\n  amount\n  ... on Invoice {\n    issuedAt\n  }\n  ... on CreditNote {\n    reason\n  }\n}": types.BillableSummaryFragmentDoc,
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
export function graphql(source: "\n  query GetSubscriptionAccount($target: SubscriptionTarget!) {\n    subscriptionAccount(target: $target) {\n      id\n      tier\n      latestBillable {\n        ...BillableSummary\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetSubscriptionAccount($target: SubscriptionTarget!) {\n    subscriptionAccount(target: $target) {\n      id\n      tier\n      latestBillable {\n        ...BillableSummary\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpgradePlan($target: SubscriptionTarget!, $tier: PlanTier!) {\n    upgradePlan(target: $target, tier: $tier) {\n      id\n      tier\n    }\n  }\n"): (typeof documents)["\n  mutation UpgradePlan($target: SubscriptionTarget!, $tier: PlanTier!) {\n    upgradePlan(target: $target, tier: $tier) {\n      id\n      tier\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription OnInvoiceIssued($orgId: ID!) {\n    invoiceIssued(orgId: $orgId) {\n      id\n      amount\n      issuedAt\n    }\n  }\n"): (typeof documents)["\n  subscription OnInvoiceIssued($orgId: ID!) {\n    invoiceIssued(orgId: $orgId) {\n      id\n      amount\n      issuedAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment BillableSummary on Billable {\n  id\n  amount\n  ... on Invoice {\n    issuedAt\n  }\n  ... on CreditNote {\n    reason\n  }\n}"): (typeof documents)["fragment BillableSummary on Billable {\n  id\n  amount\n  ... on Invoice {\n    issuedAt\n  }\n  ... on CreditNote {\n    reason\n  }\n}"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;