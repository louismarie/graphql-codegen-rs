// Service module #311 (catalog)
const ignored = `not graphql 311`;
export const DOC_311 = /* GraphQL */ `
  mutation UpdatePrice311($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag311(): string {
  return ignored;
}
