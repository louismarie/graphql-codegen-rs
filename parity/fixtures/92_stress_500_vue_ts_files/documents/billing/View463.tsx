// React view #463 (billing)
export const DOC_463 = graphql(`
  mutation UpdatePrice463($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View463() {
  return <div data-id="463" />;
}
