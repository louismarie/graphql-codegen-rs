// Service module #291 (catalog)
const ignored = `not graphql 291`;
export const DOC_291 = /* GraphQL */ `
  mutation UpdatePrice291($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag291(): string {
  return ignored;
}
