// Service module #327 (analytics)
const ignored = `not graphql 327`;
export const DOC_327 = /* GraphQL */ `
  mutation UpdatePrice327($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag327(): string {
  return ignored;
}
