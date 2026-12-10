/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MediaLookupInput =
  {   externalRef: string; id?: never; slug?: never; }
  |  { externalRef?: never;   id: string | number; slug?: never; }
  |  { externalRef?: never; id?: never;   slug: string; };

export type StreamQuality =
  | 'HD'
  | 'SD'
  | 'UHD';

export type VideoTranscriptFragment = { transcript: string } & { ' $fragmentName'?: 'VideoTranscriptFragment' };

export type WatchVideoQueryVariables = Exact<{
  lookup: MediaLookupInput;
}>;


export type WatchVideoQuery = { video: { id: string, slug: string, quality: StreamQuality, chapters: Array<{ index: number, title: string }> } & { ' $fragmentRefs'?: { 'VideoTranscriptFragment': Incremental<VideoTranscriptFragment> } } | null };

export const VideoTranscriptFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"VideoTranscript"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Video"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"transcript"}}]}}]} as unknown as DocumentNode<VideoTranscriptFragment, unknown>;
export const WatchVideoDocument = {"__meta__":{"hash":"sha256:7febeaa3b753cd7be936c36adc25c0bb20344d4de4aea2be569614257215022a","deferredFields":{"VideoTranscript":["transcript"]}},"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"WatchVideo"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"lookup"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MediaLookupInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"video"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"lookup"},"value":{"kind":"Variable","name":{"kind":"Name","value":"lookup"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"quality"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"VideoTranscript"},"directives":[{"kind":"Directive","name":{"kind":"Name","value":"defer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"label"},"value":{"kind":"StringValue","value":"transcript","block":false}}]}]},{"kind":"Field","name":{"kind":"Name","value":"chapters"},"directives":[{"kind":"Directive","name":{"kind":"Name","value":"stream"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"initialCount"},"value":{"kind":"IntValue","value":"2"}},{"kind":"Argument","name":{"kind":"Name","value":"label"},"value":{"kind":"StringValue","value":"chapters","block":false}}]}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"index"}},{"kind":"Field","name":{"kind":"Name","value":"title"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"VideoTranscript"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Video"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"transcript"}}]}}]} as unknown as DocumentNode<WatchVideoQuery, WatchVideoQueryVariables>;