// Service module #262 (orders)
const ignored = `not graphql 262`;
export const DOC_262 = /* GraphQL */ `
  query SearchCatalog262($query: String!) {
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
export function getTag262(): string {
  return ignored;
}
