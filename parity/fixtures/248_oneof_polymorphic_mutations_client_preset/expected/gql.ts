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
    "\n  mutation ChargeCustomerVue(\n    $customer: LookupCustomerInput!\n    $method: PaymentMethodInput!\n    $amountCents: Int!\n    $currency: Currency = USD\n  ) {\n    chargeCustomer(\n      customer: $customer\n      method: $method\n      amountCents: $amountCents\n      currency: $currency\n    ) {\n      id\n      amountCents\n      currency\n      settledAt\n    }\n  }\n": typeof types.ChargeCustomerVueDocument,
    "\n  query FindCustomerTs($by: LookupCustomerInput!) {\n    customer(by: $by) {\n      id\n      email\n      name\n    }\n  }\n": typeof types.FindCustomerTsDocument,
};
const documents: Documents = {
    "\n  mutation ChargeCustomerVue(\n    $customer: LookupCustomerInput!\n    $method: PaymentMethodInput!\n    $amountCents: Int!\n    $currency: Currency = USD\n  ) {\n    chargeCustomer(\n      customer: $customer\n      method: $method\n      amountCents: $amountCents\n      currency: $currency\n    ) {\n      id\n      amountCents\n      currency\n      settledAt\n    }\n  }\n": types.ChargeCustomerVueDocument,
    "\n  query FindCustomerTs($by: LookupCustomerInput!) {\n    customer(by: $by) {\n      id\n      email\n      name\n    }\n  }\n": types.FindCustomerTsDocument,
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
export function graphql(source: "\n  mutation ChargeCustomerVue(\n    $customer: LookupCustomerInput!\n    $method: PaymentMethodInput!\n    $amountCents: Int!\n    $currency: Currency = USD\n  ) {\n    chargeCustomer(\n      customer: $customer\n      method: $method\n      amountCents: $amountCents\n      currency: $currency\n    ) {\n      id\n      amountCents\n      currency\n      settledAt\n    }\n  }\n"): (typeof documents)["\n  mutation ChargeCustomerVue(\n    $customer: LookupCustomerInput!\n    $method: PaymentMethodInput!\n    $amountCents: Int!\n    $currency: Currency = USD\n  ) {\n    chargeCustomer(\n      customer: $customer\n      method: $method\n      amountCents: $amountCents\n      currency: $currency\n    ) {\n      id\n      amountCents\n      currency\n      settledAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query FindCustomerTs($by: LookupCustomerInput!) {\n    customer(by: $by) {\n      id\n      email\n      name\n    }\n  }\n"): (typeof documents)["\n  query FindCustomerTs($by: LookupCustomerInput!) {\n    customer(by: $by) {\n      id\n      email\n      name\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;