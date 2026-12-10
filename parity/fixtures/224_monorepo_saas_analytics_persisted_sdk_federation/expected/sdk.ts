/* analytics monorepo generated */
import { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type LoadSeriesQueryVariables = Exact<{
  since: string;
}>;


export type LoadSeriesQuery = { series: Array<
    | { __typename: 'CounterSeries', total: bigint, recordedAt: Date, id: string, name: string }
    | { __typename: 'GaugeSeries', current: number, recordedAt: Date, id: string, name: string }
  > };


export const LoadSeriesDocument = `
    query LoadSeries($since: DateTime!) {
  series(since: $since) {
    __typename
    id
    name
    ... on CounterSeries {
      total
      recordedAt
    }
    ... on GaugeSeries {
      current
      recordedAt
    }
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    LoadSeries(variables: LoadSeriesQueryVariables, options?: C): Promise<ExecutionResult<LoadSeriesQuery, E>> {
      return requester<LoadSeriesQuery, LoadSeriesQueryVariables>(LoadSeriesDocument, variables, options) as Promise<ExecutionResult<LoadSeriesQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;