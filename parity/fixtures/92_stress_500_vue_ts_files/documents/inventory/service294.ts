// Service module #294 (inventory)
const ignored = `not graphql 294`;
export const DOC_294 = /* GraphQL */ `
  query SearchCatalog294($query: String!) {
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
export function getTag294(): string {
  return ignored;
}
