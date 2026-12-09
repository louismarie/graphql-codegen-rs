// React view #425 (customers)
export const DOC_425 = graphql(`
  query ListOrders425($filter: SearchFilter) {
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

export function View425() {
  return <div data-id="425" />;
}
