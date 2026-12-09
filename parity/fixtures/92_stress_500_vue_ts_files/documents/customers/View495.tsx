// React view #495 (customers)
export const DOC_495 = graphql(`
  mutation UpdatePrice495($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View495() {
  return <div data-id="495" />;
}
