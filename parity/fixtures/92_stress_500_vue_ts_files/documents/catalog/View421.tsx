// React view #421 (catalog)
export const DOC_421 = graphql(`
  query ListOrders421($filter: SearchFilter) {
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

export function View421() {
  return <div data-id="421" />;
}
