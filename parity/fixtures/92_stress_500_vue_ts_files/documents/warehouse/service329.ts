// Service module #329 (warehouse)
const ignored = `not graphql 329`;
export const DOC_329 = /* GraphQL */ `
  query ListOrders329($filter: SearchFilter) {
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
export function getTag329(): string {
  return ignored;
}
