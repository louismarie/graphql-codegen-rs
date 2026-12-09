// React view #482 (orders)
export const DOC_482 = graphql(`
  query SearchCatalog482($query: String!) {
    search(query: $query) {
      __typename
      ... on Account {
        id
        name
      }
      ... on Product {
        id
        sku
        title
        metadata
      }
      ... on Order {
        id
        code
        status
      }
    }
  }
`);

export function View482() {
  return <div data-id="482" />;
}
