import * as Types from '../types';

import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AppListMembersPageQueryType_members_Member_profile_Profile = {
  bio: string | null,
  avatarUrl: string | null
};

export type AppListMembersPageQueryType_members_Member = {
  id: string,
  email: string,
  profile: AppListMembersPageQueryType_members_Member_profile_Profile | null
};

export type AppListMembersPageQueryType_Query = {
  members: Array<AppListMembersPageQueryType_members_Member>
};


export type AppListMembersPageQueryVariablesType = Exact<{ [key: string]: never; }>;


export type AppListMembersPageQueryType = AppListMembersPageQueryType_Query;


export const ListMembersPageDocumentType = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"ListMembersPage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"profile"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"ProfileBits"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"ProfileBits"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Profile"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"bio"}},{"kind":"Field","name":{"kind":"Name","value":"avatarUrl"}}]}}]} as unknown as DocumentNode<AppListMembersPageQueryType, AppListMembersPageQueryVariablesType>;