// React view #381 (catalog)
export const DOC_381 = graphql(`
  query ListOrders381($filter: SearchFilter) {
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

export function View381() {
  return <div data-id="381" />;
}
