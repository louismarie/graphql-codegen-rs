// Service module #338 (support)
const ignored = `not graphql 338`;
export const DOC_338 = /* GraphQL */ `
  query SearchCatalog338($query: String!) {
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
export function getTag338(): string {
  return ignored;
}
