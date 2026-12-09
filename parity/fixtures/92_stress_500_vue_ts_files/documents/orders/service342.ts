// Service module #342 (orders)
const ignored = `not graphql 342`;
export const DOC_342 = /* GraphQL */ `
  query SearchCatalog342($query: String!) {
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
export function getTag342(): string {
  return ignored;
}
