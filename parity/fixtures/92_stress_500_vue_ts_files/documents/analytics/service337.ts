// Service module #337 (analytics)
const ignored = `not graphql 337`;
export const DOC_337 = /* GraphQL */ `
  query ListOrders337($filter: SearchFilter) {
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
export function getTag337(): string {
  return ignored;
}
