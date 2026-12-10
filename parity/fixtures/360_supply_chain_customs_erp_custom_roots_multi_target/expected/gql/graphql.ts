/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CustomsStatus =
  | 'CLEARED'
  | 'DECLARED'
  | 'HELD'
  | 'INSPECTION';

export type ApproveCustomsMutationVariables = Exact<{
  shipmentId: string | number;
  note?: string | null | undefined;
}>;


export type ApproveCustomsMutation = { clearCustoms: { ' $fragmentRefs'?: { 'ShipmentCardFragment': ShipmentCardFragment } } };

export type ShipmentCardFragment = { id: string, originPort: string, destinationPort: string, grossWeight: number, status: CustomsStatus, eta: Date } & { ' $fragmentName'?: 'ShipmentCardFragment' };

export type ListCustomsShipmentsQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListCustomsShipmentsQuery = { shipments: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { ' $fragmentRefs'?: { 'ShipmentCardFragment': ShipmentCardFragment } } }> } };

export type WatchCustomsSubscriptionVariables = Exact<{
  shipmentId: string | number;
}>;


export type WatchCustomsSubscription = { customsStatusStream: { ' $fragmentRefs'?: { 'ShipmentCardFragment': ShipmentCardFragment } } };

export const ShipmentCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ShipmentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContainerShipment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"originPort"}},{"kind":"Field","name":{"kind":"Name","value":"destinationPort"}},{"kind":"Field","name":{"kind":"Name","value":"grossWeight"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"eta"}}]}}]} as unknown as DocumentNode<ShipmentCardFragment, unknown>;
export const ApproveCustomsDocument = {"__meta__":{"hash":"sha256:5fd5ca094c2d84b9fad4b3c009d1be170fd6b044cf05239722f3c51011ceb7da"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ApproveCustoms"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"shipmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"note"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"clearCustoms"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"shipmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"shipmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"inspectorNote"},"value":{"kind":"Variable","name":{"kind":"Name","value":"note"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ShipmentCard"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ShipmentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContainerShipment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"originPort"}},{"kind":"Field","name":{"kind":"Name","value":"destinationPort"}},{"kind":"Field","name":{"kind":"Name","value":"grossWeight"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"eta"}}]}}]} as unknown as DocumentNode<ApproveCustomsMutation, ApproveCustomsMutationVariables>;
export const ListCustomsShipmentsDocument = {"__meta__":{"hash":"sha256:5e3ba97ce61e61618cd360afd9c806f47d31010ff20c10dd3326f5b1c35c307c"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListCustomsShipments"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"25"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"shipments"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ShipmentCard"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ShipmentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContainerShipment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"originPort"}},{"kind":"Field","name":{"kind":"Name","value":"destinationPort"}},{"kind":"Field","name":{"kind":"Name","value":"grossWeight"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"eta"}}]}}]} as unknown as DocumentNode<ListCustomsShipmentsQuery, ListCustomsShipmentsQueryVariables>;
export const WatchCustomsDocument = {"__meta__":{"hash":"sha256:c36201dcc03b301602bb364f5fa359aab6a790bf7aaba185ba85b7c6494babb7"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"WatchCustoms"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"shipmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"customsStatusStream"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"shipmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"shipmentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ShipmentCard"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ShipmentCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"ContainerShipment"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"originPort"}},{"kind":"Field","name":{"kind":"Name","value":"destinationPort"}},{"kind":"Field","name":{"kind":"Name","value":"grossWeight"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"eta"}}]}}]} as unknown as DocumentNode<WatchCustomsSubscription, WatchCustomsSubscriptionVariables>;