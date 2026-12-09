/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GlobalSearchQueryVariables = Exact<{
  q: string;
}>;


export type GlobalSearchQuery = { search: Array<
    | { __typename: 'Order', totalCents: number, id: string }
    | { __typename: 'User', name: string, id: string }
  > };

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

export const GlobalSearchDocument = {"__meta__":{"documentId":"sha256:1d29731acf997c91fc3e26cf358aeb0a8dfcdb3d9ac8c1b8dc979135e38352c0"}} as unknown as TypedDocumentString<GlobalSearchQuery, GlobalSearchQueryVariables>;