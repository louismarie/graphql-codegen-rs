// Service module #344 (inventory)
const ignored = `not graphql 344`;
export const DOC_344 = /* GraphQL */ `
  query FetchAccount344($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag344(): string {
  return ignored;
}
