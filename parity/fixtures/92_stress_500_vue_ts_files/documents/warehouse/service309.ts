// Service module #309 (warehouse)
const ignored = `not graphql 309`;
export const DOC_309 = /* GraphQL */ `
  query ListOrders309($filter: SearchFilter) {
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
export function getTag309(): string {
  return ignored;
}
