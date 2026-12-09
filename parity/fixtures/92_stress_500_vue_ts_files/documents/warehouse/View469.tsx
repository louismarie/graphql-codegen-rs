// React view #469 (warehouse)
export const DOC_469 = graphql(`
  query ListOrders469($filter: SearchFilter) {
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

export function View469() {
  return <div data-id="469" />;
}
