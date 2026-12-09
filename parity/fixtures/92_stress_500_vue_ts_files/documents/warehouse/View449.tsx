// React view #449 (warehouse)
export const DOC_449 = graphql(`
  query ListOrders449($filter: SearchFilter) {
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

export function View449() {
  return <div data-id="449" />;
}
