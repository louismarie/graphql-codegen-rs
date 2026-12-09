// Service module #254 (inventory)
const ignored = `not graphql 254`;
export const DOC_254 = /* GraphQL */ `
  query SearchCatalog254($query: String!) {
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
export function getTag254(): string {
  return ignored;
}
