// React view #473 (billing)
export const DOC_473 = graphql(`
  query ListOrders473($filter: SearchFilter) {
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

export function View473() {
  return <div data-id="473" />;
}
