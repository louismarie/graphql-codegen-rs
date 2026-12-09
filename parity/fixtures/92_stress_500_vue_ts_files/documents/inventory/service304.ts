// Service module #304 (inventory)
const ignored = `not graphql 304`;
export const DOC_304 = /* GraphQL */ `
  query FetchAccount304($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag304(): string {
  return ignored;
}
