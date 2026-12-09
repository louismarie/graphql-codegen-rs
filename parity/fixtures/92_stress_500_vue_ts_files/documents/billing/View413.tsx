// React view #413 (billing)
export const DOC_413 = graphql(`
  query ListOrders413($filter: SearchFilter) {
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

export function View413() {
  return <div data-id="413" />;
}
