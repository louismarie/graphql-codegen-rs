// Service module #286 (shipping)
const ignored = `not graphql 286`;
export const DOC_286 = /* GraphQL */ `
  query SearchCatalog286($query: String!) {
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
export function getTag286(): string {
  return ignored;
}
