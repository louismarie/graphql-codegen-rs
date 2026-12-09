// React view #387 (analytics)
export const DOC_387 = graphql(`
  mutation UpdatePrice387($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View387() {
  return <div data-id="387" />;
}
