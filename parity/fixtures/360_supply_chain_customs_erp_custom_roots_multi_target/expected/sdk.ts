import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CustomsStatus =
  | 'CLEARED'
  | 'DECLARED'
  | 'HELD'
  | 'INSPECTION';

export type ApproveCustomsMutationVariables = Exact<{
  shipmentId: string | number;
  note?: string | null | undefined;
}>;


export type ApproveCustomsMutation = { clearCustoms: { id: string, originPort: string, destinationPort: string, grossWeight: number, status: CustomsStatus, eta: Date } };

export type ShipmentCardFragment = { id: string, originPort: string, destinationPort: string, grossWeight: number, status: CustomsStatus, eta: Date };

export type ListCustomsShipmentsQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListCustomsShipmentsQuery = { shipments: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, originPort: string, destinationPort: string, grossWeight: number, status: CustomsStatus, eta: Date } }> } };

export type WatchCustomsSubscriptionVariables = Exact<{
  shipmentId: string | number;
}>;


export type WatchCustomsSubscription = { customsStatusStream: { id: string, originPort: string, destinationPort: string, grossWeight: number, status: CustomsStatus, eta: Date } };

export const ShipmentCardFragmentDoc = `
    fragment ShipmentCard on ContainerShipment {
  id
  originPort
  destinationPort
  grossWeight
  status
  eta
}
    `;
export const ApproveCustomsDocument = `
    mutation ApproveCustoms($shipmentId: ID!, $note: String) {
  clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) {
    ...ShipmentCard
  }
}
    fragment ShipmentCard on ContainerShipment {
  id
  originPort
  destinationPort
  grossWeight
  status
  eta
}`;
export const ListCustomsShipmentsDocument = `
    query ListCustomsShipments($first: Int = 25) {
  shipments(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...ShipmentCard
      }
    }
  }
}
    fragment ShipmentCard on ContainerShipment {
  id
  originPort
  destinationPort
  grossWeight
  status
  eta
}`;
export const WatchCustomsDocument = `
    subscription WatchCustoms($shipmentId: ID!) {
  customsStatusStream(shipmentId: $shipmentId) {
    ...ShipmentCard
  }
}
    fragment ShipmentCard on ContainerShipment {
  id
  originPort
  destinationPort
  grossWeight
  status
  eta
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    ApproveCustoms(variables: ApproveCustomsMutationVariables, options?: C): Promise<ExecutionResult<ApproveCustomsMutation, E>> {
      return requester<ApproveCustomsMutation, ApproveCustomsMutationVariables>(ApproveCustomsDocument, variables, options) as Promise<ExecutionResult<ApproveCustomsMutation, E>>;
    },
    ListCustomsShipments(variables?: ListCustomsShipmentsQueryVariables, options?: C): Promise<ExecutionResult<ListCustomsShipmentsQuery, E>> {
      return requester<ListCustomsShipmentsQuery, ListCustomsShipmentsQueryVariables>(ListCustomsShipmentsDocument, variables, options) as Promise<ExecutionResult<ListCustomsShipmentsQuery, E>>;
    },
    WatchCustoms(variables: WatchCustomsSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchCustomsSubscription, E>> {
      return requester<WatchCustomsSubscription, WatchCustomsSubscriptionVariables>(WatchCustomsDocument, variables, options) as AsyncIterable<ExecutionResult<WatchCustomsSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;