import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Side =
  | 'BUY'
  | 'SELL';

export type FillRowFragment = { id: string, symbol: string, side: Types.Side, quantity: string, fillPrice: string, executedAt: string };

export const FillRowFragmentDoc = `
    fragment FillRow on TradeFill {
  id
  symbol
  side
  quantity
  fillPrice
  executedAt
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {

  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Fragment: {
    FillRow: 'FillRow'
  }
}