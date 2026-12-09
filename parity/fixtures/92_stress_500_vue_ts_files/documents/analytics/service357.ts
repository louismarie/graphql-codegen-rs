// Service module #357 (analytics)
const ignored = `not graphql 357`;
export const DOC_357 = /* GraphQL */ `
  query ListOrders357($filter: SearchFilter) {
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
export function getTag357(): string {
  return ignored;
}
