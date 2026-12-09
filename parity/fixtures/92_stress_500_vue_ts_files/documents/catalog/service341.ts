// Service module #341 (catalog)
const ignored = `not graphql 341`;
export const DOC_341 = /* GraphQL */ `
  query ListOrders341($filter: SearchFilter) {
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
export function getTag341(): string {
  return ignored;
}
