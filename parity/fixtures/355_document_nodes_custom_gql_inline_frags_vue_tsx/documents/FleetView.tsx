import { gql } from 'graphql-tag';
export const FLEET_Q = gql`
  query LoadRobotFleet($first: Int = 10) {
    fleet(first: $first) { totalCount edges { cursor node { ...BotFull } } }
  }
`;
