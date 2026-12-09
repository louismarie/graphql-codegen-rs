// React view #438 (support)
export const DOC_438 = graphql(`
  query SearchCatalog438($query: String!) {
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

export function View438() {
  return <div data-id="438" />;
}
