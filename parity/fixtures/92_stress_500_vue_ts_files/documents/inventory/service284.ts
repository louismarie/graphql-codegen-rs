// Service module #284 (inventory)
const ignored = `not graphql 284`;
export const DOC_284 = /* GraphQL */ `
  query FetchAccount284($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag284(): string {
  return ignored;
}
