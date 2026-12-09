// Service module #253 (billing)
const ignored = `not graphql 253`;
export const DOC_253 = /* GraphQL */ `
  query ListOrders253($filter: SearchFilter) {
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
export function getTag253(): string {
  return ignored;
}
