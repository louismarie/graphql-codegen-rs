// React view #418 (support)
export const DOC_418 = graphql(`
  query SearchCatalog418($query: String!) {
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

export function View418() {
  return <div data-id="418" />;
}
