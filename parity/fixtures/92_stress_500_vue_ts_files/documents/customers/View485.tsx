// React view #485 (customers)
export const DOC_485 = graphql(`
  query ListOrders485($filter: SearchFilter) {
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

export function View485() {
  return <div data-id="485" />;
}
