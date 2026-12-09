// Service module #281 (catalog)
const ignored = `not graphql 281`;
export const DOC_281 = /* GraphQL */ `
  query ListOrders281($filter: SearchFilter) {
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
export function getTag281(): string {
  return ignored;
}
