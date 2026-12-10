import type * as Types from '../../types';

import type { DocumentNode, ExecutionResult } from 'graphql';
import gql from 'graphql-tag';
import { InvoiceMetaFragmentDoc } from '../../shared/__generated__/invoice-meta.sdk';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetInvoiceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetInvoiceQuery = { invoice: { id: string, number: string, amountCents: number } | null };


export const GetInvoiceDocument = gql`
    query GetInvoice($id: ID!) {
  invoice(id: $id) {
    id
    ...InvoiceMeta
  }
}
    ${InvoiceMetaFragmentDoc}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    GetInvoice(variables: GetInvoiceQueryVariables, options?: C): Promise<ExecutionResult<GetInvoiceQuery, E>> {
      return requester<GetInvoiceQuery, GetInvoiceQueryVariables>(GetInvoiceDocument, variables, options) as Promise<ExecutionResult<GetInvoiceQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;