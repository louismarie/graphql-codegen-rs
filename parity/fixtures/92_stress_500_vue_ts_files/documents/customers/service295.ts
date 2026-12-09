// Service module #295 (customers)
const ignored = `not graphql 295`;
export const DOC_295 = /* GraphQL */ `
  mutation UpdatePrice295($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag295(): string {
  return ignored;
}
