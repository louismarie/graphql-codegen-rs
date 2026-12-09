// Service module #374 (inventory)
const ignored = `not graphql 374`;
export const DOC_374 = /* GraphQL */ `
  query SearchCatalog374($query: String!) {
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
export function getTag374(): string {
  return ignored;
}
