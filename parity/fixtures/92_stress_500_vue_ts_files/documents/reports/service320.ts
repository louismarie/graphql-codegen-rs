// Service module #320 (reports)
const ignored = `not graphql 320`;
export const DOC_320 = /* GraphQL */ `
  query FetchAccount320($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
export function getTag320(): string {
  return ignored;
}
