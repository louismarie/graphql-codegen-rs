/* generated generic-sdk external */
import type { DocumentNode } from 'graphql';
import * as Operations from './ops';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetBookQueryVariables = Exact<{
  id: string | number;
}>;


export type GetBookQuery = { book: { id: string, title: string } | null };



export type Requester<C = {}> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    GetBook(variables: GetBookQueryVariables, options?: C): Promise<GetBookQuery> {
      return requester<GetBookQuery, GetBookQueryVariables>(Operations.GetBookDocument, variables, options) as Promise<GetBookQuery>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;