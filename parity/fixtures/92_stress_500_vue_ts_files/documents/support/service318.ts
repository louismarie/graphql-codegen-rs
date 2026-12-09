// Service module #318 (support)
const ignored = `not graphql 318`;
export const DOC_318 = /* GraphQL */ `
  query SearchCatalog318($query: String!) {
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
export function getTag318(): string {
  return ignored;
}
