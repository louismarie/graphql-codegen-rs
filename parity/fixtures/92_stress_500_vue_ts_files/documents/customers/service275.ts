// Service module #275 (customers)
const ignored = `not graphql 275`;
export const DOC_275 = /* GraphQL */ `
  mutation UpdatePrice275($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag275(): string {
  return ignored;
}
