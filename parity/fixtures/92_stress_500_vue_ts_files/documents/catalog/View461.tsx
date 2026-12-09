// React view #461 (catalog)
export const DOC_461 = graphql(`
  query ListOrders461($filter: SearchFilter) {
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

export function View461() {
  return <div data-id="461" />;
}
