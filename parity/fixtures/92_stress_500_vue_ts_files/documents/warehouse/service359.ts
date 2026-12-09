// Service module #359 (warehouse)
const ignored = `not graphql 359`;
export const DOC_359 = /* GraphQL */ `
  mutation UpdatePrice359($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag359(): string {
  return ignored;
}
