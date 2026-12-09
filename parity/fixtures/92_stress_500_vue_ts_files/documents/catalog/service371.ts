// Service module #371 (catalog)
const ignored = `not graphql 371`;
export const DOC_371 = /* GraphQL */ `
  mutation UpdatePrice371($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag371(): string {
  return ignored;
}
