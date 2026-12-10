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

export type SubmitDeskOrderMutationVariables = Exact<{
  symbol: string;
  side: Side;
  quantity: string;
  pricing: OrderPriceInput;
}>;


export type SubmitDeskOrderMutation = { submitOrder: { id: string, symbol: string, side: Side, quantity: string, fillPrice: string, executedAt: Date } };

export type FillSummaryFragment = { id: string, symbol: string, side: Side, quantity: string, fillPrice: string, executedAt: Date };

export type ListDeskFillsQueryVariables = Exact<{
  symbol: string;
  first?: number | null | undefined;
}>;


export type ListDeskFillsQuery = { fills: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, symbol: string, side: Side, quantity: string, fillPrice: string, executedAt: Date } }> } };

export type WatchMarketTapeSubscriptionVariables = Exact<{
  symbol: string;
}>;


export type WatchMarketTapeSubscription = { tape: { id: string, symbol: string, side: Side, quantity: string, fillPrice: string, executedAt: Date } };

export const FillSummaryFragmentDoc = `
    fragment FillSummary on TradeFill {
  id
  symbol
  side
  quantity
  fillPrice
  executedAt
}
    `;
export const SubmitDeskOrderDocument = `
    mutation SubmitDeskOrder($symbol: String!, $side: Side!, $quantity: Decimal!, $pricing: OrderPriceInput!) {
  submitOrder(
    symbol: $symbol
    side: $side
    quantity: $quantity
    pricing: $pricing
  ) {
    ...FillSummary
  }
}
    fragment FillSummary on TradeFill {
  id
  symbol
  side
  quantity
  fillPrice
  executedAt
}`;
export const ListDeskFillsDocument = `
    query ListDeskFills($symbol: String!, $first: Int = 50) {
  fills(symbol: $symbol, first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...FillSummary
      }
    }
  }
}
    fragment FillSummary on TradeFill {
  id
  symbol
  side
  quantity
  fillPrice
  executedAt
}`;
export const WatchMarketTapeDocument = `
    subscription WatchMarketTape($symbol: String!) {
  tape(symbol: $symbol) {
    ...FillSummary
  }
}
    fragment FillSummary on TradeFill {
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
    SubmitDeskOrder(variables: SubmitDeskOrderMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: SubmitDeskOrderMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<SubmitDeskOrderMutation>(SubmitDeskOrderDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'SubmitDeskOrder', 'mutation', variables);
    },
    ListDeskFills(variables: ListDeskFillsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListDeskFillsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListDeskFillsQuery>(ListDeskFillsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListDeskFills', 'query', variables);
    },
    WatchMarketTape(variables: WatchMarketTapeSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchMarketTapeSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchMarketTapeSubscription>(WatchMarketTapeDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchMarketTape', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;