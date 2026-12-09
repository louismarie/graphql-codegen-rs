// React view #443 (billing)
export const DOC_443 = graphql(`
  mutation UpdatePrice443($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View443() {
  return <div data-id="443" />;
}
