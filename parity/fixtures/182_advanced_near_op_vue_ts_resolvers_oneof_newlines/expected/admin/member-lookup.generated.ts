import * as Types from '../types';

import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AppMemberLookupOneOfType =
  {   email: string; id?: never; }
  |  { email?: never;   id: string | number; };

export type AppAdminMemberLookupQueryType_member_Member = {
  id: string,
  email: string
};

export type AppAdminMemberLookupQueryType_Query = {
  member: AppAdminMemberLookupQueryType_member_Member | null
};


export type AppAdminMemberLookupQueryVariablesType = Exact<{
  by: Types.AppMemberLookupOneOfType;
}>;


export type AppAdminMemberLookupQueryType = AppAdminMemberLookupQueryType_Query;


export const AdminMemberLookupDocumentType = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"AdminMemberLookup"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"by"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"MemberLookupOneOf"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"member"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"by"},"value":{"kind":"Variable","name":{"kind":"Name","value":"by"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}}]}}]} as unknown as DocumentNode<AppAdminMemberLookupQueryType, AppAdminMemberLookupQueryVariablesType>;