// Service module #296 (shipping)
const ignored = `not graphql 296`;
export const DOC_296 = /* GraphQL */ `
  query FetchAccount296($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag296(): string {
  return ignored;
}
