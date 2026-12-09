/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Role =
  | 'ADMIN'
  | 'MEMBER'
  | 'VIEWER';

export type UserSummaryFragment = { id: string, name: string | null, role: Role } & { ' $fragmentName'?: 'UserSummaryFragment' };

export type GetUserQueryVariables = Exact<{
  id: string | number;
}>;


export type GetUserQuery = { user: (
    { createdAt: string }
    & { ' $fragmentRefs'?: { 'UserSummaryFragment': UserSummaryFragment } }
  ) | null };

export type ListUsersQueryVariables = Exact<{
  role?: Role | null | undefined;
}>;


export type ListUsersQuery = { users: Array<{ ' $fragmentRefs'?: { 'UserSummaryFragment': UserSummaryFragment } }> };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const UserSummaryFragmentDoc = new TypedDocumentString(`
    fragment UserSummary on User {
  id
  name
  role
}
    `, {"fragmentName":"UserSummary"}) as unknown as TypedDocumentString<UserSummaryFragment, unknown>;
export const GetUserDocument = new TypedDocumentString(`
    query GetUser($id: ID!) {
  user(id: $id) {
    ...UserSummary
    createdAt
  }
}
    fragment UserSummary on User {
  id
  name
  role
}`) as unknown as TypedDocumentString<GetUserQuery, GetUserQueryVariables>;
export const ListUsersDocument = new TypedDocumentString(`
    query ListUsers($role: Role) {
  users(role: $role) {
    ...UserSummary
  }
}
    fragment UserSummary on User {
  id
  name
  role
}`) as unknown as TypedDocumentString<ListUsersQuery, ListUsersQueryVariables>;