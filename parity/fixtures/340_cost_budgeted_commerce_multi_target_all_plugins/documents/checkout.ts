import { graphql } from '../gql';
export const OrderDoc = graphql(/* GraphQL */ `
  mutation PlaceCostOrder($productId: ID!, $payment: CheckoutPaymentInput!) {
    placeQuickOrder(productId: $productId, payment: $payment) { ...ProdCard }
  }
`);
