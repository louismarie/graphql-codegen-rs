// React view #433 (billing)
export const DOC_433 = graphql(`
  query ListOrders433($filter: SearchFilter) {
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

export function View433() {
  return <div data-id="433" />;
}
