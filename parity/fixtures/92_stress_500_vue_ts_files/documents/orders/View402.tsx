// React view #402 (orders)
export const DOC_402 = graphql(`
  query SearchCatalog402($query: String!) {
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

export function View402() {
  return <div data-id="402" />;
}
