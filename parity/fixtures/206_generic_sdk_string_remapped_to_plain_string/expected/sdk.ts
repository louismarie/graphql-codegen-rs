import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Currency =
  | 'EUR'
  | 'GBP'
  | 'USD';

export type GetInvoiceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetInvoiceQuery = { invoice: { id: string, total: number, currency: Currency } | null };


export const GetInvoiceDocument = `
    query GetInvoice($id: ID!) {
  invoice(id: $id) {
    id
    total
    currency
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    GetInvoice(variables: GetInvoiceQueryVariables, options?: C): Promise<ExecutionResult<GetInvoiceQuery, E>> {
      return requester<GetInvoiceQuery, GetInvoiceQueryVariables>(GetInvoiceDocument, variables, options) as Promise<ExecutionResult<GetInvoiceQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;