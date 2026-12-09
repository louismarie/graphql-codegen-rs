// Service module #373 (billing)
const ignored = `not graphql 373`;
export const DOC_373 = /* GraphQL */ `
  query ListOrders373($filter: SearchFilter) {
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
export function getTag373(): string {
  return ignored;
}
