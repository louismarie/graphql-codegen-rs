// React view #493 (billing)
export const DOC_493 = graphql(`
  query ListOrders493($filter: SearchFilter) {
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

export function View493() {
  return <div data-id="493" />;
}
