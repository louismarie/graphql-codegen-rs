// React view #497 (analytics)
export const DOC_497 = graphql(`
  query ListOrders497($filter: SearchFilter) {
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

export function View497() {
  return <div data-id="497" />;
}
