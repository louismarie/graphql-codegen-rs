import { gql } from '@apollo/client';
export const ORDER_PAGE_QUERY = gql`
  query ReactOrderPage($id: ID!) {
    order(id: $id) {
      id
      status
      buyer {
        ...SharedUserCard
      }
    }
  }
`;
