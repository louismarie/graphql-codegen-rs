import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type NodeCore_Article_Fragment = { createdAt: string, displayLabel: string, nodeId: string };

type NodeCore_Author_Fragment = { displayLabel: string, nodeId: string };

type NodeCore_Video_Fragment = { createdAt: string, displayLabel: string, nodeId: string };

export type NodeCoreFragment =
  | NodeCore_Article_Fragment
  | NodeCore_Author_Fragment
  | NodeCore_Video_Fragment
;

type PublishableMeta_Article_Fragment = { published: boolean, displayLabel: string, parent: { parentId: string, displayLabel: string } | null };

type PublishableMeta_Video_Fragment = { published: boolean, displayLabel: string, parent: { parentId: string, displayLabel: string } | null };

export type PublishableMetaFragment =
  | PublishableMeta_Article_Fragment
  | PublishableMeta_Video_Fragment
;

export type InspectDiamondNodeQueryVariables = Exact<{
  id: string | number;
}>;


export type InspectDiamondNodeQuery = { node:
    | { body: string, id: string, published: boolean, createdAt: string, displayLabel: string, nodeId: string, author: { name: string, bio: string | null }, parent: { id: string, parentBody: string, parentId: string, displayLabel: string } | null }
    | { id: string, displayLabel: string, nodeId: string, parent: { id: string, parentBio: string | null } | null }
    | { durationSec: number, id: string, published: boolean, createdAt: string, displayLabel: string, nodeId: string, parent:
        | { id: string, parentBody: string, parentId: string, displayLabel: string }
        | { id: string, parentBio: string | null, parentId: string, displayLabel: string }
        | { id: string, parentId: string, displayLabel: string }
       | null }
   | null, publishables: Array<
    | { body: string, published: boolean, displayLabel: string, parent: { parentId: string, displayLabel: string } | null }
    | { durationSec: number, published: boolean, displayLabel: string, parent: { parentId: string, displayLabel: string } | null }
  > };

export const NodeCoreFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"NodeCore"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Node"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"nodeId"},"name":{"kind":"Name","value":"id"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"NamedNode"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"displayLabel"},"name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Timestamped"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}}]} as unknown as DocumentNode<NodeCoreFragment, unknown>;
export const PublishableMetaFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublishableMeta"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publishable"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"displayLabel"},"name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"published"}},{"kind":"Field","name":{"kind":"Name","value":"parent"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"parentId"},"name":{"kind":"Name","value":"id"}},{"kind":"Field","alias":{"kind":"Name","value":"displayLabel"},"name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<PublishableMetaFragment, unknown>;
export const InspectDiamondNodeDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"InspectDiamondNode"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"node"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"NodeCore"}},{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"parent"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Article"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"parentBody"},"name":{"kind":"Name","value":"body"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Author"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"parentBio"},"name":{"kind":"Name","value":"bio"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Article"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublishableMeta"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"bio"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Video"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublishableMeta"}},{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"publishables"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PublishableMeta"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Article"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"body"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Video"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"durationSec"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"NodeCore"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Node"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"nodeId"},"name":{"kind":"Name","value":"id"}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"NamedNode"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"displayLabel"},"name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Timestamped"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PublishableMeta"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Publishable"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"displayLabel"},"name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"published"}},{"kind":"Field","name":{"kind":"Name","value":"parent"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","alias":{"kind":"Name","value":"parentId"},"name":{"kind":"Name","value":"id"}},{"kind":"Field","alias":{"kind":"Name","value":"displayLabel"},"name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<InspectDiamondNodeQuery, InspectDiamondNodeQueryVariables>;