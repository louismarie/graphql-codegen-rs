import type * as CatalogTypes from '../../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CheckoutPaymentInput =
  {   bankAccountId: string | number; cardToken?: never; giftCardCode?: never; }
  |  { bankAccountId?: never;   cardToken: string; giftCardCode?: never; }
  |  { bankAccountId?: never; cardToken?: never;   giftCardCode: string; };

export type CurrencyCode =
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'USD';

export type SubmitQuickOrderMutationVariables = Exact<{
  productId: string | number;
  payment: CatalogTypes.CheckoutPaymentInput;
}>;


export type SubmitQuickOrderMutation = { placeQuickOrder: { id: string, sku: string, name: string, price: number, currency: CatalogTypes.CurrencyCode } };


export const SubmitQuickOrderDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"SubmitQuickOrder"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"productId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"payment"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CheckoutPaymentInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"placeQuickOrder"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"productId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"productId"}}},{"kind":"Argument","name":{"kind":"Name","value":"payment"},"value":{"kind":"Variable","name":{"kind":"Name","value":"payment"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SharedProd"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SharedProd"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"sku"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"price"}},{"kind":"Field","name":{"kind":"Name","value":"currency"}}]}}]} as unknown as DocumentNode<SubmitQuickOrderMutation, SubmitQuickOrderMutationVariables>;
export const namedOperations = {
  Mutation: {
    SubmitQuickOrder: 'SubmitQuickOrder'
  }
}