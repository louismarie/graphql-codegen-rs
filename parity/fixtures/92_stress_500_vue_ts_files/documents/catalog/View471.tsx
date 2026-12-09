// React view #471 (catalog)
export const DOC_471 = graphql(`
  mutation UpdatePrice471($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View471() {
  return <div data-id="471" />;
}
