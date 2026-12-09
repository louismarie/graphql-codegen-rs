// Service module #310 (reports)
const ignored = `not graphql 310`;
export const DOC_310 = /* GraphQL */ `
  query SearchCatalog310($query: String!) {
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
export function getTag310(): string {
  return ignored;
}
