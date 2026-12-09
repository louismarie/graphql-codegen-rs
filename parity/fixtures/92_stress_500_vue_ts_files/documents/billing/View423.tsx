// React view #423 (billing)
export const DOC_423 = graphql(`
  mutation UpdatePrice423($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View423() {
  return <div data-id="423" />;
}
