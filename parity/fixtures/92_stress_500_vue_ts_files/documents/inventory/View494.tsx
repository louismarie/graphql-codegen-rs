// React view #494 (inventory)
export const DOC_494 = graphql(`
  query SearchCatalog494($query: String!) {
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

export function View494() {
  return <div data-id="494" />;
}
