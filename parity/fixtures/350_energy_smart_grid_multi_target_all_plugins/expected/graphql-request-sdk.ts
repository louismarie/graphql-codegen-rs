import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    DispatchGridCurtailment(variables: DispatchGridCurtailmentMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: DispatchGridCurtailmentMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<DispatchGridCurtailmentMutation>(DispatchGridCurtailmentDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'DispatchGridCurtailment', 'mutation', variables);
    },
    ListSmartMeters(variables?: ListSmartMetersQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListSmartMetersQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListSmartMetersQuery>(ListSmartMetersDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListSmartMeters', 'query', variables);
    },
    MeterHistory(variables: MeterHistoryQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: MeterHistoryQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<MeterHistoryQuery>(MeterHistoryDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'MeterHistory', 'query', variables);
    },
    LiveReading(variables: LiveReadingSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LiveReadingSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LiveReadingSubscription>(LiveReadingDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LiveReading', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;