// Service module #267 (analytics)
const ignored = `not graphql 267`;
export const DOC_267 = /* GraphQL */ `
  mutation UpdatePrice267($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag267(): string {
  return ignored;
}
