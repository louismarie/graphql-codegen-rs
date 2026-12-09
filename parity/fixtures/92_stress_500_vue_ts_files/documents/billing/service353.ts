// Service module #353 (billing)
const ignored = `not graphql 353`;
export const DOC_353 = /* GraphQL */ `
  query ListOrders353($filter: SearchFilter) {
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
export function getTag353(): string {
  return ignored;
}
