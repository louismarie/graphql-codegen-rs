// Service module #264 (inventory)
const ignored = `not graphql 264`;
export const DOC_264 = /* GraphQL */ `
  query FetchAccount264($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag264(): string {
  return ignored;
}
