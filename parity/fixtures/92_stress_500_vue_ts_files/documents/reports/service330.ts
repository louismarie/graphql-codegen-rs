// Service module #330 (reports)
const ignored = `not graphql 330`;
export const DOC_330 = /* GraphQL */ `
  query SearchCatalog330($query: String!) {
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
export function getTag330(): string {
  return ignored;
}
