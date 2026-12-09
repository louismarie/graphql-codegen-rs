// Service module #326 (shipping)
const ignored = `not graphql 326`;
export const DOC_326 = /* GraphQL */ `
  query SearchCatalog326($query: String!) {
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
export function getTag326(): string {
  return ignored;
}
