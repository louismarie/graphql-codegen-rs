// React view #467 (analytics)
export const DOC_467 = graphql(`
  mutation UpdatePrice467($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View467() {
  return <div data-id="467" />;
}
