// Service module #351 (catalog)
const ignored = `not graphql 351`;
export const DOC_351 = /* GraphQL */ `
  mutation UpdatePrice351($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag351(): string {
  return ignored;
}
