// Service module #287 (analytics)
const ignored = `not graphql 287`;
export const DOC_287 = /* GraphQL */ `
  mutation UpdatePrice287($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag287(): string {
  return ignored;
}
