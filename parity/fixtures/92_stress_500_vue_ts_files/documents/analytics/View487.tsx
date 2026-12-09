// React view #487 (analytics)
export const DOC_487 = graphql(`
  mutation UpdatePrice487($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View487() {
  return <div data-id="487" />;
}
