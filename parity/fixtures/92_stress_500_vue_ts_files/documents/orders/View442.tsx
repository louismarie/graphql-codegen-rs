// React view #442 (orders)
export const DOC_442 = graphql(`
  query SearchCatalog442($query: String!) {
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

export function View442() {
  return <div data-id="442" />;
}
