// Service module #336 (shipping)
const ignored = `not graphql 336`;
export const DOC_336 = /* GraphQL */ `
  query FetchAccount336($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag336(): string {
  return ignored;
}
