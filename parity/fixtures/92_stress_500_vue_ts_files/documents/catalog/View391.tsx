// React view #391 (catalog)
export const DOC_391 = graphql(`
  mutation UpdatePrice391($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View391() {
  return <div data-id="391" />;
}
