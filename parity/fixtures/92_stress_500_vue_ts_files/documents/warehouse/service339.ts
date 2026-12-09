// Service module #339 (warehouse)
const ignored = `not graphql 339`;
export const DOC_339 = /* GraphQL */ `
  mutation UpdatePrice339($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag339(): string {
  return ignored;
}
