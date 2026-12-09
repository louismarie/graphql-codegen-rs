// React view #474 (inventory)
export const DOC_474 = graphql(`
  query SearchCatalog474($query: String!) {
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

export function View474() {
  return <div data-id="474" />;
}
