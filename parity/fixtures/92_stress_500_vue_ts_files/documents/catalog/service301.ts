// Service module #301 (catalog)
const ignored = `not graphql 301`;
export const DOC_301 = /* GraphQL */ `
  query ListOrders301($filter: SearchFilter) {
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
export function getTag301(): string {
  return ignored;
}
