// Service module #317 (analytics)
const ignored = `not graphql 317`;
export const DOC_317 = /* GraphQL */ `
  query ListOrders317($filter: SearchFilter) {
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
export function getTag317(): string {
  return ignored;
}
