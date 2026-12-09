// React view #475 (customers)
export const DOC_475 = graphql(`
  mutation UpdatePrice475($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`);

export function View475() {
  return <div data-id="475" />;
}
