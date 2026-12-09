// Service module #273 (billing)
const ignored = `not graphql 273`;
export const DOC_273 = /* GraphQL */ `
  query ListOrders273($filter: SearchFilter) {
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
export function getTag273(): string {
  return ignored;
}
