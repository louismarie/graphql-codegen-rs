// React view #397 (analytics)
export const DOC_397 = graphql(`
  query ListOrders397($filter: SearchFilter) {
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

export function View397() {
  return <div data-id="397" />;
}
