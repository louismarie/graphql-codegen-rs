// React view #401 (catalog)
export const DOC_401 = graphql(`
  query ListOrders401($filter: SearchFilter) {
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

export function View401() {
  return <div data-id="401" />;
}
