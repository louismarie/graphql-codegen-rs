// React view #434 (inventory)
export const DOC_434 = graphql(`
  query SearchCatalog434($query: String!) {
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

export function View434() {
  return <div data-id="434" />;
}
