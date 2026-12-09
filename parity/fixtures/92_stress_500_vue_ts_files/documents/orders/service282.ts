// Service module #282 (orders)
const ignored = `not graphql 282`;
export const DOC_282 = /* GraphQL */ `
  query SearchCatalog282($query: String!) {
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
export function getTag282(): string {
  return ignored;
}
