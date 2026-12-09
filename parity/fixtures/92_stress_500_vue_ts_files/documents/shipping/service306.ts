// Service module #306 (shipping)
const ignored = `not graphql 306`;
export const DOC_306 = /* GraphQL */ `
  query SearchCatalog306($query: String!) {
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
export function getTag306(): string {
  return ignored;
}
