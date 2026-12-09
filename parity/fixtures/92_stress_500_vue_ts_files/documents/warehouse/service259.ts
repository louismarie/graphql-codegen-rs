// Service module #259 (warehouse)
const ignored = `not graphql 259`;
export const DOC_259 = /* GraphQL */ `
  mutation UpdatePrice259($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag259(): string {
  return ignored;
}
