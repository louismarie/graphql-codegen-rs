// React view #453 (billing)
export const DOC_453 = graphql(`
  query ListOrders453($filter: SearchFilter) {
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

export function View453() {
  return <div data-id="453" />;
}
