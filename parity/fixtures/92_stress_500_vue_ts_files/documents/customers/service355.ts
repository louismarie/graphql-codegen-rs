// Service module #355 (customers)
const ignored = `not graphql 355`;
export const DOC_355 = /* GraphQL */ `
  mutation UpdatePrice355($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag355(): string {
  return ignored;
}
