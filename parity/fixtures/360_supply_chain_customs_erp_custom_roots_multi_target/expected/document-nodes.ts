import { gql } from '@apollo/client';
export const ErpFragShipmentCardDoc = /*#__PURE__*/ gql`
    fragment ShipmentCard on ContainerShipment {
  id
  originPort
  destinationPort
  grossWeight
  status
  eta
}
    `;
export const ErpApproveCustomsDoc = /*#__PURE__*/ gql`
    mutation ApproveCustoms($shipmentId: ID!, $note: String) {
  clearCustoms(shipmentId: $shipmentId, inspectorNote: $note) {
    ...ShipmentCard
  }
}
    ${ErpFragShipmentCardDoc}`;
export const ErpListCustomsShipmentsDoc = /*#__PURE__*/ gql`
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
    ${ErpFragShipmentCardDoc}`;
export const ErpWatchCustomsDoc = /*#__PURE__*/ gql`
    subscription WatchCustoms($shipmentId: ID!) {
  customsStatusStream(shipmentId: $shipmentId) {
    ...ShipmentCard
  }
}
    ${ErpFragShipmentCardDoc}`;