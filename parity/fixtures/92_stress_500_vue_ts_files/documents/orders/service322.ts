// Service module #322 (orders)
const ignored = `not graphql 322`;
export const DOC_322 = /* GraphQL */ `
  query SearchCatalog322($query: String!) {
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
export function getTag322(): string {
  return ignored;
}
