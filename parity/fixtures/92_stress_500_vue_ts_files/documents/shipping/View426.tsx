// React view #426 (shipping)
export const DOC_426 = graphql(`
  query SearchCatalog426($query: String!) {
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

export function View426() {
  return <div data-id="426" />;
}
