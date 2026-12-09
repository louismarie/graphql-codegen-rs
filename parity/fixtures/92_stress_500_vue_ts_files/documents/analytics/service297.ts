// Service module #297 (analytics)
const ignored = `not graphql 297`;
export const DOC_297 = /* GraphQL */ `
  query ListOrders297($filter: SearchFilter) {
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
export function getTag297(): string {
  return ignored;
}
