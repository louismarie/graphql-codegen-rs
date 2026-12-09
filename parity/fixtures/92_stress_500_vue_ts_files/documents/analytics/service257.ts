// Service module #257 (analytics)
const ignored = `not graphql 257`;
export const DOC_257 = /* GraphQL */ `
  query ListOrders257($filter: SearchFilter) {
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
`;
export function getTag257(): string {
  return ignored;
}
