// Service module #346 (shipping)
const ignored = `not graphql 346`;
export const DOC_346 = /* GraphQL */ `
  query SearchCatalog346($query: String!) {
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
export function getTag346(): string {
  return ignored;
}
