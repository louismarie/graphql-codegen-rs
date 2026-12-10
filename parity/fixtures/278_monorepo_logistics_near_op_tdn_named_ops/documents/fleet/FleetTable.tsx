import { gql } from 'graphql-tag';
export const LIST_FLEET = gql`
  query ListFleet($state: FleetState) {
    vehicles(state: $state) {
      ...VehicleBrief
    }
  }
`;
