// Service module #256 (shipping)
const ignored = `not graphql 256`;
export const DOC_256 = /* GraphQL */ `
  query FetchAccount256($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag256(): string {
  return ignored;
}
