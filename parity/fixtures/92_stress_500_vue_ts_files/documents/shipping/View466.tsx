// React view #466 (shipping)
export const DOC_466 = graphql(`
  query SearchCatalog466($query: String!) {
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

export function View466() {
  return <div data-id="466" />;
}
