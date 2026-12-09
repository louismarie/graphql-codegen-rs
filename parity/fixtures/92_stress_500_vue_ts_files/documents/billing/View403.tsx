// React view #403 (billing)
export const DOC_403 = graphql(`
  mutation UpdatePrice403($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View403() {
  return <div data-id="403" />;
}
