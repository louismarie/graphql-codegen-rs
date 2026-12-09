// React view #417 (analytics)
export const DOC_417 = graphql(`
  query ListOrders417($filter: SearchFilter) {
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

export function View417() {
  return <div data-id="417" />;
}
