// Service module #293 (billing)
const ignored = `not graphql 293`;
export const DOC_293 = /* GraphQL */ `
  query ListOrders293($filter: SearchFilter) {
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
export function getTag293(): string {
  return ignored;
}
