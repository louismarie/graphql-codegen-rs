// React view #446 (shipping)
export const DOC_446 = graphql(`
  query SearchCatalog446($query: String!) {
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

export function View446() {
  return <div data-id="446" />;
}
