import type * as Types from '../types.js';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FetchInvoiceQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchInvoiceQuery = { invoice: { id: string, number: string, amountCents: number } | null };

export type VoidInvoiceMutationVariables = Exact<{
  id: string | number;
}>;


export type VoidInvoiceMutation = { voidInvoice: { id: string, number: string, amountCents: number } };


export const FetchInvoiceDocument = `
    query FetchInvoice($id: ID!) {
  invoice(id: $id) {
    ...InvoiceSummary
  }
}
    fragment InvoiceSummary on Invoice {
  id
  number
  amountCents
}`;
export const VoidInvoiceDocument = `
    mutation VoidInvoice($id: ID!) {
  voidInvoice(id: $id) {
    ...InvoiceSummary
  }
}
    fragment InvoiceSummary on Invoice {
  id
  number
  amountCents
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    FetchInvoice(variables: FetchInvoiceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: FetchInvoiceQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<FetchInvoiceQuery>(FetchInvoiceDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'FetchInvoice', 'query', variables);
    },
    VoidInvoice(variables: VoidInvoiceMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: VoidInvoiceMutation; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<VoidInvoiceMutation>(VoidInvoiceDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'VoidInvoice', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Query: {
    FetchInvoice: 'FetchInvoice' as const
  },
  Mutation: {
    VoidInvoice: 'VoidInvoice' as const
  }
}