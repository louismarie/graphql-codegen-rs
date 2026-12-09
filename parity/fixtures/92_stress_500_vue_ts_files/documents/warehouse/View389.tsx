// React view #389 (warehouse)
export const DOC_389 = graphql(`
  query ListOrders389($filter: SearchFilter) {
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

export function View389() {
  return <div data-id="389" />;
}
