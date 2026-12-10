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

export type LookupFillQueryVariables = Exact<{
  id: string | number;
}>;


export type LookupFillQuery = { fill: { id: string, symbol: string, side: Types.Side, quantity: string, fillPrice: string, executedAt: string } | null };


export const LookupFillDocument = `
    query LookupFill($id: ID!) {
  fill(id: $id) {
    ...FillRow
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
    LookupFill(variables: LookupFillQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LookupFillQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LookupFillQuery>(LookupFillDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LookupFill', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Query: {
    LookupFill: 'LookupFill'
  }
}