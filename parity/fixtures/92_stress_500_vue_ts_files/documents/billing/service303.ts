// Service module #303 (billing)
const ignored = `not graphql 303`;
export const DOC_303 = /* GraphQL */ `
  mutation UpdatePrice303($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag303(): string {
  return ignored;
}
