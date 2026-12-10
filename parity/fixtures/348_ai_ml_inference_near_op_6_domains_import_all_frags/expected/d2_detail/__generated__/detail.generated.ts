import type * as Types from '../../types';

import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type DeploymentState =
  | 'DRAINING'
  | 'PROVISIONING'
  | 'READY'
  | 'SCALING';

export type ModelTargetInput =
  {   alias: string; modelId?: never; }
  |  { alias?: never;   modelId: string | number; };

export type D2GetEpQueryVariables = Exact<{
  t: Types.ModelTargetInput;
}>;


export type D2GetEpQuery = { endpoint: { tokensProcessed: string, id: string, region: string, modelName: string, state: Types.DeploymentState } | null };


export const D2GetEpDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"D2GetEp"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"t"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ModelTargetInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"endpoint"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"target"},"value":{"kind":"Variable","name":{"kind":"Name","value":"t"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"EpCore"}},{"kind":"Field","name":{"kind":"Name","value":"tokensProcessed"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"EpCore"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"InferenceEndpoint"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"modelName"}},{"kind":"Field","name":{"kind":"Name","value":"state"}}]}}]} as unknown as DocumentNode<D2GetEpQuery, D2GetEpQueryVariables>;
export const namedOperations = {
  Query: {
    D2GetEp: 'D2GetEp'
  }
}