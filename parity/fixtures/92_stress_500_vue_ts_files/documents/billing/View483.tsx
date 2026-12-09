// React view #483 (billing)
export const DOC_483 = graphql(`
  mutation UpdatePrice483($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View483() {
  return <div data-id="483" />;
}
