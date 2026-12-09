// Service module #270 (reports)
const ignored = `not graphql 270`;
export const DOC_270 = /* GraphQL */ `
  query SearchCatalog270($query: String!) {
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
`;
export function getTag270(): string {
  return ignored;
}
