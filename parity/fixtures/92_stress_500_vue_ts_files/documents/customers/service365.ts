// Service module #365 (customers)
const ignored = `not graphql 365`;
export const DOC_365 = /* GraphQL */ `
  query ListOrders365($filter: SearchFilter) {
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
export function getTag365(): string {
  return ignored;
}
