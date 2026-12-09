// Service module #354 (inventory)
const ignored = `not graphql 354`;
export const DOC_354 = /* GraphQL */ `
  query SearchCatalog354($query: String!) {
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
export function getTag354(): string {
  return ignored;
}
