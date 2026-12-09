// React view #439 (warehouse)
export const DOC_439 = graphql(`
  mutation UpdatePrice439($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View439() {
  return <div data-id="439" />;
}
