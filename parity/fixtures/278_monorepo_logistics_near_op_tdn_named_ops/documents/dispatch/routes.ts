import { gql } from 'graphql-tag';
export const ACTIVE_ROUTES = gql`
  query ActiveRoutes {
    activeRoutes {
      ...RouteBrief
    }
  }
`;
export const ROUTE_LEG = gql`
  query GetRouteLeg($id: ID!) {
    routeLeg(id: $id) {
      ...RouteBrief
    }
  }
`;
