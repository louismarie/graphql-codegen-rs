// React view #486 (shipping)
export const DOC_486 = graphql(`
  query SearchCatalog486($query: String!) {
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

export function View486() {
  return <div data-id="486" />;
}
