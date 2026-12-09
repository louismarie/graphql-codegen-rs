// React view #441 (catalog)
export const DOC_441 = graphql(`
  query ListOrders441($filter: SearchFilter) {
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

export function View441() {
  return <div data-id="441" />;
}
