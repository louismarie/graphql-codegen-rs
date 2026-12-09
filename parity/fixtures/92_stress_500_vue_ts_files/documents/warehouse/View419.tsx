// React view #419 (warehouse)
export const DOC_419 = graphql(`
  mutation UpdatePrice419($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View419() {
  return <div data-id="419" />;
}
