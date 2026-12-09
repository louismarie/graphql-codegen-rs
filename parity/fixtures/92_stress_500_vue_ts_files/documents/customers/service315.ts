// Service module #315 (customers)
const ignored = `not graphql 315`;
export const DOC_315 = /* GraphQL */ `
  mutation UpdatePrice315($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag315(): string {
  return ignored;
}
