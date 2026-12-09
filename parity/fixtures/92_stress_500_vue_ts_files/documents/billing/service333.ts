// Service module #333 (billing)
const ignored = `not graphql 333`;
export const DOC_333 = /* GraphQL */ `
  query ListOrders333($filter: SearchFilter) {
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
export function getTag333(): string {
  return ignored;
}
