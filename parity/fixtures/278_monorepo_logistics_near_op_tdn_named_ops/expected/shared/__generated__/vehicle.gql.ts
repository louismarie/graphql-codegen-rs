import type * as LogisticsTypes from '../../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FleetState =
  | 'IDLE'
  | 'IN_TRANSIT'
  | 'MAINTENANCE';

export type VehicleBriefFragment = { readonly id: string, readonly plate: string, readonly state: LogisticsTypes.FleetState };

export const VehicleBriefFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"VehicleBrief"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Vehicle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"plate"}},{"kind":"Field","name":{"kind":"Name","value":"state"}}]}}]} as unknown as DocumentNode<VehicleBriefFragment, unknown>;
export const namedOperations = {
  Fragment: {
    VehicleBrief: 'VehicleBrief' as const
  }
}