// Service module #363 (billing)
const ignored = `not graphql 363`;
export const DOC_363 = /* GraphQL */ `
  mutation UpdatePrice363($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag363(): string {
  return ignored;
}
