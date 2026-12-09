// React view #430 (reports)
export const DOC_430 = graphql(`
  query SearchCatalog430($query: String!) {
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

export function View430() {
  return <div data-id="430" />;
}
