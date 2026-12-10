import type * as Types from '../../types';

import type { DocumentNode, ExecutionResult } from 'graphql';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type InvoiceMetaFragment = { number: string, amountCents: number };

export const InvoiceMetaFragmentDoc = gql`
    fragment InvoiceMeta on Invoice {
  number
  amountCents
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {

  };
}
export type Sdk = ReturnType<typeof getSdk>;