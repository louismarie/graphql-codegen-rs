// React view #450 (reports)
export const DOC_450 = graphql(`
  query SearchCatalog450($query: String!) {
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

export function View450() {
  return <div data-id="450" />;
}
