// React view #459 (warehouse)
export const DOC_459 = graphql(`
  mutation UpdatePrice459($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View459() {
  return <div data-id="459" />;
}
