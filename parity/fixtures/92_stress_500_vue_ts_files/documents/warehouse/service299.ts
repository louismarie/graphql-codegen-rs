// Service module #299 (warehouse)
const ignored = `not graphql 299`;
export const DOC_299 = /* GraphQL */ `
  mutation UpdatePrice299($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag299(): string {
  return ignored;
}
