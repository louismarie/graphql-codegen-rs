// React view #406 (shipping)
export const DOC_406 = graphql(`
  query SearchCatalog406($query: String!) {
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

export function View406() {
  return <div data-id="406" />;
}
