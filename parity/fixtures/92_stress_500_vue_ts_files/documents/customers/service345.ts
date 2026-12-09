// Service module #345 (customers)
const ignored = `not graphql 345`;
export const DOC_345 = /* GraphQL */ `
  query ListOrders345($filter: SearchFilter) {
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
export function getTag345(): string {
  return ignored;
}
