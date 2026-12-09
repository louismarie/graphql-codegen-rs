// React view #405 (customers)
export const DOC_405 = graphql(`
  query ListOrders405($filter: SearchFilter) {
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

export function View405() {
  return <div data-id="405" />;
}
