import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ApproveCustoms(variables: ApproveCustomsMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ApproveCustomsMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ApproveCustomsMutation>(ApproveCustomsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ApproveCustoms', 'mutation', variables);
    },
    ListCustomsShipments(variables?: ListCustomsShipmentsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListCustomsShipmentsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListCustomsShipmentsQuery>(ListCustomsShipmentsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListCustomsShipments', 'query', variables);
    },
    WatchCustoms(variables: WatchCustomsSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: WatchCustomsSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<WatchCustomsSubscription>(WatchCustomsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'WatchCustoms', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;