// React view #498 (support)
export const DOC_498 = graphql(`
  query SearchCatalog498($query: String!) {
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

export function View498() {
  return <div data-id="498" />;
}
