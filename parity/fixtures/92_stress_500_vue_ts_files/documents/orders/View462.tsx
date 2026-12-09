// React view #462 (orders)
export const DOC_462 = graphql(`
  query SearchCatalog462($query: String!) {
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

export function View462() {
  return <div data-id="462" />;
}
