// React view #454 (inventory)
export const DOC_454 = graphql(`
  query SearchCatalog454($query: String!) {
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

export function View454() {
  return <div data-id="454" />;
}
