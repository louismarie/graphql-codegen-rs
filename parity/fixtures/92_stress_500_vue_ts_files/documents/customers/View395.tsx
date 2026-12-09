// React view #395 (customers)
export const DOC_395 = graphql(`
  mutation UpdatePrice395($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View395() {
  return <div data-id="395" />;
}
