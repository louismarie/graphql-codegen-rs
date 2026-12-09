// React view #385 (customers)
export const DOC_385 = graphql(`
  query ListOrders385($filter: SearchFilter) {
    orders(filter: $filter) {
      id
      code
      status
      customer {
        id
        name
      }
      lines {
        id
        quantity
        product {
          sku
          title
          priceCents
        }
      }
    }
  }
`);

export function View385() {
  return <div data-id="385" />;
}
