// React view #378 (support)
export const DOC_378 = graphql(`
  query SearchCatalog378($query: String!) {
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

export function View378() {
  return <div data-id="378" />;
}
