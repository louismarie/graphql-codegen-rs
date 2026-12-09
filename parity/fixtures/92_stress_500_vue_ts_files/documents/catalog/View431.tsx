// React view #431 (catalog)
export const DOC_431 = graphql(`
  mutation UpdatePrice431($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View431() {
  return <div data-id="431" />;
}
