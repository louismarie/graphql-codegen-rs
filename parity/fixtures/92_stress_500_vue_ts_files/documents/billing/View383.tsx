// React view #383 (billing)
export const DOC_383 = graphql(`
  mutation UpdatePrice383($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View383() {
  return <div data-id="383" />;
}
