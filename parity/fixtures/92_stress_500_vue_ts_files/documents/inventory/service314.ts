// Service module #314 (inventory)
const ignored = `not graphql 314`;
export const DOC_314 = /* GraphQL */ `
  query SearchCatalog314($query: String!) {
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
export function getTag314(): string {
  return ignored;
}
