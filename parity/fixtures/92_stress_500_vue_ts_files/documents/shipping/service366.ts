// Service module #366 (shipping)
const ignored = `not graphql 366`;
export const DOC_366 = /* GraphQL */ `
  query SearchCatalog366($query: String!) {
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
export function getTag366(): string {
  return ignored;
}
