// React view #437 (analytics)
export const DOC_437 = graphql(`
  query ListOrders437($filter: SearchFilter) {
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

export function View437() {
  return <div data-id="437" />;
}
