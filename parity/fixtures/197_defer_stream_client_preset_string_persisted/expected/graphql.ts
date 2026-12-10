/* eslint-disable */
import { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PostBodyFragment = { body: string } & { ' $fragmentName'?: 'PostBodyFragment' };

export type ReadPostQueryVariables = Exact<{
  id: string | number;
}>;


export type ReadPostQuery = { post: { id: string, title: string, comments: Array<{ id: string, text: string }> } & { ' $fragmentRefs'?: { 'PostBodyFragment': Incremental<PostBodyFragment> } } };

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
export const PostBodyFragmentDoc = new TypedDocumentString(`
    fragment PostBody on Post {
  body
}
    `, {"fragmentName":"PostBody"}) as unknown as TypedDocumentString<PostBodyFragment, unknown>;
export const ReadPostDocument = new TypedDocumentString(`
    query ReadPost($id: ID!) {
  post(id: $id) {
    id
    title
    ...PostBody @defer(label: "postBody")
    comments @stream(initialCount: 5, label: "comments") {
      id
      text
    }
  }
}
    fragment PostBody on Post {
  body
}`, {"hash":"sha256:3e31d02707ba4a4f02b35fcf362c37baba0d76c07cbc0b5a2316c9a9d887a936","deferredFields":{"PostBody":["body"]}}) as unknown as TypedDocumentString<ReadPostQuery, ReadPostQueryVariables>;