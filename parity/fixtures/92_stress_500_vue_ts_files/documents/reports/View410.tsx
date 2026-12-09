// React view #410 (reports)
export const DOC_410 = graphql(`
  query SearchCatalog410($query: String!) {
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

export function View410() {
  return <div data-id="410" />;
}
