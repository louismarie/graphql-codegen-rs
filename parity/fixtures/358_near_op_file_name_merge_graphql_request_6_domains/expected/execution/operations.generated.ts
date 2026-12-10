import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderPriceInput =
  {   limitPrice: string; marketOrder?: never; stopTrigger?: never; }
  |  { limitPrice?: never;   marketOrder: boolean; stopTrigger?: never; }
  |  { limitPrice?: never; marketOrder?: never;   stopTrigger: string; };

export type Side =
  | 'BUY'
  | 'SELL';

export type DeskSubmitOrderMutationVariables = Exact<{
  symbol: string;
  side: Types.Side;
  quantity: string;
  pricing: Types.OrderPriceInput;
}>;


export type DeskSubmitOrderMutation = { submitOrder: { id: string, symbol: string, side: Types.Side, quantity: string, fillPrice: string, executedAt: string } };


export const DeskSubmitOrderDocument = `
    mutation DeskSubmitOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {
  submitOrder(
    symbol: $symbol
    side: $side
    quantity: $quantity
    pricing: $pricing
  ) {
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
    DeskSubmitOrder(variables: DeskSubmitOrderMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: DeskSubmitOrderMutation; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<DeskSubmitOrderMutation>(DeskSubmitOrderDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'DeskSubmitOrder', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Mutation: {
    DeskSubmitOrder: 'DeskSubmitOrder'
  }
}