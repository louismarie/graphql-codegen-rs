// React view #445 (customers)
export const DOC_445 = graphql(`
  query ListOrders445($filter: SearchFilter) {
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

export function View445() {
  return <div data-id="445" />;
}
