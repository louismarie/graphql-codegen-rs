// Service module #277 (analytics)
const ignored = `not graphql 277`;
export const DOC_277 = /* GraphQL */ `
  query ListOrders277($filter: SearchFilter) {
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
export function getTag277(): string {
  return ignored;
}
