// Service module #349 (warehouse)
const ignored = `not graphql 349`;
export const DOC_349 = /* GraphQL */ `
  query ListOrders349($filter: SearchFilter) {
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
export function getTag349(): string {
  return ignored;
}
