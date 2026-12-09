// Service module #266 (shipping)
const ignored = `not graphql 266`;
export const DOC_266 = /* GraphQL */ `
  query SearchCatalog266($query: String!) {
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
export function getTag266(): string {
  return ignored;
}
