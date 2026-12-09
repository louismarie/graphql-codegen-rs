// Service module #325 (customers)
const ignored = `not graphql 325`;
export const DOC_325 = /* GraphQL */ `
  query ListOrders325($filter: SearchFilter) {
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
export function getTag325(): string {
  return ignored;
}
