import type { Observable } from './observable';
import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PointFieldsFragment = { ts: number, value: number };

export type GetSeriesQueryVariables = Exact<{
  id: string | number;
}>;


export type GetSeriesQuery = { series: { id: string, points: Array<{ ts: number, value: number }> } | null };

export type PushPointMutationVariables = Exact<{
  seriesId: string | number;
  value: number;
}>;


export type PushPointMutation = { pushPoint: { ts: number, value: number } };

export type StreamPointsSubscriptionVariables = Exact<{
  seriesId: string | number;
}>;


export type StreamPointsSubscription = { onPoint: { ts: number, value: number } };

export const PointFieldsFragmentDoc = `
    fragment PointFields on MetricPoint {
  ts
  value
}
    `;
export const GetSeriesDocument = `
    query GetSeries($id: ID!) {
  series(id: $id) {
    id
    points {
      ...PointFields
    }
  }
}
    fragment PointFields on MetricPoint {
  ts
  value
}`;
export const PushPointDocument = `
    mutation PushPoint($seriesId: ID!, $value: Float!) {
  pushPoint(seriesId: $seriesId, value: $value) {
    ...PointFields
  }
}
    fragment PointFields on MetricPoint {
  ts
  value
}`;
export const StreamPointsDocument = `
    subscription StreamPoints($seriesId: ID!) {
  onPoint(seriesId: $seriesId) {
    ...PointFields
  }
}
    fragment PointFields on MetricPoint {
  ts
  value
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | Observable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    GetSeries(variables: GetSeriesQueryVariables, options?: C): Promise<ExecutionResult<GetSeriesQuery, E>> {
      return requester<GetSeriesQuery, GetSeriesQueryVariables>(GetSeriesDocument, variables, options) as Promise<ExecutionResult<GetSeriesQuery, E>>;
    },
    PushPoint(variables: PushPointMutationVariables, options?: C): Promise<ExecutionResult<PushPointMutation, E>> {
      return requester<PushPointMutation, PushPointMutationVariables>(PushPointDocument, variables, options) as Promise<ExecutionResult<PushPointMutation, E>>;
    },
    StreamPoints(variables: StreamPointsSubscriptionVariables, options?: C): Observable<ExecutionResult<StreamPointsSubscription, E>> {
      return requester<StreamPointsSubscription, StreamPointsSubscriptionVariables>(StreamPointsDocument, variables, options) as Observable<ExecutionResult<StreamPointsSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;