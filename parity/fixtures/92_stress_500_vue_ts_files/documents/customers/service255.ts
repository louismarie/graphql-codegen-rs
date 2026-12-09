// Service module #255 (customers)
const ignored = `not graphql 255`;
export const DOC_255 = /* GraphQL */ `
  mutation UpdatePrice255($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag255(): string {
  return ignored;
}
