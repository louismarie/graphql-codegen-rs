// Service module #362 (orders)
const ignored = `not graphql 362`;
export const DOC_362 = /* GraphQL */ `
  query SearchCatalog362($query: String!) {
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
export function getTag362(): string {
  return ignored;
}
