// React view #399 (warehouse)
export const DOC_399 = graphql(`
  mutation UpdatePrice399($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View399() {
  return <div data-id="399" />;
}
