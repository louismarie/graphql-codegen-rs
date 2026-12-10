import { Observable } from './observable';
import { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LiveQuoteQueryVariables = Exact<{
  symbol: string;
}>;


export type LiveQuoteQuery = { quote: { symbol: string, price: number } };

export type WatchTickerSubscriptionVariables = Exact<{
  symbols: Array<string> | string;
}>;


export type WatchTickerSubscription = { ticker: { symbol: string, price: number } };


export const LiveQuoteDocument = `
    query LiveQuote($symbol: String!) @live {
  quote(symbol: $symbol) {
    symbol
    price
  }
}
    `;
export const WatchTickerDocument = `
    subscription WatchTicker($symbols: [String!]!) {
  ticker(symbols: $symbols) {
    symbol
    price
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | Observable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    LiveQuote(variables: LiveQuoteQueryVariables, options?: C): Observable<ExecutionResult<LiveQuoteQuery, E>> {
      return requester<LiveQuoteQuery, LiveQuoteQueryVariables>(LiveQuoteDocument, variables, options) as Observable<ExecutionResult<LiveQuoteQuery, E>>;
    },
    WatchTicker(variables: WatchTickerSubscriptionVariables, options?: C): Observable<ExecutionResult<WatchTickerSubscription, E>> {
      return requester<WatchTickerSubscription, WatchTickerSubscriptionVariables>(WatchTickerDocument, variables, options) as Observable<ExecutionResult<WatchTickerSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;