export const ORDER_MUT = /* GraphQL */ `
  mutation SubmitQuickOrder($productId: ID!, $payment: CheckoutPaymentInput!) {
    placeQuickOrder(productId: $productId, payment: $payment) { ...SharedProd }
  }
`;
