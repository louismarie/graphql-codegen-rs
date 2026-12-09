// Service module #323 (billing)
const ignored = `not graphql 323`;
export const DOC_323 = /* GraphQL */ `
  mutation UpdatePrice323($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag323(): string {
  return ignored;
}
