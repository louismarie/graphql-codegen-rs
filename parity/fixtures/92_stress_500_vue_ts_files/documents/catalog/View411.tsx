// React view #411 (catalog)
export const DOC_411 = graphql(`
  mutation UpdatePrice411($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View411() {
  return <div data-id="411" />;
}
