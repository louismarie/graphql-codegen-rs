// Service module #331 (catalog)
const ignored = `not graphql 331`;
export const DOC_331 = /* GraphQL */ `
  mutation UpdatePrice331($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag331(): string {
  return ignored;
}
