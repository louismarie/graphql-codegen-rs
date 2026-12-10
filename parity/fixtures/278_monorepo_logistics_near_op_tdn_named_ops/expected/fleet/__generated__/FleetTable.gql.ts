import type * as LogisticsTypes from '../../types';

import type { VehicleBriefFragment } from '../../shared/__generated__/vehicle.gql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FleetState =
  | 'IDLE'
  | 'IN_TRANSIT'
  | 'MAINTENANCE';

export type ListFleetQueryVariables = Exact<{
  state?: LogisticsTypes.FleetState | null | undefined;
}>;


export type ListFleetQuery = { readonly vehicles: ReadonlyArray<VehicleBriefFragment> };


export const ListFleetDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListFleet"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"state"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"FleetState"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"vehicles"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"state"},"value":{"kind":"Variable","name":{"kind":"Name","value":"state"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"VehicleBrief"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"VehicleBrief"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Vehicle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"plate"}},{"kind":"Field","name":{"kind":"Name","value":"state"}}]}}]} as unknown as DocumentNode<ListFleetQuery, ListFleetQueryVariables>;
export const namedOperations = {
  Query: {
    ListFleet: 'ListFleet' as const
  }
}