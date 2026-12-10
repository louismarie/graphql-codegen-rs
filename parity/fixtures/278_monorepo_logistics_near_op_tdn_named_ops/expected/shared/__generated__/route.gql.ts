import type * as LogisticsTypes from '../../types';

import type { VehicleBriefFragment } from './vehicle.gql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RouteBriefFragment = { readonly id: string, readonly origin: string, readonly destination: string, readonly eta: string, readonly vehicle: VehicleBriefFragment };

export const RouteBriefFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RouteBrief"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"RouteLeg"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"origin"}},{"kind":"Field","name":{"kind":"Name","value":"destination"}},{"kind":"Field","name":{"kind":"Name","value":"eta"}},{"kind":"Field","name":{"kind":"Name","value":"vehicle"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"VehicleBrief"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"VehicleBrief"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Vehicle"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"plate"}},{"kind":"Field","name":{"kind":"Name","value":"state"}}]}}]} as unknown as DocumentNode<RouteBriefFragment, unknown>;
export const namedOperations = {
  Fragment: {
    RouteBrief: 'RouteBrief' as const
  }
}