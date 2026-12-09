// React view #491 (catalog)
export const DOC_491 = graphql(`
  mutation UpdatePrice491($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View491() {
  return <div data-id="491" />;
}
