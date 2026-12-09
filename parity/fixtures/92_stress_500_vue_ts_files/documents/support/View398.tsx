// React view #398 (support)
export const DOC_398 = graphql(`
  query SearchCatalog398($query: String!) {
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

export function View398() {
  return <div data-id="398" />;
}
