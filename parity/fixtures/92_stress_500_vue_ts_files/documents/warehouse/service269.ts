// Service module #269 (warehouse)
const ignored = `not graphql 269`;
export const DOC_269 = /* GraphQL */ `
  query ListOrders269($filter: SearchFilter) {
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
export function getTag269(): string {
  return ignored;
}
