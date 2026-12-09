// React view #465 (customers)
export const DOC_465 = graphql(`
  query ListOrders465($filter: SearchFilter) {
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

export function View465() {
  return <div data-id="465" />;
}
