/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CheckHealthQueryVariables = Exact<{ [key: string]: never; }>;


export type CheckHealthQuery = { health: { ok: boolean, uptimeSec: number } };

export type ResetHealthMutationVariables = Exact<{ [key: string]: never; }>;


export type ResetHealthMutation = { resetHealth: { ok: boolean } };

export type OnHealthTickSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type OnHealthTickSubscription = { healthTick: { ok: boolean, uptimeSec: number } };


export const CheckHealthDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"CheckHealth"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"health"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ok"}},{"kind":"Field","name":{"kind":"Name","value":"uptimeSec"}}]}}]}}]} as unknown as DocumentNode<CheckHealthQuery, CheckHealthQueryVariables>;
export const ResetHealthDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"ResetHealth"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"resetHealth"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ok"}}]}}]}}]} as unknown as DocumentNode<ResetHealthMutation, ResetHealthMutationVariables>;
export const OnHealthTickDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"subscription","name":{"kind":"Name","value":"OnHealthTick"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"healthTick"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"ok"}},{"kind":"Field","name":{"kind":"Name","value":"uptimeSec"}}]}}]}}]} as unknown as DocumentNode<OnHealthTickSubscription, OnHealthTickSubscriptionVariables>;