// Service module #358 (support)
const ignored = `not graphql 358`;
export const DOC_358 = /* GraphQL */ `
  query SearchCatalog358($query: String!) {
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
export function getTag358(): string {
  return ignored;
}
