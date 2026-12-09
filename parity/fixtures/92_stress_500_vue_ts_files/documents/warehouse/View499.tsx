// React view #499 (warehouse)
export const DOC_499 = graphql(`
  mutation UpdatePrice499($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View499() {
  return <div data-id="499" />;
}
