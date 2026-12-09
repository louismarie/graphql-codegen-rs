// React view #479 (warehouse)
export const DOC_479 = graphql(`
  mutation UpdatePrice479($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View479() {
  return <div data-id="479" />;
}
