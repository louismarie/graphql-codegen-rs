// React view #427 (analytics)
export const DOC_427 = graphql(`
  mutation UpdatePrice427($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View427() {
  return <div data-id="427" />;
}
