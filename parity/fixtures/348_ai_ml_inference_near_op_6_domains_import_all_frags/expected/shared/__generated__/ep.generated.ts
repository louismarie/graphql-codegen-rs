import type * as Types from '../../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentState =
  | 'DRAINING'
  | 'PROVISIONING'
  | 'READY'
  | 'SCALING';

export type EpCoreFragment = { id: string, region: string, modelName: string, state: Types.DeploymentState };

export const EpCoreFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EpCore"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InferenceEndpoint"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"modelName"}},{"kind":"Field","name":{"kind":"Name","value":"state"}}]}}]} as unknown as DocumentNode<EpCoreFragment, unknown>;
export const namedOperations = {
  Fragment: {
    EpCore: 'EpCore'
  }
}