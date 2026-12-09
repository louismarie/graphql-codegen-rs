// Service module #305 (customers)
const ignored = `not graphql 305`;
export const DOC_305 = /* GraphQL */ `
  query ListOrders305($filter: SearchFilter) {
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
export function getTag305(): string {
  return ignored;
}
