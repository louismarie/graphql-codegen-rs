import { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** Status enum description */
export type Status =
  /** Active state with """quotes""" */
  | 'ACTIVE'
  /** Archived — done */
  | 'ARCHIVED';

export type BlockAndUnicodeQueryVariables = Exact<{ [key: string]: never; }>;


export type BlockAndUnicodeQuery = { greet: string, status: Status, u: string };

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

export const BlockAndUnicodeDocument = new TypedDocumentString(`
    query BlockAndUnicode {
  greet(msg: """
  hello
    indented
  world
  """)
  u: greet(msg: "A😀😀B")
  status
}
    `) as unknown as TypedDocumentString<BlockAndUnicodeQuery, BlockAndUnicodeQueryVariables>;