import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type TrackShipmentQueryVariables = Exact<{
  id: string | number;
}>;


export type TrackShipmentQuery = { shipment: { id: string, trackingCode: string, carrier: string } | null };


export const TrackShipmentDocument = `
    query TrackShipment($id: ID!) {
  shipment(id: $id) {
    ...ShipmentCore
  }
}
    fragment ShipmentCore on Shipment {
  id
  trackingCode
  ...CarrierFields
}
fragment CarrierFields on Shipment {
  carrier
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    TrackShipment(variables: TrackShipmentQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: TrackShipmentQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<TrackShipmentQuery>(TrackShipmentDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'TrackShipment', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;