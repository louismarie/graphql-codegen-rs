// Service module #375 (customers)
const ignored = `not graphql 375`;
export const DOC_375 = /* GraphQL */ `
  mutation UpdatePrice375($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
export function getTag375(): string {
  return ignored;
}
