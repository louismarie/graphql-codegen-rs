import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type InvoiceState =
  | 'DRAFT'
  | 'OPEN'
  | 'PAID'
  | 'VOID';

export type FetchInvoiceQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchInvoiceQuery = { invoice: { id: string, number: string, state: Types.InvoiceState, total: string, issuedAt: string } | null };


export const FetchInvoiceDocument = `
    query FetchInvoice($id: ID!) {
  invoice(id: $id) {
    id
    number
    state
    total
    issuedAt
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    FetchInvoice(variables: FetchInvoiceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FetchInvoiceQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FetchInvoiceQuery>({ document: FetchInvoiceDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'FetchInvoice', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Query: {
    FetchInvoice: 'FetchInvoice'
  }
}