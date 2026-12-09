// Service module #319 (warehouse)
const ignored = `not graphql 319`;
export const DOC_319 = /* GraphQL */ `
  mutation UpdatePrice319($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag319(): string {
  return ignored;
}
