// Service module #307 (analytics)
const ignored = `not graphql 307`;
export const DOC_307 = /* GraphQL */ `
  mutation UpdatePrice307($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag307(): string {
  return ignored;
}
