import type { ExecutionResult } from 'graphql';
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
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    TrackShipment(variables: TrackShipmentQueryVariables, options?: C): Promise<ExecutionResult<TrackShipmentQuery, E>> {
      return requester<TrackShipmentQuery, TrackShipmentQueryVariables>(TrackShipmentDocument, variables, options) as Promise<ExecutionResult<TrackShipmentQuery, E>>;
    },
    LiveCheckpoints(variables: LiveCheckpointsSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<LiveCheckpointsSubscription, E>> {
      return requester<LiveCheckpointsSubscription, LiveCheckpointsSubscriptionVariables>(LiveCheckpointsDocument, variables, options) as AsyncIterable<ExecutionResult<LiveCheckpointsSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;