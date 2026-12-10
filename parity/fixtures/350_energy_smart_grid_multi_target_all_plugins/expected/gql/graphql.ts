/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MeterStatus =
  | 'DEGRADED'
  | 'OFFLINE'
  | 'ONLINE';

export type DispatchGridCurtailmentMutationVariables = Exact<{
  meterId: string | number;
  targetKw: string;
}>;


export type DispatchGridCurtailmentMutation = { dispatchCurtailment: { ' $fragmentRefs'?: { 'MeterCardFragment': MeterCardFragment } } };

export type MeterCardFragment = { id: string, substationCode: string, serialNumber: string, status: MeterStatus, currentKw: string, lastReadingAt: Date } & { ' $fragmentName'?: 'MeterCardFragment' };

export type ListSmartMetersQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListSmartMetersQuery = { meters: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { ' $fragmentRefs'?: { 'MeterCardFragment': MeterCardFragment } } }> } };

export type MeterHistoryQueryVariables = Exact<{
  meterId: string | number;
  limit?: number | null | undefined;
}>;


export type MeterHistoryQuery = { readings: Array<{ id: string, kwh: string, capturedAt: Date }> };

export type LiveReadingSubscriptionVariables = Exact<{
  meterId: string | number;
}>;


export type LiveReadingSubscription = { liveMeterReading: { id: string, kwh: string, capturedAt: Date } };

export const MeterCardFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MeterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SmartMeter"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"substationCode"}},{"kind":"Field","name":{"kind":"Name","value":"serialNumber"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"currentKw"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadingAt"}}]}}]} as unknown as DocumentNode<MeterCardFragment, unknown>;
export const DispatchGridCurtailmentDocument = {"__meta__":{"hash":"sha256:55461e957a7a867aaf483a5907a22c6f669177c81abaadd94378ac40773610e0"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DispatchGridCurtailment"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"meterId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"targetKw"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Decimal"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dispatchCurtailment"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"meterId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"meterId"}}},{"kind":"Argument","name":{"kind":"Name","value":"targetKw"},"value":{"kind":"Variable","name":{"kind":"Name","value":"targetKw"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MeterCard"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MeterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SmartMeter"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"substationCode"}},{"kind":"Field","name":{"kind":"Name","value":"serialNumber"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"currentKw"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadingAt"}}]}}]} as unknown as DocumentNode<DispatchGridCurtailmentMutation, DispatchGridCurtailmentMutationVariables>;
export const ListSmartMetersDocument = {"__meta__":{"hash":"sha256:317b2bd1f3b43122bf663295547c28428bd3ab5907278f252ed978c7777a8107"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListSmartMeters"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"50"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"meters"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"totalCount"}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}},{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"cursor"}},{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"MeterCard"}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"MeterCard"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SmartMeter"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"substationCode"}},{"kind":"Field","name":{"kind":"Name","value":"serialNumber"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"currentKw"}},{"kind":"Field","name":{"kind":"Name","value":"lastReadingAt"}}]}}]} as unknown as DocumentNode<ListSmartMetersQuery, ListSmartMetersQueryVariables>;
export const MeterHistoryDocument = {"__meta__":{"hash":"sha256:462922f3cfd0c1745d9fa18d6a533117044a0ff69ba7f9e2b826a28f09c1ca9c"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"MeterHistory"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"meterId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"limit"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}},"defaultValue":{"kind":"IntValue","value":"24"}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"readings"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"meterId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"meterId"}}},{"kind":"Argument","name":{"kind":"Name","value":"limit"},"value":{"kind":"Variable","name":{"kind":"Name","value":"limit"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kwh"}},{"kind":"Field","name":{"kind":"Name","value":"capturedAt"}}]}}]}}]} as unknown as DocumentNode<MeterHistoryQuery, MeterHistoryQueryVariables>;
export const LiveReadingDocument = {"__meta__":{"hash":"sha256:e6453ae0cca3f0aaa84e29e41097115703f83327a1389c319f1c6fa9f082c10b"},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"LiveReading"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"meterId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"liveMeterReading"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"meterId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"meterId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"kwh"}},{"kind":"Field","name":{"kind":"Name","value":"capturedAt"}}]}}]}}]} as unknown as DocumentNode<LiveReadingSubscription, LiveReadingSubscriptionVariables>;