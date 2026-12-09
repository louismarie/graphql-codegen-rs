// React view #407 (analytics)
export const DOC_407 = graphql(`
  mutation UpdatePrice407($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View407() {
  return <div data-id="407" />;
}
