// Service module #321 (catalog)
const ignored = `not graphql 321`;
export const DOC_321 = /* GraphQL */ `
  query ListOrders321($filter: SearchFilter) {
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
export function getTag321(): string {
  return ignored;
}
