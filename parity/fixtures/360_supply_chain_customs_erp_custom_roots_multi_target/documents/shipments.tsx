import { graphql } from '../gql';
export const ShipFrag = graphql(/* GraphQL */ `fragment ShipmentCard on ContainerShipment { id originPort destinationPort grossWeight status eta }`);
export const ListShip = graphql(/* GraphQL */ `
  query ListCustomsShipments($first: Int = 25) {
    shipments(first: $first) { totalCount pageInfo { hasNextPage endCursor } edges { cursor node { ...ShipmentCard } } }
  }
`);
