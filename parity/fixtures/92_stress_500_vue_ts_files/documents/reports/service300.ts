// Service module #300 (reports)
const ignored = `not graphql 300`;
export const DOC_300 = /* GraphQL */ `
  query FetchAccount300($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag300(): string {
  return ignored;
}
