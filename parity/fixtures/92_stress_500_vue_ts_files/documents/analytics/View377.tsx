// React view #377 (analytics)
export const DOC_377 = graphql(`
  query ListOrders377($filter: SearchFilter) {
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

export function View377() {
  return <div data-id="377" />;
}
