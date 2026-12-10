import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    SubmitDeskOrder(variables: SubmitDeskOrderMutationVariables, options?: C): Promise<ExecutionResult<SubmitDeskOrderMutation, E>> {
      return requester<SubmitDeskOrderMutation, SubmitDeskOrderMutationVariables>(SubmitDeskOrderDocument, variables, options) as Promise<ExecutionResult<SubmitDeskOrderMutation, E>>;
    },
    ListDeskFills(variables: ListDeskFillsQueryVariables, options?: C): Promise<ExecutionResult<ListDeskFillsQuery, E>> {
      return requester<ListDeskFillsQuery, ListDeskFillsQueryVariables>(ListDeskFillsDocument, variables, options) as Promise<ExecutionResult<ListDeskFillsQuery, E>>;
    },
    WatchMarketTape(variables: WatchMarketTapeSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchMarketTapeSubscription, E>> {
      return requester<WatchMarketTapeSubscription, WatchMarketTapeSubscriptionVariables>(WatchMarketTapeDocument, variables, options) as AsyncIterable<ExecutionResult<WatchMarketTapeSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;