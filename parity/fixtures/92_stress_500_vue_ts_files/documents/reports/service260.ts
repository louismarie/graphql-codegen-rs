// Service module #260 (reports)
const ignored = `not graphql 260`;
export const DOC_260 = /* GraphQL */ `
  query FetchAccount260($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag260(): string {
  return ignored;
}
