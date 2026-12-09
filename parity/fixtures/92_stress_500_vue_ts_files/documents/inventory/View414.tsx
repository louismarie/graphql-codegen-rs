// React view #414 (inventory)
export const DOC_414 = graphql(`
  query SearchCatalog414($query: String!) {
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

export function View414() {
  return <div data-id="414" />;
}
