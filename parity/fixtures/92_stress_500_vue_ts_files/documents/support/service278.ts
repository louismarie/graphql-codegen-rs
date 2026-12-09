// Service module #278 (support)
const ignored = `not graphql 278`;
export const DOC_278 = /* GraphQL */ `
  query SearchCatalog278($query: String!) {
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
export function getTag278(): string {
  return ignored;
}
