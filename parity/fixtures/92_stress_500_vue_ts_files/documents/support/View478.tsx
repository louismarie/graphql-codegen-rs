// React view #478 (support)
export const DOC_478 = graphql(`
  query SearchCatalog478($query: String!) {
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

export function View478() {
  return <div data-id="478" />;
}
