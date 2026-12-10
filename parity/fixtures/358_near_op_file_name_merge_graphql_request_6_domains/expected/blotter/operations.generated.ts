import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Side =
  | 'BUY'
  | 'SELL';

export type BlotterFillsQueryVariables = Exact<{
  symbol: string;
}>;


export type BlotterFillsQuery = { fills: { totalCount: number, edges: Array<{ cursor: string, node: { id: string, symbol: string, side: Types.Side, quantity: string, fillPrice: string, executedAt: string } }> } };


export const BlotterFillsDocument = `
    query BlotterFills($symbol: String!) {
  fills(symbol: $symbol, first: 50) {
    totalCount
    edges {
      cursor
      node {
        ...FillRow
      }
    }
  }
}
    fragment FillRow on TradeFill {
  id
  symbol
  side
  quantity
  fillPrice
  executedAt
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    BlotterFills(variables: BlotterFillsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: BlotterFillsQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<BlotterFillsQuery>(BlotterFillsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'BlotterFills', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Query: {
    BlotterFills: 'BlotterFills'
  }
}