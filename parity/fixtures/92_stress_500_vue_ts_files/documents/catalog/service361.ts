// Service module #361 (catalog)
const ignored = `not graphql 361`;
export const DOC_361 = /* GraphQL */ `
  query ListOrders361($filter: SearchFilter) {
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
export function getTag361(): string {
  return ignored;
}
