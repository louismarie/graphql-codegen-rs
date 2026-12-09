// Service module #343 (billing)
const ignored = `not graphql 343`;
export const DOC_343 = /* GraphQL */ `
  mutation UpdatePrice343($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag343(): string {
  return ignored;
}
