// React view #422 (orders)
export const DOC_422 = graphql(`
  query SearchCatalog422($query: String!) {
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

export function View422() {
  return <div data-id="422" />;
}
