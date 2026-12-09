// Service module #350 (reports)
const ignored = `not graphql 350`;
export const DOC_350 = /* GraphQL */ `
  query SearchCatalog350($query: String!) {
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
export function getTag350(): string {
  return ignored;
}
