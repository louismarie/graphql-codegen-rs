// React view #379 (warehouse)
export const DOC_379 = graphql(`
  mutation UpdatePrice379($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View379() {
  return <div data-id="379" />;
}
