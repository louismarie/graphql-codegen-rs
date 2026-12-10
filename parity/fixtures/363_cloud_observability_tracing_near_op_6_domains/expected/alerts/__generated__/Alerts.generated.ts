import type * as ObsTypes from '../../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AlertSeverity =
  | 'CRITICAL'
  | 'INFO'
  | 'WARN';

export type ListActiveAlertsQueryVariables = Exact<{
  sev?: ObsTypes.AlertSeverity | null | undefined;
}>;


export type ListActiveAlertsQuery = { alerts: Array<{ id: string, serviceName: string, severity: ObsTypes.AlertSeverity, thresholdMs: number }> };


export const ListActiveAlertsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListActiveAlerts"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sev"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"AlertSeverity"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"alerts"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"severity"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sev"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"serviceName"}},{"kind":"Field","name":{"kind":"Name","value":"severity"}},{"kind":"Field","name":{"kind":"Name","value":"thresholdMs"}}]}}]}}]} as unknown as DocumentNode<ListActiveAlertsQuery, ListActiveAlertsQueryVariables>;
export const namedOperations = {
  Query: {
    ListActiveAlerts: 'ListActiveAlerts'
  }
}