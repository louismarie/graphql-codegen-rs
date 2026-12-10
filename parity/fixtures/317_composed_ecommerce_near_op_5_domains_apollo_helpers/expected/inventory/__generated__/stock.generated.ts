import type * as ShopTypes from '../../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ReserveStockInput = {
  quantity: number;
  sku: string;
};

export type ReserveProductStockMutationVariables = Exact<{
  input: ShopTypes.ReserveStockInput;
}>;


export type ReserveProductStockMutation = { reserveStock: { availableQty: number, sku: string, title: string, listPrice: number, shippingFee: number } };


export const ReserveProductStockDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ReserveProductStock"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ReserveStockInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"reserveStock"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SharedProductFields"}},{"kind":"Field","name":{"kind":"Name","value":"availableQty"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SharedProductFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Product"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sku"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"listPrice"}},{"kind":"Field","name":{"kind":"Name","value":"shippingFee"}}]}}]} as unknown as DocumentNode<ReserveProductStockMutation, ReserveProductStockMutationVariables>;
export const namedOperations = {
  Mutation: {
    ReserveProductStock: 'ReserveProductStock'
  }
}