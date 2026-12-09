// React view #435 (customers)
export const DOC_435 = graphql(`
  mutation UpdatePrice435($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View435() {
  return <div data-id="435" />;
}
