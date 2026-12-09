// React view #393 (billing)
export const DOC_393 = graphql(`
  query ListOrders393($filter: SearchFilter) {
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

export function View393() {
  return <div data-id="393" />;
}
