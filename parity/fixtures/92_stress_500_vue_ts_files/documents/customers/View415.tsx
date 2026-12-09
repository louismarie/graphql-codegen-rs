// React view #415 (customers)
export const DOC_415 = graphql(`
  mutation UpdatePrice415($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View415() {
  return <div data-id="415" />;
}
