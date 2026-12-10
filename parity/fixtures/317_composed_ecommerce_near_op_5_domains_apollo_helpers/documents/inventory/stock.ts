import gql from 'graphql-tag';
export const ReserveMutation = gql`
  mutation ReserveProductStock($input: ReserveStockInput!) {
    reserveStock(input: $input) {
      ...SharedProductFields
      availableQty
    }
  }
`;
