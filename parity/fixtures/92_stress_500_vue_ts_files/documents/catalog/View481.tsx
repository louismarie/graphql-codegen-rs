// React view #481 (catalog)
export const DOC_481 = graphql(`
  query ListOrders481($filter: SearchFilter) {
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

export function View481() {
  return <div data-id="481" />;
}
