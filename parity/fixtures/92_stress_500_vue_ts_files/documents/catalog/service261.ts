// Service module #261 (catalog)
const ignored = `not graphql 261`;
export const DOC_261 = /* GraphQL */ `
  query ListOrders261($filter: SearchFilter) {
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
export function getTag261(): string {
  return ignored;
}
