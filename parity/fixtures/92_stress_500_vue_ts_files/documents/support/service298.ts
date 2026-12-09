// Service module #298 (support)
const ignored = `not graphql 298`;
export const DOC_298 = /* GraphQL */ `
  query SearchCatalog298($query: String!) {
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
export function getTag298(): string {
  return ignored;
}
