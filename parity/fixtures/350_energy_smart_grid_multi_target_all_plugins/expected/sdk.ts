import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MeterStatus =
  | 'DEGRADED'
  | 'OFFLINE'
  | 'ONLINE';

export type DispatchGridCurtailmentMutationVariables = Exact<{
  meterId: string | number;
  targetKw: string;
}>;


export type DispatchGridCurtailmentMutation = { dispatchCurtailment: { id: string, substationCode: string, serialNumber: string, status: MeterStatus, currentKw: string, lastReadingAt: Date } };

export type MeterCardFragment = { id: string, substationCode: string, serialNumber: string, status: MeterStatus, currentKw: string, lastReadingAt: Date };

export type ListSmartMetersQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListSmartMetersQuery = { meters: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, substationCode: string, serialNumber: string, status: MeterStatus, currentKw: string, lastReadingAt: Date } }> } };

export type MeterHistoryQueryVariables = Exact<{
  meterId: string | number;
  limit?: number | null | undefined;
}>;


export type MeterHistoryQuery = { readings: Array<{ id: string, kwh: string, capturedAt: Date }> };

export type LiveReadingSubscriptionVariables = Exact<{
  meterId: string | number;
}>;


export type LiveReadingSubscription = { liveMeterReading: { id: string, kwh: string, capturedAt: Date } };

export const MeterCardFragmentDoc = `
    fragment MeterCard on SmartMeter {
  id
  substationCode
  serialNumber
  status
  currentKw
  lastReadingAt
}
    `;
export const DispatchGridCurtailmentDocument = `
    mutation DispatchGridCurtailment($meterId: ID!, $targetKw: Decimal!) {
  dispatchCurtailment(meterId: $meterId, targetKw: $targetKw) {
    ...MeterCard
  }
}
    fragment MeterCard on SmartMeter {
  id
  substationCode
  serialNumber
  status
  currentKw
  lastReadingAt
}`;
export const ListSmartMetersDocument = `
    query ListSmartMeters($first: Int = 50) {
  meters(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...MeterCard
      }
    }
  }
}
    fragment MeterCard on SmartMeter {
  id
  substationCode
  serialNumber
  status
  currentKw
  lastReadingAt
}`;
export const MeterHistoryDocument = `
    query MeterHistory($meterId: ID!, $limit: Int = 24) {
  readings(meterId: $meterId, limit: $limit) {
    id
    kwh
    capturedAt
  }
}
    `;
export const LiveReadingDocument = `
    subscription LiveReading($meterId: ID!) {
  liveMeterReading(meterId: $meterId) {
    id
    kwh
    capturedAt
  }
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    DispatchGridCurtailment(variables: DispatchGridCurtailmentMutationVariables, options?: C): Promise<ExecutionResult<DispatchGridCurtailmentMutation, E>> {
      return requester<DispatchGridCurtailmentMutation, DispatchGridCurtailmentMutationVariables>(DispatchGridCurtailmentDocument, variables, options) as Promise<ExecutionResult<DispatchGridCurtailmentMutation, E>>;
    },
    ListSmartMeters(variables?: ListSmartMetersQueryVariables, options?: C): Promise<ExecutionResult<ListSmartMetersQuery, E>> {
      return requester<ListSmartMetersQuery, ListSmartMetersQueryVariables>(ListSmartMetersDocument, variables, options) as Promise<ExecutionResult<ListSmartMetersQuery, E>>;
    },
    MeterHistory(variables: MeterHistoryQueryVariables, options?: C): Promise<ExecutionResult<MeterHistoryQuery, E>> {
      return requester<MeterHistoryQuery, MeterHistoryQueryVariables>(MeterHistoryDocument, variables, options) as Promise<ExecutionResult<MeterHistoryQuery, E>>;
    },
    LiveReading(variables: LiveReadingSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<LiveReadingSubscription, E>> {
      return requester<LiveReadingSubscription, LiveReadingSubscriptionVariables>(LiveReadingDocument, variables, options) as AsyncIterable<ExecutionResult<LiveReadingSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;