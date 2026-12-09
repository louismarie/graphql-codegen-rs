// Service module #370 (reports)
const ignored = `not graphql 370`;
export const DOC_370 = /* GraphQL */ `
  query SearchCatalog370($query: String!) {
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
export function getTag370(): string {
  return ignored;
}
