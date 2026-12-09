// Service module #302 (orders)
const ignored = `not graphql 302`;
export const DOC_302 = /* GraphQL */ `
  query SearchCatalog302($query: String!) {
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
export function getTag302(): string {
  return ignored;
}
