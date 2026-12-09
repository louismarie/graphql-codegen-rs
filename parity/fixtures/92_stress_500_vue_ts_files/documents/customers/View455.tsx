// React view #455 (customers)
export const DOC_455 = graphql(`
  mutation UpdatePrice455($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View455() {
  return <div data-id="455" />;
}
