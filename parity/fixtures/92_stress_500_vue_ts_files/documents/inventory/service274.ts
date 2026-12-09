// Service module #274 (inventory)
const ignored = `not graphql 274`;
export const DOC_274 = /* GraphQL */ `
  query SearchCatalog274($query: String!) {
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
export function getTag274(): string {
  return ignored;
}
