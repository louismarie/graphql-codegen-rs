// Service module #367 (analytics)
const ignored = `not graphql 367`;
export const DOC_367 = /* GraphQL */ `
  mutation UpdatePrice367($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag367(): string {
  return ignored;
}
