// React view #490 (reports)
export const DOC_490 = graphql(`
  query SearchCatalog490($query: String!) {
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

export function View490() {
  return <div data-id="490" />;
}
