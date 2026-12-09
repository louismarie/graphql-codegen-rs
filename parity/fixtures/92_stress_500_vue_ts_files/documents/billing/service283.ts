// Service module #283 (billing)
const ignored = `not graphql 283`;
export const DOC_283 = /* GraphQL */ `
  mutation UpdatePrice283($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag283(): string {
  return ignored;
}
