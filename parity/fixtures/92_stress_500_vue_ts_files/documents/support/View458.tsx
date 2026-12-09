// React view #458 (support)
export const DOC_458 = graphql(`
  query SearchCatalog458($query: String!) {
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

export function View458() {
  return <div data-id="458" />;
}
