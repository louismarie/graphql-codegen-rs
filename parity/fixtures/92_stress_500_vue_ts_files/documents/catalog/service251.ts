// Service module #251 (catalog)
const ignored = `not graphql 251`;
export const DOC_251 = /* GraphQL */ `
  mutation UpdatePrice251($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag251(): string {
  return ignored;
}
