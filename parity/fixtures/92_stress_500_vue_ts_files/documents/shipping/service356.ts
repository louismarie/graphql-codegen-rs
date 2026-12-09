// Service module #356 (shipping)
const ignored = `not graphql 356`;
export const DOC_356 = /* GraphQL */ `
  query FetchAccount356($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag356(): string {
  return ignored;
}
