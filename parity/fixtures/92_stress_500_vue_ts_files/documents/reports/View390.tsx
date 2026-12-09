// React view #390 (reports)
export const DOC_390 = graphql(`
  query SearchCatalog390($query: String!) {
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

export function View390() {
  return <div data-id="390" />;
}
