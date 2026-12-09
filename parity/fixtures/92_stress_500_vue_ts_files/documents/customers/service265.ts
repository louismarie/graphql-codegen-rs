// Service module #265 (customers)
const ignored = `not graphql 265`;
export const DOC_265 = /* GraphQL */ `
  query ListOrders265($filter: SearchFilter) {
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
export function getTag265(): string {
  return ignored;
}
