import { gql } from 'graphql-tag';
export const GET_ORDER = gql`
  query GetOrderDetail($id: ID!) {
    order(id: $id) {
      ...OrderSummary
    }
  }
`;
