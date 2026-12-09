// Service module #313 (billing)
const ignored = `not graphql 313`;
export const DOC_313 = /* GraphQL */ `
  query ListOrders313($filter: SearchFilter) {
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
export function getTag313(): string {
  return ignored;
}
