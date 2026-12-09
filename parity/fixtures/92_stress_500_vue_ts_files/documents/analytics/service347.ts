// Service module #347 (analytics)
const ignored = `not graphql 347`;
export const DOC_347 = /* GraphQL */ `
  mutation UpdatePrice347($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag347(): string {
  return ignored;
}
