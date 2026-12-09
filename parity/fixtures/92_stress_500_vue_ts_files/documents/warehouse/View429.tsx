// React view #429 (warehouse)
export const DOC_429 = graphql(`
  query ListOrders429($filter: SearchFilter) {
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

export function View429() {
  return <div data-id="429" />;
}
