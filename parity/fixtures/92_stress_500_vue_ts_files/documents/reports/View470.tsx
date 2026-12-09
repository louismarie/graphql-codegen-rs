// React view #470 (reports)
export const DOC_470 = graphql(`
  query SearchCatalog470($query: String!) {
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

export function View470() {
  return <div data-id="470" />;
}
