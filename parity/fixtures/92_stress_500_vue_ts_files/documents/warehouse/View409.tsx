// React view #409 (warehouse)
export const DOC_409 = graphql(`
  query ListOrders409($filter: SearchFilter) {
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

export function View409() {
  return <div data-id="409" />;
}
