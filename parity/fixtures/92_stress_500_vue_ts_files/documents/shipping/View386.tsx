// React view #386 (shipping)
export const DOC_386 = graphql(`
  query SearchCatalog386($query: String!) {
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

export function View386() {
  return <div data-id="386" />;
}
