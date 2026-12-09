// Service module #369 (warehouse)
const ignored = `not graphql 369`;
export const DOC_369 = /* GraphQL */ `
  query ListOrders369($filter: SearchFilter) {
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
export function getTag369(): string {
  return ignored;
}
