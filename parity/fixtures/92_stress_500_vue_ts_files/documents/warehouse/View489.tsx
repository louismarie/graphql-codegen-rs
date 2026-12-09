// React view #489 (warehouse)
export const DOC_489 = graphql(`
  query ListOrders489($filter: SearchFilter) {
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

export function View489() {
  return <div data-id="489" />;
}
