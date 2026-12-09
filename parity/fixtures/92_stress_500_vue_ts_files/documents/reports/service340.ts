// Service module #340 (reports)
const ignored = `not graphql 340`;
export const DOC_340 = /* GraphQL */ `
  query FetchAccount340($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag340(): string {
  return ignored;
}
