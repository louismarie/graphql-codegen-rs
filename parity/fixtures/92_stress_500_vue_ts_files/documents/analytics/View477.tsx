// React view #477 (analytics)
export const DOC_477 = graphql(`
  query ListOrders477($filter: SearchFilter) {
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

export function View477() {
  return <div data-id="477" />;
}
