// Service module #289 (warehouse)
const ignored = `not graphql 289`;
export const DOC_289 = /* GraphQL */ `
  query ListOrders289($filter: SearchFilter) {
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
export function getTag289(): string {
  return ignored;
}
