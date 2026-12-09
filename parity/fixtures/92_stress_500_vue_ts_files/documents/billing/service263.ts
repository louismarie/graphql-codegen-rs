// Service module #263 (billing)
const ignored = `not graphql 263`;
export const DOC_263 = /* GraphQL */ `
  mutation UpdatePrice263($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag263(): string {
  return ignored;
}
