// React view #451 (catalog)
export const DOC_451 = graphql(`
  mutation UpdatePrice451($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View451() {
  return <div data-id="451" />;
}
