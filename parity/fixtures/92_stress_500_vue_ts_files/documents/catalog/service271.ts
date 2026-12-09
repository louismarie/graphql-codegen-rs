// Service module #271 (catalog)
const ignored = `not graphql 271`;
export const DOC_271 = /* GraphQL */ `
  mutation UpdatePrice271($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag271(): string {
  return ignored;
}
