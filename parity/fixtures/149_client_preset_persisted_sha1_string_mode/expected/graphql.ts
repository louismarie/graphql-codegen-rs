/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProfileChipFragment = { id: string, displayName: string } & { ' $fragmentName'?: 'ProfileChipFragment' };

export type GetProfileQueryVariables = Exact<{
  id: string | number;
}>;


export type GetProfileQuery = { profile: (
    { bio: string | null }
    & { ' $fragmentRefs'?: { 'ProfileChipFragment': ProfileChipFragment } }
  ) | null };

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
export const ProfileChipFragmentDoc = new TypedDocumentString(`
    fragment ProfileChip on Profile {
  id
  displayName
}
    `, {"fragmentName":"ProfileChip"}) as unknown as TypedDocumentString<ProfileChipFragment, unknown>;
export const GetProfileDocument = {"__meta__":{"id":"6db833e9d1fed218d518f2920a8f1551297909d9"}} as unknown as TypedDocumentString<GetProfileQuery, GetProfileQueryVariables>;