import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FreightMode =
  | 'AIR'
  | 'OCEAN'
  | 'RAIL'
  | 'ROAD';

export type CheckpointRowFragment = { location: string, recordedAt: string, status: string };

export type TrackShipmentQueryVariables = Exact<{
  trackingId: string | number;
}>;


export type TrackShipmentQuery = { shipment: { trackingId: string, mode: FreightMode, weightKg: number, hsCode: string, estimatedDutyUsd: number, delivered: boolean, carrier: { scac: string, name: string }, checkpoints: Array<{ location: string, recordedAt: string, status: string }> } | null };

export type LiveCheckpointsSubscriptionVariables = Exact<{
  trackingId: string | number;
}>;


export type LiveCheckpointsSubscription = { shipmentCheckpoints: { location: string, recordedAt: string, status: string } };

export const CheckpointRowFragmentDoc = `
    fragment CheckpointRow on Checkpoint {
  location
  recordedAt
  status
}
    `;
export const TrackShipmentDocument = `
    query TrackShipment($trackingId: ID!) {
  shipment(trackingId: $trackingId) {
    trackingId
    mode
    weightKg
    hsCode
    estimatedDutyUsd
    delivered
    carrier {
      scac
      name
    }
    checkpoints {
      ...CheckpointRow
    }
  }
}
    fragment CheckpointRow on Checkpoint {
  location
  recordedAt
  status
}`;
export const LiveCheckpointsDocument = `
    subscription LiveCheckpoints($trackingId: ID!) {
  shipmentCheckpoints(trackingId: $trackingId) {
    ...CheckpointRow
  }
}
    fragment CheckpointRow on Checkpoint {
  location
  recordedAt
  status
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    TrackShipment(variables: TrackShipmentQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: TrackShipmentQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<TrackShipmentQuery>(TrackShipmentDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'TrackShipment', 'query', variables);
    },
    LiveCheckpoints(variables: LiveCheckpointsSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: LiveCheckpointsSubscription; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<LiveCheckpointsSubscription>(LiveCheckpointsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'LiveCheckpoints', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;