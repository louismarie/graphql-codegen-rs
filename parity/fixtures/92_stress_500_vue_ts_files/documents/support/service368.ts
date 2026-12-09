// Service module #368 (support)
const ignored = `not graphql 368`;
export const DOC_368 = /* GraphQL */ `
  query FetchAccount368($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag368(): string {
  return ignored;
}
