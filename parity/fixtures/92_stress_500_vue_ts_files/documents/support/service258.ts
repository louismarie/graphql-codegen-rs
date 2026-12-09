// Service module #258 (support)
const ignored = `not graphql 258`;
export const DOC_258 = /* GraphQL */ `
  query SearchCatalog258($query: String!) {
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
export function getTag258(): string {
  return ignored;
}
