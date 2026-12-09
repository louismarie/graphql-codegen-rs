// Service module #334 (inventory)
const ignored = `not graphql 334`;
export const DOC_334 = /* GraphQL */ `
  query SearchCatalog334($query: String!) {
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
export function getTag334(): string {
  return ignored;
}
