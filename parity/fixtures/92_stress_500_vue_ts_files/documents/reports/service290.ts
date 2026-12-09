// Service module #290 (reports)
const ignored = `not graphql 290`;
export const DOC_290 = /* GraphQL */ `
  query SearchCatalog290($query: String!) {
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
export function getTag290(): string {
  return ignored;
}
