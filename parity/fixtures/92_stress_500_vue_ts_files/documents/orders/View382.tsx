// React view #382 (orders)
export const DOC_382 = graphql(`
  query SearchCatalog382($query: String!) {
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

export function View382() {
  return <div data-id="382" />;
}
