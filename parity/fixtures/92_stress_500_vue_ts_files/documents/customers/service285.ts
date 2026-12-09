// Service module #285 (customers)
const ignored = `not graphql 285`;
export const DOC_285 = /* GraphQL */ `
  query ListOrders285($filter: SearchFilter) {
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
export function getTag285(): string {
  return ignored;
}
