import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FetchSeatUsageQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchSeatUsageQuery = { organization: { id: string, seatLimit: number, activeSeats: number, overageSeats: number } | null };


export const FetchSeatUsageDocument = `
    query FetchSeatUsage($id: ID!) {
  organization(id: $id) {
    id
    seatLimit
    activeSeats
    overageSeats
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    FetchSeatUsage(variables: FetchSeatUsageQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<FetchSeatUsageQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<FetchSeatUsageQuery>({ document: FetchSeatUsageDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'FetchSeatUsage', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Query: {
    FetchSeatUsage: 'FetchSeatUsage'
  }
}