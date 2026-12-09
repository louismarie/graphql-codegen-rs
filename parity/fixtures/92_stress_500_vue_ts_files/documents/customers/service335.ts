// Service module #335 (customers)
const ignored = `not graphql 335`;
export const DOC_335 = /* GraphQL */ `
  mutation UpdatePrice335($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag335(): string {
  return ignored;
}
