// Service module #279 (warehouse)
const ignored = `not graphql 279`;
export const DOC_279 = /* GraphQL */ `
  mutation UpdatePrice279($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag279(): string {
  return ignored;
}
