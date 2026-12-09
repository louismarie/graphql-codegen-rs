// React view #394 (inventory)
export const DOC_394 = graphql(`
  query SearchCatalog394($query: String!) {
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

export function View394() {
  return <div data-id="394" />;
}
