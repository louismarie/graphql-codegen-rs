// React view #457 (analytics)
export const DOC_457 = graphql(`
  query ListOrders457($filter: SearchFilter) {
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

export function View457() {
  return <div data-id="457" />;
}
